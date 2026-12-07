import type { EnrichedListing, AiEvaluation } from "./models.js";

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
  error?: {
    message?: string;
    code?: number;
  };
}

interface GroqResponse {
  choices?: Array<{ message?: { content?: string } }>;
}

export interface BatchEvalInput {
  listing: EnrichedListing;
  targetContext: string;
}

// ---- Run-wide AI health: stop hammering providers when they are overloaded or out of quota ----
const AI_BUDGET_MS = 5 * 60 * 1000;
const BATCH_PAUSE_MS = 6000;
let aiStartedAt = 0;
let budgetWarned = false;
let geminiDisabled = false;
let groqDisabled = false;
let geminiFailures = 0;
let groqFailures = 0;

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

function groqKey(): string {
  return process.env.GROQ_API_KEY?.trim() ?? "";
}

function budgetOk(): boolean {
  if (aiStartedAt && Date.now() - aiStartedAt > AI_BUDGET_MS) {
    if (!budgetWarned) {
      budgetWarned = true;
      console.warn("[AI Evaluator] Time budget exhausted; skipping AI for the rest of this run.");
    }
    geminiDisabled = true;
    groqDisabled = true;
    return false;
  }
  return true;
}

function aiAvailable(): boolean {
  if (!budgetOk()) return false;
  return !geminiDisabled || (Boolean(groqKey()) && !groqDisabled);
}

function retryDelayMs(errText: string): number {
  const m = errText.match(/"retryDelay":\s*"(\d+(?:\.\d+)?)s"/) ?? errText.match(/retry in (\d+(?:\.\d+)?)s/i);
  const seconds = m ? Number(m[1]) : 0;
  return Math.min(Math.max(seconds * 1000, 3000), 20000);
}

function toEvaluation(parsed: any): AiEvaluation | null {
  if (!parsed || typeof parsed !== "object") return null;
  return {
    isTruePositive: Boolean(parsed.isTruePositive),
    score: typeof parsed.score === "number" && Number.isFinite(parsed.score) ? parsed.score : 5,
    verdict: String(parsed.verdict || "Fair Price"),
    reason: String(parsed.reason || ""),
    estimatedMarketPriceNzd:
      typeof parsed.estimatedMarketPriceNzd === "number" && Number.isFinite(parsed.estimatedMarketPriceNzd)
        ? parsed.estimatedMarketPriceNzd
        : undefined
  };
}

async function callGeminiJson(apiKey: string, prompt: string, label: string): Promise<any | null> {
  if (!apiKey || geminiDisabled || !budgetOk()) return null;
  if (!aiStartedAt) aiStartedAt = Date.now();

  const models = await resolveModels(apiKey);
  if (models.length === 0) return null;

  let sawRetryable = false;
  for (let pass = 0; pass < 2; pass++) {
    let waitMs = 0;
    for (const model of models) {
      if (deadModels.has(model)) continue;
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.1
            }
          })
        });

        if (!res.ok) {
          const errText = await res.text();
          console.warn(`[AI Evaluator] Gemini (${model}) HTTP ${res.status}: ${errText.slice(0, 150)}`);
          if (res.status === 404 || res.status === 400) {
            deadModels.add(model);
          } else if (res.status === 429 || res.status === 503) {
            sawRetryable = true;
            waitMs = Math.max(waitMs, retryDelayMs(errText));
            if (res.status === 429 && /PerDay/i.test(errText)) {
              geminiDisabled = true;
              console.warn("[AI Evaluator] Gemini daily quota exhausted; skipping Gemini for the rest of this run.");
              return null;
            }
          }
          continue;
        }

        const data = (await res.json()) as GeminiResponse;
        const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawText) continue;

        const parsed = JSON.parse(rawText);
        geminiFailures = 0;
        return parsed;
      } catch (err) {
        console.warn(`[AI Evaluator] Error evaluating ${label} with ${model}:`, err);
      }
    }

    // With a fallback available, don't sit waiting on Gemini: hand over to Groq immediately.
    if (!sawRetryable || pass === 1 || !budgetOk() || (groqKey() && !groqDisabled)) break;
    await sleep(waitMs);
  }

  if (sawRetryable) {
    geminiFailures++;
    if (geminiFailures >= 2) {
      geminiDisabled = true;
      console.warn("[AI Evaluator] Gemini is overloaded or rate-limited; skipping Gemini for the rest of this run.");
    }
  }
  return null;
}

