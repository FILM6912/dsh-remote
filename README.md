**English** · [中文](./README.zh.md)

# dsh-remote

[![npm version](https://img.shields.io/npm/v/dsh-remote)](https://www.npmjs.com/package/dsh-remote)
[![downloads](https://img.shields.io/npm/dw/dsh-remote)](https://www.npmjs.com/package/dsh-remote)
[![downloads](https://img.shields.io/npm/dm/dsh-remote)](https://www.npmjs.com/package/dsh-remote)
[![license](https://img.shields.io/github/license/flymysql/dsh-remote)](https://github.com/flymysql/dsh-remote/blob/main/LICENSE)
[![dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-7a3ef3)](https://github.com/topics/dsh-plugin)

Maintained by [@FILM6912](https://github.com/FILM6912) · [Changelog](./CHANGELOG.md) · [中文说明](./README.zh.md)

**Work on SSH-hosted code from DeepSeek Harness without moving your build or test environment.**

dsh-remote is an MIT-licensed plugin for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH). Open a directory on a Linux build server or another SSH host from your local DSH session. Inspect files and Git diffs, run a terminal, and let the agent build and test on that same host. Each workspace binds to its own host and directory, so related projects can run side by side without sharing an active host.

**Usage:** [192,332 npm package downloads](https://api.npmjs.org/downloads/point/2026-12-12:2026-12-18/dsh-remote) from December 12 to 18, 2026. Downloads can include automated or repeat requests; they are not a count of people or active installations.

**FILM6912 Custom:** [@FILM6912](https://github.com/FILM6912) maintains the [Windows terminal customization](https://github.com/FILM6912/dsh-remote/pull/1).

**Q200 Ultra on Windows:** When you open a local PowerShell tab through the automatic Remote SSH launcher, the logo fits the terminal window and displays for two seconds before the prompt appears. The launcher temporarily uses UTF-8 to display block characters, then restores the previous encoding. This customization is specific to this fork.

![dsh-remote workspace overview](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workspace-overview.png)

Choose the standard layout or the **three-column IDE layout** to see the file tree, editor, and native agent conversation side by side. Switching layouts keeps running tasks and unsaved edits.

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workbench-ide.png" alt="DSH remote IDE with file tree, native code editor and agent conversation" width="1200"/>

## Install

In DSH, open **Plugins → Add plugin**, enter `dsh-remote@2` in **Package name or address**, then click **Install** and **Enable now**. For DSH Web, you can also run this command locally.

```bash
dsh plugin --profile web add dsh-remote@2
```

Support for **DSH 0.3.0-rc.4** starts with dsh-remote 2.0.1. If Plugin Hub selects an older version, enter `dsh-remote@2.1.1` under **Add plugin**. [Why did DSH select an older version?](https://github.com/flymysql/dsh-remote/blob/main/docs/reference.en.md#dsh-version-compatibility)

After installation or an upgrade, restart DSH Web and refresh the page. Check automatic-update status under Settings → Remote workspaces → Preferences.

## Start in 3 steps

1. **Configure a host**: open Settings → Remote workspaces to edit SSH configuration or save credentials. Hosts already in `~/.ssh/config` are listed there — open the row's `…` menu and choose **Edit** to save it as a machine and fill in its login password (the entry is the same `…` menu before and after saving). Opening settings only reads local configuration and never logs in to any host. To check a host, click **Test connection** on that row (or test from its edit form); each click probes only that host.
2. **Create a workspace**: Add workspace → Remote, then choose a host and folder. Each workspace binds its own host; settings have no folder selection or global active host.
3. **Develop remotely**: open workspace files or enter IDE mode to edit with syntax highlighting, search, run commands and collaborate with the agent. Files open ready to edit.

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workspace-picker-browse.png" alt="Remote folder picker with fixed path and confirmation controls and a large directory list" width="720"/>

## AI activity

Open **AI activity** from the remote file tree, file view or Git panel. Select a turn to see what changed and how it was checked.

These screenshots follow a real DSH Web session. DSH connected to a temporary Linux project over SSH. The locally configured Kimi model fixed a build error in a C routing function, then ran the tests and benchmark. The remote commands had finished while the main session was still generating its summary. Select an image to enlarge it.

| Overview | Code impact |
| --- | --- |
| Check the three completed steps, test totals and retry count.<br><br>[![Overview](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-overview.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-overview.png) | Expand the diff to see the missing semicolon in `route_request`.<br><br>[![Code impact](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-impact.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-impact.png) |

| Build and tests | Performance |
| --- | --- |
| Compare the initial GCC errors with the six passing tests on retry.<br><br>[![Build and tests](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-checks.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-checks.png) | Run 7 of 8 had the lowest throughput and the highest batch P99 at 80.71 μs.<br><br>[![Performance](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-metrics.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-metrics.png) |

| Resources | Agents |
| --- | --- |
| Inspect remote CPU, memory, disk usage and network traffic.<br><br>[![Resources](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-resources.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-resources.png) | Two agents review test coverage and the P99 calculation in separate worktrees.<br><br>[![Agents](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-team.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-team.png) |

| Artifacts | Architecture |
| --- | --- |
| The downloaded CSV and Markdown report matched the remote files byte for byte.<br><br>[![Artifacts](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-artifacts.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-artifacts.png) | Follow the inferred calls from `route_request` to `strcmp` and `strncmp`.<br><br>[![Architecture](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-graph.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-graph.png) |

Each run timed 500 batches of 256 C function calls from Python. P99 measures a whole batch, including Python overhead. Host charts sample over SSH only while visible. This host returned no NVIDIA GPU metrics. The call graph here was inferred from the edit, without a full static analysis.

[Remote workspace 2.1](https://github.com/flymysql/dsh-remote/blob/main/docs/studio.md#english) covers snapshots, durable tasks and parallel worktrees under **Manual tools**. These tools and live resource charts require Python 3.9+ on a POSIX remote.

## Local workspaces too

Open a normal local project and choose **IDE mode** or **Workspace files** to use the same file tree, highlighted editor, recursive search, Git diffs and local terminal. No SSH setup is required. Agents keep using the host’s native file and command tools; local and remote projects can run in parallel.

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workbench-local.png" alt="Local workspace with file search, highlighted editing and a native Agent conversation after an actual local build" width="1200"/>

## Everyday development

### Search remote names and contents

Find files, directories or content recursively without expanding folders or syncing a mirror first. The default view keeps scope and progress compact; expand search options or scan details when needed. Case sensitivity, ignored directories, stop and retry remain available. Results reveal a directory or open the matching file line.

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workbench-search-results.png" alt="Compact remote recursive search results with a nested directory and file" width="675"/>

### Inspect remote Git changes

In 2.1, use the file tree’s **Git worktree** selector to browse another checkout without moving the agent’s working directory. In the Git panel, open **Commit history** to inspect a commit’s files and patches or follow its parents.

Switch between working-tree and staged diffs, filter files and jump from a changed line to source. The browsing panel stays read-only. Open Workspace to review and confirm staging, commits and pushes.

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workbench-git.png" alt="Remote Git working-tree and staged changes with file list and source diff" width="675"/>

### Run a remote terminal

The terminal starts in the session's remote directory. A pixel fish welcomes you before the real SSH shell; saved credentials can answer authentication automatically, and multiple terminals can run together.

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workbench-terminal.png" alt="Native remote terminal with pixel fish and actual SSH command output" width="1000"/>

### Shared memories across sessions

Persist what this task taught you (build commands, machine quirks, dead ends) with `rw_memory_write` into the local memory hub; the next session recalls it automatically. Project memories are shared across machines (open the same project on another host and they are there), and writes pass a credential red line first. See the detailed reference for the full memory section.

### Port forwarding (SSH tunnels)

Open the listener on the side that initiates the connection: a listener here is a local forward (`ssh -L`); one on the remote is a reverse forward (`ssh -R`). Run several at once. Each forward names its **host**, so you can define a tunnel for a machine that is not connected yet and start it once that machine is. Every forward can be edited in place — direction, ports, target or owning host; a running one is stopped first and restarted with the new settings. Tick auto reconnect per row to restore only the forwards that were running, scoped to their machine — enabling it for a reverse forward first warns that the remote will listen again.

Upgrading from an older version: auto-reconnect entries that predate `lastActive` are paused and marked "Re-confirm" in the row; tick them again to opt back in (reverse forwards also need the remote-listening warning acknowledged).

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/port-forwards.png" alt="Port forwarding panel with local/reverse directions, per-row auto reconnect and the add form" width="900"/>

### Edit and build with the agent

Tool cards show applied changes, actual exit codes and build output, with compiler diagnostics linking to source. Saving detects remote conflicts, preserves CRLF and protects newer input typed during the save.

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workbench-applied-diff.png" alt="Applied remote agent edit with diff, file path and added/deleted line counts" width="485"/>

## Compatibility and limits

- Primarily targets **DSH Web 0.2.x**. **dsh-remote 2.1.1** supports DSH **0.3.0-rc.1** through **rc.4**. DSH 0.2.2 needs **Node.js ≥24.9**. See the [compatibility reference](https://github.com/flymysql/dsh-remote/blob/main/docs/reference.en.md#dsh-version-compatibility) for older-host fallbacks, Desktop/TUI and agent-diff differences.
- On **0.2.3-alpha.4**, **0.3.0-rc.1**, **0.3.0-rc.2**, **0.3.0-rc.3** and **0.3.0-rc.4**, a workspace bound through a concrete SSH config alias can explicitly opt into official SSH Environment / exec-host. The header identifies the backend and offers an explicit switch back; dsh-remote remains the default and official sandbox failures never fall back to plugin SSH. See [coexistence requirements and limits](https://github.com/flymysql/dsh-remote/blob/main/docs/reference.en.md#official-ssh-environment-coexistence).
- Files access the remote host directly; mirrors sync on demand. Drafts live in page memory and can be lost after a crash or forced exit.
- Manual tools can invoke language servers and LLDB or GDB installed on the remote host. The plugin does not host extensions. Only connect to trusted hosts. The agent runs commands as your configured SSH user.

## Documentation and community

[Full tool and configuration reference](https://github.com/flymysql/dsh-remote/blob/main/docs/reference.en.md) · [Troubleshooting](https://github.com/flymysql/dsh-remote/blob/main/docs/troubleshooting.en.md) · [Self-update recovery](https://github.com/flymysql/dsh-remote/blob/main/docs/self-heal.md) · [Upgrade guide](https://github.com/flymysql/dsh-remote/blob/main/docs/migration-1.0.md) · [Changelog](https://github.com/flymysql/dsh-remote/blob/main/CHANGELOG.md)

[Repository](https://github.com/FILM6912/dsh-remote) · [Contributing](./CONTRIBUTING.md) · [Custom edition maintainer](#custom-edition-maintainer)

### Custom edition maintainer

<a href="https://github.com/FILM6912"><img src="https://avatars.githubusercontent.com/u/110533343?s=80&v=4" width="40" height="40" alt="@FILM6912" /></a>

**[@FILM6912](https://github.com/FILM6912)** — [Q200 Ultra splash and Windows PowerShell tests (PR #1)](https://github.com/FILM6912/dsh-remote/pull/1)

[Upstream project](https://github.com/flymysql/dsh-remote) · [MIT license](./LICENSE)
