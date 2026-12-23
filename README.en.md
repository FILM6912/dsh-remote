# dsh-remote for Windows and SSH

[Read in Thai](./README.md) · [Read in Chinese](./README.zh.md)

**Original repository:** <https://github.com/flymysql/dsh-remote>. FILM6912 built this edition on `flymysql`’s `dsh-remote` and added the Q200 Ultra startup screen for Windows.

**FILM6912 Custom** is a DeepSeek Harness (DSH) plugin for working across local folders and SSH hosts. Open a separate workspace for each project. The `Remote SSH` launcher uses the active workspace to decide where to run your commands.

Despite its name, `Remote SSH` also opens local terminals. In a local Windows folder, you’ll see **Q200 Ultra** for two seconds, followed by the PowerShell prompt.

## Install the custom edition

Clone this repository on the machine running DSH. The npm package named `dsh-remote` distributes the upstream version, not this customization.

```powershell
git clone https://github.com/FILM6912/dsh-remote.git
cd dsh-remote
(Get-Location).Path
```

1. Copy the absolute path printed by PowerShell. In DSH, open **Plugins → Add plugin**.
2. Paste the directory path into **Package name or address**. Select **Install**, then **Enable now**.
3. Keep the checkout in place. Restart DSH if prompted.

If you already have the upstream package, check which directory DSH loads. Both editions use the same package name.

## Connect a project to an SSH host

1. Open **Settings → Remote workspaces**. Add a host or choose an SSH alias and select **Test connection**.
2. Select **Add workspace → Remote**, choose the host and directory, and open a session in that workspace. Saving a host does not move an existing session.
3. In the new terminal, check `hostname` and, on Linux, `pwd`. Edit a file and review its diff in the Git panel before staging it.

## Check the Windows startup screen

Q200 is specific to user-created local Windows tabs opened through `Remote SSH`. Direct PowerShell sessions outside DSH and actual SSH connections do not use this splash. To test locally, open a new tab in a local folder and run `Get-Location` after the logo disappears.

- **No artwork:** Check the launcher and open a new tab after resizing. The smallest image needs 25 columns and 12 rows.
- **Missing glyphs:** Use a monospace font with Unicode Block Elements (`▘ ▝ ▖ ▗`). The launcher temporarily uses UTF-8 and restores the previous encoding afterward.
- **Change the duration:** Update `Start-Sleep` in the [launcher](./lib/warm-terminal.js) and the timing bounds in the [tests](./test/ultra.test.js).

Run the tests from the repository root with Node.js on Windows:

```powershell
node --test test/ultra.test.js
```

## Further reading and maintenance

[Configuration reference](./docs/reference.en.md) · [SSH troubleshooting](./docs/troubleshooting.en.md) · [Changelog](./CHANGELOG.md)

**Custom edition maintainer:** [@FILM6912](https://github.com/FILM6912) · [MIT license](./LICENSE)