// ---- Groq fallback (OpenAI-compatible endpoint) ----
const GROQ_MODELS = ["openai/gpt-oss-120b", "llama-3.3-70b-versatile"];
const groqDead = new Set<string>();

async function callGroqJson(prompt: string, label: string, wrapArray: boolean): Promise<any | null> {
  const key = groqKey();
  if (!key || groqDisabled || !budgetOk()) return null;
  if (!aiStartedAt) aiStartedAt = Date.now();

  const content = wrapArray
    ? `${prompt}\n\nIMPORTANT: return ONE JSON object of the form {"results": [ ...the array described above... ]} and nothing else.`
    : prompt;

  let sawRetryable = false;
  for (let pass = 0; pass < 2; pass++) {
    let waitMs = 0;
    for (const model of GROQ_MODELS) {
      if (groqDead.has(model)) continue;
      try {
        const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
          body: JSON.stringify({
            model,
            messages: [{ role: "user", content }],
            temperature: 0.1,
            response_format: { type: "json_object" },
            max_completion_tokens: 4000,
            reasoning_effort: model.includes("gpt-oss") ? "low" : undefined
          })
        });

        if (!res.ok) {
          const errText = await res.text();
          console.warn(`[AI Evaluator] Groq (${model}) HTTP ${res.status}: ${errText.slice(0, 150)}`);
          if (res.status === 404) {
            groqDead.add(model);
          } else if (res.status === 429 || res.status >= 500) {
            sawRetryable = true;
            const retryAfter = Number(res.headers.get("retry-after"));
            const ms = (Number.isFinite(retryAfter) ? retryAfter : 0) * 1000;
            waitMs = Math.max(waitMs, Math.min(Math.max(ms, 3000), 20000));
          }
          continue;
        }

        const data = (await res.json()) as GroqResponse;
        const text = data.choices?.[0]?.message?.content;
        if (!text) continue;

        const parsed = JSON.parse(text);
        groqFailures = 0;
        console.log(`[AI Evaluator] ${label} scored by Groq (${model}).`);
        return parsed;
      } catch (err) {
        console.warn(`[AI Evaluator] Groq error evaluating ${label} with ${model}:`, err);
      }
    }

    if (!sawRetryable || pass === 1 || !budgetOk()) break;
    await sleep(waitMs);
  }

  groqFailures++;
  if (groqFailures >= 2) {
    groqDisabled = true;
    console.warn("[AI Evaluator] Groq is failing; skipping Groq for the rest of this run.");
  }
  return null;
}

async function callAiJson(apiKey: string, prompt: string, label: string, wrapArray: boolean): Promise<any | null> {
  const fromGemini = await callGeminiJson(apiKey, prompt, label);
  if (fromGemini !== null) return fromGemini;
  return callGroqJson(prompt, label, wrapArray);
}

/**
 * Evaluates a single candidate listing (Gemini first, Groq fallback).
 */
