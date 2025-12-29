import { CAC } from "cac";
import { registerListCommand } from "./commands/list";
import { registerStatusCommand } from "./commands/status";
import { registerAddCommand } from "./commands/add";
import { registerRemoveCommand } from "./commands/remove";
import { registerEditCommand } from "./commands/edit";
import { registerSwitchCommand } from "./commands/switch";
import { registerPreviewCommand } from "./commands/preview";

const program = new CAC("hs");

program.version("1.0.0");
program.usage("[command] [options]");

// Register commands
registerListCommand(program);
registerStatusCommand(program);
registerAddCommand(program);
registerRemoveCommand(program);
registerEditCommand(program);
registerSwitchCommand(program);
registerPreviewCommand(program);

// Global options
program.help();

program.parse();
