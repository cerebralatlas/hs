import { CAC } from "cac";
import { readHosts, getHostsPath, getPlatform } from "../core/hosts";

export function registerStatusCommand(program: CAC) {
  program
    .command("status", "Show current hosts configuration")
    .action(async () => {
      const platform = getPlatform();
      const hostsPath = getHostsPath();
      const hosts = await readHosts();

      console.log(`Platform: ${platform}`);
      console.log(`Hosts file: ${hostsPath}`);
      console.log("");
      console.log("Current hosts content:");
      console.log("-".repeat(40));
      console.log(hosts || "(empty)");
    });
}