export async function evaluateListingWithGemini(
  listing: EnrichedListing,
  targetContext: string
): Promise<AiEvaluation | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim() ?? "";
  if (!apiKey && !groqKey()) return null;

  const descriptionSnippet = (listing.rawText ?? "").replace(/\s+/g, " ").trim().slice(0, 400);

  const prompt = `You are an expert second-hand valuation and deal assessment engine for a personal market watcher in New Zealand.
We are searching second-hand stores (Cash Converters / Dollar Dealers NZ) for: "${targetContext}".

Listing to evaluate:
- Title: "${listing.title}"
- Price: NZD $${listing.price ?? "Unknown"}
- Model Number: "${listing.modelNumber ?? "N/A"}"
- Condition: "${listing.condition ?? "N/A"}"
- Accessories / Includes: "${listing.accessories ?? "N/A"}"
- Store/Seller: "${listing.seller ?? "N/A"}"
- Matched Rule IDs: "${listing.matchedRules.join(", ")}"
- Description snippet: "${descriptionSnippet || "N/A"}"

TASK:
1. Determine if this item is a true positive match for the intended category ("${targetContext}").
   - The item must genuinely BE the target product. A different brand or product type is NOT a match
     (e.g. a Milwaukee or AEG tool is not an EGO tool; a soundbar is not a TV; a non-OLED TV is not an OLED TV).
   - Filter OUT accessories-only, phone cases, boxes, wall brackets, completely different categories (e.g. washing machines, jewelry, wristwatches, unrelated models).
2. Rate the deal attractiveness on a scale of 1 to 10 (10 = incredible steal, 5 = average resale market price, 1 = overpriced or junk).
   - Benchmark against NEW ZEALAND retail prices in NZD (including 15% GST, e.g. PB Tech, Noel Leeming, JB Hi-Fi NZ, Mighty Ape), NOT US USD prices.
   - Factor in condition and inclusions: "BRAND NEW / SEALED" or "IN BOX" items have substantially higher fair value than loose/used items.
3. Provide a short 1-line reason for the rating and valuation, plus your estimated NZD market price.

Respond ONLY with valid, raw JSON in this exact structure:
{
  "isTruePositive": boolean,
  "score": number,
  "verdict": "Steal" | "Great Deal" | "Fair Price" | "Overpriced" | "Not Relevant",
  "estimatedMarketPriceNzd": number,
  "reason": "1-sentence plain text summary of why it matches and if it's a good deal"
}`;

  const parsed = await callAiJson(apiKey, prompt, `"${listing.title}"`, false);
  return toEvaluation(parsed);
}

/**
 * Evaluates candidate listings in batches (default 8 per request) to minimize API calls and 429s.
 * Each batch tries Gemini first, then Groq. If a whole batch fails on both, those listings are
 * left unscored this run (no per-item retry storm). Single-item fallback is used only for items
 * missing from an otherwise valid batch response.
 */
export async function evaluateListingsBatchWithGemini(
  items: BatchEvalInput[],
  batchSize = 8
): Promise<Map<string, AiEvaluation>> {
  const results = new Map<string, AiEvaluation>();
  const apiKey = process.env.GEMINI_API_KEY?.trim() ?? "";
  if ((!apiKey && !groqKey()) || items.length === 0) return results;

  for (let i = 0; i < items.length; i += batchSize) {
    if (!aiAvailable()) {
      console.warn(`[AI Evaluator] Skipping remaining ${items.length - i} listings (AI unavailable this run).`);
      break;
    }

    const chunk = items.slice(i, i + batchSize);
    const batchLabel = `batch ${Math.floor(i / batchSize) + 1} (${chunk.length} items)`;
    const payload = chunk.map(({ listing, targetContext }) => ({
      id: listing.key,
      targetContext,
      title: listing.title,
      priceNzd: listing.price ?? null,
      modelNumber: listing.modelNumber ?? null,
      condition: listing.condition ?? null,
      accessories: listing.accessories ?? null,
      seller: listing.seller ?? null,
      matchedRules: listing.matchedRules,
      descriptionSnippet: (listing.rawText ?? "").replace(/\s+/g, " ").trim().slice(0, 300) || null
    }));

    const prompt = `You are an expert second-hand valuation and deal assessment engine for a personal market watcher in New Zealand (Cash Converters / Dollar Dealers NZ).

Evaluate EACH listing in the JSON array below against its own "targetContext":
1. isTruePositive: true ONLY if the item genuinely IS the target product. Filter OUT accessories-only (chargers, mounts, cables, cases, empty boxes), wrong brands, or unrelated categories.
2. score (1-10): 10 = incredible steal, 5 = average resale market price, 1 = overpriced or junk.
   - Benchmark against NEW ZEALAND retail prices in NZD (including 15% GST, e.g. PB Tech, Noel Leeming, JB Hi-Fi NZ, Mighty Ape), NOT US USD prices.
   - Factor in condition and inclusions: "BRAND NEW / SEALED" or "IN BOX" items have substantially higher fair value than loose/used items.
3. verdict: one of "Steal", "Great Deal", "Fair Price", "Overpriced", "Not Relevant".
4. estimatedMarketPriceNzd: estimated NZD retail/market value (number).
5. reason: 1-sentence plain text summary.

Listings:
${JSON.stringify(payload)}

Respond ONLY with a raw JSON array containing one object per input listing, preserving the exact "id" field:
[
  {
    "id": "string",
    "isTruePositive": boolean,
    "score": number,
    "verdict": "Steal" | "Great Deal" | "Fair Price" | "Overpriced" | "Not Relevant",
    "estimatedMarketPriceNzd": number,
    "reason": "string"
  }
]`;

    const parsed = await callAiJson(apiKey, prompt, batchLabel, true);
    const entries: any[] | undefined = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === "object"
        ? (Object.values(parsed).find((v) => Array.isArray(v)) as any[] | undefined)
        : undefined;

    if (!entries) {
      console.warn(`[AI Evaluator] ${batchLabel} failed; leaving these listings unscored this run.`);
    } else {
      for (const entry of entries) {
        if (entry && typeof entry.id === "string") {
          const ev = toEvaluation(entry);
          if (ev) results.set(entry.id, ev);
        }
      }
      for (const item of chunk) {
        if (results.has(item.listing.key)) continue;
        if (!aiAvailable()) break;
        const single = await evaluateListingWithGemini(item.listing, item.targetContext);
        if (single) results.set(item.listing.key, single);
      }
    }

    if (i + batchSize < items.length) await sleep(BATCH_PAUSE_MS);
  }

  return results;
}

