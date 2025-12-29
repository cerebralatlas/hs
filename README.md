# hs

A cross-platform CLI tool for managing and switching Hosts configurations with ease.

## Features

- **Cross-Platform**: Works on Windows, macOS, and Linux
- **Preset Management**: Save and switch between multiple Hosts configurations
- **Simple Interface**: Clean command-line interface with intuitive commands
- **Safe Operations**: Automatic backup before modifying Hosts file

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) >= 1.0.0

### Installation

#### Unix/macOS

```bash
curl -fsSL https://raw.githubusercontent.com/cerebralatlas/hs/main/install.sh | bash
```

Or install manually:

```bash
git clone https://github.com/cerebralatlas/hs.git
cd hs
bun install
bun add -g .
```

#### Windows

```powershell
irm https://raw.githubusercontent.com/cerebralatlas/hs/main/install.ps1 | iex
```

Or install manually:

```powershell
git clone https://github.com/cerebralatlas/hs.git
cd hs
bun install
bun add -g .
```

## Usage

```
hs                      # Show help
hs list                 # List all presets
hs status               # Show current Hosts status
hs preview <name>       # Preview a preset without switching
hs switch <name>        # Switch to specified preset
hs add <name> -f <file> # Add preset from file
hs remove <name>        # Remove preset
hs edit <name> -f <file># Edit preset from file
```

### Examples

```bash
# List all presets
hs list

# Switch to a preset (with confirmation)
hs switch development

# Switch without confirmation
hs switch production -y

# Add preset from file
hs add local -f hosts.local

# Remove a preset
hs remove staging
```

## Commands

| Command                    | Description                       |
| -------------------------- | --------------------------------- |
| `hs`                       | Display help information          |
| `hs list`                  | List all saved presets            |
| `hs status`                | Show current Hosts configuration  |
| `hs preview <name>`        | Preview a preset without switching|
| `hs switch <name>`         | Switch to the specified preset    |
| `hs add <name> -f <file>`  | Add a new preset from file        |
| `hs remove <name>`         | Remove a preset                   |
| `hs edit <name> -f <file>` | Edit preset content from file     |

## Configuration

Presets are stored in `configs/presets.json`:

```json
{
  "presets": [
    {
      "name": "development",
      "description": "Local development settings",
      "content": "127.0.0.1 localhost\n192.168.1.100 dev.example.com"
    }
  ]
}
```

## License

MIT

## Contributing

Contributions are welcome. Please feel free to submit issues and pull requests.
