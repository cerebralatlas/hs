import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const CONFIG_DIR = join(__dirname, "..", "..", "configs");
const CONFIG_FILE = join(CONFIG_DIR, "presets.json");

export interface Preset {
  name: string;
  description?: string;
  content: string;
}

export interface PresetsConfig {
  presets: Preset[];
}

export function getConfigPath(): string {
  return CONFIG_FILE;
}

export async function readConfig(): Promise<PresetsConfig> {
  const file = Bun.file(CONFIG_FILE);
  if (!(await file.exists())) {
    const initialConfig: PresetsConfig = { presets: [] };
    await writeConfig(initialConfig);
    return initialConfig;
  }
  try {
    return await file.json() as PresetsConfig;
  } catch {
    return { presets: [] };
  }
}

export async function writeConfig(config: PresetsConfig): Promise<void> {
  const file = Bun.file(CONFIG_FILE);
  await Bun.write(file, JSON.stringify(config, null, 2));
}

export async function getPreset(name: string): Promise<Preset | null> {
  const config = await readConfig();
  return config.presets.find((p) => p.name === name) || null;
}

export async function addPreset(preset: Preset): Promise<boolean> {
  const config = await readConfig();
  if (config.presets.some((p) => p.name === preset.name)) {
    return false;
  }
  config.presets.push(preset);
  await writeConfig(config);
  return true;
}

export async function removePreset(name: string): Promise<boolean> {
  const config = await readConfig();
  const index = config.presets.findIndex((p) => p.name === name);
  if (index === -1) {
    return false;
  }
  config.presets.splice(index, 1);
  await writeConfig(config);
  return true;
}

export async function updatePreset(
  name: string,
  updates: Partial<Preset>
): Promise<boolean> {
  const config = await readConfig();
  const preset = config.presets.find((p) => p.name === name);
  if (!preset) {
    return false;
  }
  Object.assign(preset, updates);
  await writeConfig(config);
  return true;
}

export async function listPresets(): Promise<Preset[]> {
  const config = await readConfig();
  return config.presets;
}