// ---- Model discovery: ask the API which models this key can use, instead of hardcoding slugs ----
const PREFERRED = ["gemini-flash-latest", "gemini-3-flash", "gemini-2.5-flash", "gemini-2.0-flash"];
const deadModels = new Set<string>();
let discovered: Promise<string[]> | null = null;

async function discoverModels(apiKey: string): Promise<string[]> {
  try {
    const names: string[] = [];
    let pageToken = "";
    do {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000&key=${apiKey}${pageToken ? `&pageToken=${pageToken}` : ""}`);
      if (!res.ok) {
        console.warn(`[AI Evaluator] Model list HTTP ${res.status}: ${(await res.text()).slice(0, 150)}`);
        return [...PREFERRED, "gemini-flash-lite-latest"];
      }
      const data = (await res.json()) as { models?: { name: string; supportedGenerationMethods?: string[] }[]; nextPageToken?: string };
      for (const m of data.models ?? []) {
        if (m.supportedGenerationMethods?.includes("generateContent")) names.push(m.name.replace(/^models\//, ""));
      }
      pageToken = data.nextPageToken ?? "";
    } while (pageToken);

    const flash = names.filter((n) => /flash/.test(n) && !/(image|tts|audio|live|embedding|thinking|exp)/.test(n));
    const rank = (n: string) => {
      if (n === "gemini-flash-latest") return -200;
      const isLite = /lite/.test(n);
      const v = parseFloat(n.match(/gemini-(\d+(?:\.\d+)?)/)?.[1] ?? "0");
      if (isLite) return 100 - v; // always prefer full Flash models over lite
      const p = PREFERRED.indexOf(n);
      if (v > 0) return -v * 10 + (/preview/.test(n) ? 1 : 0);
      return p >= 0 ? -50 + p : 50;
    };
    const ordered = [...new Set(flash)].sort((a, b) => rank(a) - rank(b)).slice(0, 4);
    console.log(`[AI Evaluator] Available flash models: ${ordered.join(", ") || "none"}`);
    return ordered.length ? ordered : [...PREFERRED, "gemini-flash-lite-latest"];
  } catch (err) {
    console.warn("[AI Evaluator] Model discovery failed:", err);
    return [...PREFERRED, "gemini-flash-lite-latest"];
  }
}

async function resolveModels(apiKey: string): Promise<string[]> {
  discovered ??= discoverModels(apiKey);
  const list = (await discovered).filter((m) => !deadModels.has(m));
  if (list.length === 0 && deadModels.size > 0 && !(resolveModels as any).warned) {
    (resolveModels as any).warned = true;
    console.warn("[AI Evaluator] No working Gemini model; skipping Gemini for the rest of this run.");
  }
  return list;
}
