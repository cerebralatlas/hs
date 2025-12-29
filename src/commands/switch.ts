import { CAC } from "cac";
import { getPreset } from "../core/config";
import { writeHosts, backupHosts, readHosts } from "../core/hosts";

export function registerSwitchCommand(program: CAC) {
  program
    .command("switch <name>", "Switch to a hosts preset")
    .option("-y, --yes", "Skip confirmation")
    .action(async (name: string, options: { yes?: boolean }) => {
      const preset = await getPreset(name);
      if (!preset) {
        console.error(`Error: Preset '${name}' not found.`);
        console.log("Use 'hs list' to see available presets.");
        process.exit(1);
      }

      await readHosts();
      console.log(`Switching to preset '${name}'...`);
      console.log("");

      if (!options.yes) {
        const input = prompt(
          "This will modify your hosts file. Continue? (y/N) "
        );
        if (!input || input.toLowerCase() !== "y") {
          console.log("Cancelled.");
          process.exit(0);
        }
      }

      // Backup current hosts
      try {
        const backupPath = await backupHosts();
        console.log(`Backup saved to: ${backupPath}`);
      } catch (err) {
        console.warn(`Warning: Failed to create backup. ${(err as Error).message}`);
      }

      // Write new hosts
      try {
        await writeHosts(preset.content);
        console.log(`Hosts file updated successfully.`);
      } catch (err) {
        console.error((err as Error).message);
        process.exit(1);
      }
    });
}
