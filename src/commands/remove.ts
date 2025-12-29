import { CAC } from "cac";
import { removePreset } from "../core/config";

export function registerRemoveCommand(program: CAC) {
  program
    .command("remove <name>", "Remove a hosts preset")
    .action(async (name: string) => {
      const success = await removePreset(name);
      if (success) {
        console.log(`Preset '${name}' removed successfully.`);
      } else {
        console.error(`Error: Preset '${name}' not found.`);
        process.exit(1);
      }
    });
}
