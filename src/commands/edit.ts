import { CAC } from "cac";
import { updatePreset, getPreset } from "../core/config";

export function registerEditCommand(program: CAC) {
  program
    .command("edit <name>", "Edit a hosts preset")
    .option("-d, --description <desc>", "Update description")
    .option("-f, --file <path>", "Read content from file")
    .action(
      async (
        name: string,
        options: { description?: string; file?: string }
      ) => {
        const existing = await getPreset(name);
        if (!existing) {
          console.error(`Error: Preset '${name}' not found.`);
          process.exit(1);
        }

        const updates: { description?: string; content?: string } = {};

        if (options.description) {
          updates.description = options.description;
        }

        if (options.file) {
          const file = Bun.file(options.file);
          if (!(await file.exists())) {
            console.error(`Error: Cannot read file '${options.file}'`);
            process.exit(1);
          }
          updates.content = await file.text();
        }

        if (Object.keys(updates).length === 0) {
          console.error("Error: No update provided. Use -d or -f option.");
          process.exit(1);
        }

        const success = await updatePreset(name, updates);
        if (success) {
          console.log(`Preset '${name}' updated successfully.`);
        } else {
          console.error(`Error: Failed to update preset '${name}'.`);
          process.exit(1);
        }
      }
    );
}
