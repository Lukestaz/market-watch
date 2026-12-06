import { readFileSync, existsSync, readdirSync } from "node:fs";
import path from "node:path";
import yaml from "yaml";
import type { SearchConfig } from "./models.js";

const DEFAULT_CONFIG_DIR = "config";

function withExtraSearches(searches: SearchConfig[], configDirectory: string): SearchConfig[] {
  const extraFiles = readdirSync(configDirectory)
    .filter((name) => /^searches\..+\.json$/.test(name))
    .sort();
  const merged = [...searches];
  const existingIds = new Set(searches.map((search) => search.id));
  for (const name of extraFiles) {
    const extras = JSON.parse(readFileSync(path.join(configDirectory, name), "utf8")) as SearchConfig[];
    for (const search of extras) {
      if (existingIds.has(search.id)) continue;
      existingIds.add(search.id);
      merged.push(search);
    }
  }
  return merged;
}

export function loadConfig(configDirectory = DEFAULT_CONFIG_DIR): SearchConfig[] {
  const jsonPath = path.join(configDirectory, "searches.json");
  const yamlPath = path.join(configDirectory, "searches.yaml");

  if (existsSync(jsonPath)) {
    const raw = readFileSync(jsonPath, "utf8");
    const parsed = JSON.parse(raw);
    return withExtraSearches(Array.isArray(parsed) ? parsed : (parsed.searches ?? []), configDirectory);
  }

  if (existsSync(yamlPath)) {
    const raw = readFileSync(yamlPath, "utf8");
    const parsed = yaml.parse(raw) as any;
    return withExtraSearches(Array.isArray(parsed) ? parsed : (parsed?.searches ?? []), configDirectory);
  }

  throw new Error(`Neither searches.json nor searches.yaml found in ${configDirectory}`);
}
