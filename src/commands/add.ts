import { CAC } from "cac";
import { addPreset } from "../core/config";

export function registerAddCommand(program: CAC) {
  program
    .command("add <name>", "Add a new hosts preset")
    .option("-d, --description <desc>", "Preset description")
    .option("-f, --file <path>", "Read content from file")
    .action(
      async (name: string, options: { description?: string; file?: string }) => {
        let content: string;

        if (options.file) {
          const file = Bun.file(options.file);
          if (!(await file.exists())) {
            console.error(`Error: Cannot read file '${options.file}'`);
            process.exit(1);
          }
          content = await file.text();
        } else {
          console.error(
            "Error: Content required. Use 'hs add <name> -f <file>'"
          );
          process.exit(1);
        }

        const success = await addPreset({
          name,
          description: options.description,
          content,
        });

        if (success) {
          console.log(`Preset '${name}' added successfully.`);
        } else {
          console.error(`Error: Preset '${name}' already exists.`);
          process.exit(1);
        }
      }
    );
}
