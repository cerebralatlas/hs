import { CAC } from "cac";
import { listPresets } from "../core/config";

export function registerListCommand(program: CAC) {
  program
    .command("list", "List all hosts presets")
    .action(async () => {
      const presets = await listPresets();
      if (presets.length === 0) {
        console.log("No presets found. Use 'hs add' to create one.");
        return;
      }
      console.log("Presets:");
      for (const preset of presets) {
        console.log(`  - ${preset.name}`);
        if (preset.description) {
          console.log(`    ${preset.description}`);
        }
      }
    });
}
