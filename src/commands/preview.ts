import { CAC } from "cac";
import { getPreset } from "../core/config";

export function registerPreviewCommand(program: CAC) {
  program
    .command("preview <name>", "Preview a hosts preset without switching")
    .action(async (name: string) => {
      const preset = await getPreset(name);
      if (!preset) {
        console.error(`Error: Preset '${name}' not found.`);
        console.log("Use 'hs list' to see available presets.");
        process.exit(1);
      }

      console.log(`Preset: ${name}`);
      if (preset.description) {
        console.log(`Description: ${preset.description}`);
      }
      console.log("");
      console.log("--- hosts content ---");
      console.log(preset.content || "(empty)");
    });
}
