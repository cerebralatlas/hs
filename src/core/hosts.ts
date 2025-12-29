import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const BACKUP_DIR = join(__dirname, "..", "..", "backups");

export type Platform = "windows" | "macos" | "linux" | "unknown";

export function getPlatform(): Platform {
  const platform = process.platform;
  if (platform === "win32") return "windows";
  if (platform === "darwin") return "macos";
  if (platform === "linux") return "linux";
  return "unknown";
}

export function getHostsPath(): string {
  const platform = getPlatform();
  switch (platform) {
    case "windows":
      return "C:\\Windows\\System32\\drivers\\etc\\hosts";
    case "macos":
    case "linux":
      return "/etc/hosts";
    default:
      throw new Error(`Unsupported platform: ${platform}`);
  }
}

export async function readHosts(): Promise<string> {
  const hostsPath = getHostsPath();
  const file = Bun.file(hostsPath);
  if (!(await file.exists())) {
    return "";
  }
  return await file.text();
}

export async function writeHosts(content: string): Promise<void> {
  const hostsPath = getHostsPath();
  const platform = getPlatform();

  if (platform === "windows") {
    await writeHostsWindows(content, hostsPath);
  } else {
    await writeHostsUnix(content, hostsPath);
  }
}

async function writeHostsWindows(content: string, hostsPath: string): Promise<void> {
  try {
    const file = Bun.file(hostsPath);
    await Bun.write(file, content);
  } catch {
    throw new Error(
      `Permission denied: Cannot write to ${hostsPath}\n` +
      `Please run Terminal as Administrator and try again.\n` +
      `To run as Administrator:\n` +
      `  - Press Win + X, then select "Terminal (Admin)" or "Command Prompt (Admin)"\n` +
      `  - Or right-click on Terminal and select "Run as administrator"`
    );
  }
}

async function writeHostsUnix(content: string, hostsPath: string): Promise<void> {
  try {
    const file = Bun.file(hostsPath);
    await Bun.write(file, content);
  } catch {
    // Fall back to sudo tee
    const proc = Bun.spawn({
      cmd: ["sudo", "tee", hostsPath],
      stdin: new Blob([content]),
      stdout: "pipe",
      stderr: "pipe",
    });
    await proc;
    if (proc.exitCode !== 0) {
      throw new Error("Failed to write hosts file. Please enter your sudo password.");
    }
  }
}

export async function backupHosts(): Promise<string> {
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupPath = join(BACKUP_DIR, `hosts-${timestamp}.bak`);

  // Ensure backup directory exists
  const platform = getPlatform();
  if (platform === "windows") {
    Bun.spawn({
      cmd: ["powershell", "-Command", `New-Item -ItemType Directory -Force -Path "${BACKUP_DIR}"`],
      stdout: "pipe",
      stderr: "pipe",
    });
    // Read and write backup using PowerShell to avoid path issues
    const hostsContent = await readHosts();
    const contentBase64 = Buffer.from(hostsContent).toString("base64");
    Bun.spawn({
      cmd: ["powershell", "-Command", `[System.IO.File]::WriteAllBytes('${backupPath}', [Convert]::FromBase64String('${contentBase64}'))`],
      stdout: "pipe",
      stderr: "pipe",
    });
  } else {
    Bun.spawn({
      cmd: ["mkdir", "-p", BACKUP_DIR],
      stdout: "pipe",
      stderr: "pipe",
    });
    const hostsContent = await readHosts();
    await Bun.write(backupPath, hostsContent);
  }

  return backupPath;
}
