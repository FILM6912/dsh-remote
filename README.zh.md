[English](./README.md) · **中文**

# dsh-remote

[![npm version](https://img.shields.io/npm/v/dsh-remote)](https://www.npmjs.com/package/dsh-remote)
[![downloads](https://img.shields.io/npm/dw/dsh-remote)](https://www.npmjs.com/package/dsh-remote)
[![downloads](https://img.shields.io/npm/dm/dsh-remote)](https://www.npmjs.com/package/dsh-remote)
[![license](https://img.shields.io/github/license/flymysql/dsh-remote)](https://github.com/flymysql/dsh-remote/blob/main/LICENSE)
[![dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-7a3ef3)](https://github.com/topics/dsh-plugin)

由 [@FILM6912](https://github.com/FILM6912) 维护 · [更新日志](./CHANGELOG.md) · [English](./README.md)

**在 DeepSeek Harness 中开发 SSH 主机上的代码，无需搬迁构建和测试环境。**

dsh-remote 是 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（DSH）的 MIT 开源插件。你可以在本地 DSH 会话中打开 Linux 构建机或其他 SSH 主机上的目录，查看文件与 Git diff、使用终端，并让 Agent 在同一台主机上构建和测试。每个工作区独立绑定自己的主机和目录，不同项目可以并行运行。

**使用情况：** 2026 年 12 月 12 日至 18 日，[npm 包下载量为 192,332 次](https://api.npmjs.org/downloads/point/2026-12-12:2026-12-18/dsh-remote)。下载量可能包含自动化和重复请求，不等于用户数或活跃安装数。

**FILM6912 定制版：** [@FILM6912](https://github.com/FILM6912) 维护 [Windows 终端定制功能](https://github.com/FILM6912/dsh-remote/pull/1)。

**Windows 上的 Q200 Ultra：** 通过 Remote SSH 自动启动器打开本地 PowerShell 标签页时，徽标会根据窗口大小自动缩放，显示两秒后进入命令提示符。启动器临时使用 UTF-8 显示块字符，随后恢复原有编码。此功能仅适用于本仓库的定制版本。

![dsh-remote 工作区概览](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workspace-overview.png)

可按习惯使用普通布局，或切换 **IDE 三栏布局**，并排查看远程文件、代码编辑器和原生 Agent 会话。切换布局会保留运行中的任务和未保存的编辑。

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workbench-ide.png" alt="DSH 远程工作区 IDE 模式：远程文件树、代码编辑器和原生 Agent 会话三栏" width="1200"/>

## 安装

在 DSH 中打开「插件 → 添加插件」，在「包名或地址」输入 `dsh-remote@2`，安装后点「立即启用」。使用 DSH Web 也可以在本机运行以下命令。

```bash
dsh plugin --profile web add dsh-remote@2
```

dsh-remote 从 2.0.1 起支持 **DSH 0.3.0-rc.4**。如果插件市场选中了旧版，请在「添加插件」中输入 `dsh-remote@2.1.1`。[为什么会选到旧版？](https://github.com/flymysql/dsh-remote/blob/main/docs/reference.zh.md#dsh-版本兼容性)

安装或升级后，重启 DSH Web 并刷新页面。自动更新状态在设置 → 远程工作区 → 插件偏好中查看。

## 3 步开始

1. **配置主机**：设置 → 远程工作区，编辑 SSH 配置或保存主机凭据；直接写在 `~/.ssh/config` 里的 Host 会出现在主机列表中，点该行的「…」菜单 →「编辑」即可保存成机器并填写登录密码（保存前后入口都是同一个「…」菜单）。打开设置页只读取本地配置，不会登录任何主机；需要检查某台主机时点击该行的「检测连接」（或在编辑表单中测试连接），每次点击只探测这一台。
2. **创建工作区**：添加工作区 → 远程，选择主机与目录。每个工作区独立绑定主机，设置页不选目录或“当前远程机”。
3. **开始开发**：打开工作区文件或切换 IDE 模式，文件打开即可编辑并显示语法高亮，在远端搜索、运行命令并与 Agent 协作。

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workspace-picker-browse.png" alt="选择远程目录：固定路径与确认栏，目录列表占据弹窗主要区域" width="720"/>

## AI 工作记录

在对话末尾点「查看过程」，或从远程文件树、文件页、Git 页打开「AI 工作记录」。选择一轮对话，就能回看改了什么、怎么验证、产出了哪些文件。

这 8 张图来自同一次 DSH Web 实测。DSH 通过 SSH 连接远端 Linux 临时项目，本机配置的 Kimi 模型修复了 C 路由函数的编译错误，随后运行测试和基准程序。截图时远端命令已执行完，主会话仍在生成总结。点击图片可看大图。

| 概览 | 代码影响 |
| --- | --- |
| 三步计划已完成，先看测试结果和重试记录。<br><br>[![概览](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-overview.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-overview.png) | 展开差异，查看 `route_request` 补上的分号。<br><br>[![代码影响](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-impact.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-impact.png) |

| 构建测试 | 性能 |
| --- | --- |
| 对照 GCC 首次报错和修复后通过的 6 个用例。<br><br>[![构建测试](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-checks.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-checks.png) | 第 7 轮吞吐量最低，批次 P99 也最高，达到 80.71 μs。<br><br>[![性能](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-metrics.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-metrics.png) |

| 资源 | 多 Agent |
| --- | --- |
| 查看远端主机的 CPU、内存、磁盘和网络收发。<br><br>[![资源](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-resources.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-resources.png) | 两个 Agent 在独立工作树里分别复核路由边界和 P99 算法。<br><br>[![多 Agent](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-team.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-team.png) |

| 交付物 | 架构 |
| --- | --- |
| 下载的 CSV 和 Markdown 报告均与远端原件逐字节一致。<br><br>[![交付物](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-artifacts.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-artifacts.png) | 从改动推断 `route_request` 对 `strcmp` 和 `strncmp` 的调用。<br><br>[![架构](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-graph.png)](https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/activity-graph.png) |

每轮计时 500 批，每批由 Python 调用 C 函数 256 次。P99 是整批耗时，包含 Python 调用开销。资源页只在可见时通过 SSH 采样，本次主机未返回 NVIDIA GPU 指标。本例中的调用关系来自编辑片段，未经全仓静态分析。

快照、持久任务和并行工作树见 [2.1 远程工作台](https://github.com/flymysql/dsh-remote/blob/main/docs/studio.md) 的「手动工具」。这些工具和实时资源采样需要远端 POSIX 环境和 Python 3.9+。

## 本地工作区也能用

打开普通本地项目后，点击 **IDE 模式** 或 **工作区文件**，即可使用同一套文件树、高亮编辑、递归搜索、Git 差异与本地终端。无需配置 SSH；Agent 继续使用宿主原生文件和命令工具，多个本地、远程项目可并行工作。

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workbench-local.png" alt="本地工作区：文件搜索、高亮编辑和原生 Agent 会话，Agent 已实际完成本地构建" width="1200"/>

## 日常开发

### 搜索远端文件与内容

文件、目录和内容递归搜索，无需先展开目录或同步镜像。默认界面只显示搜索范围与进度摘要；按需展开搜索选项、扫描详情，支持大小写、忽略项、停止与重试。点击结果进入目录或文件对应行。

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workbench-search-results.png" alt="简洁远程搜索：名称搜索结果包含嵌套目录与文件" width="675"/>

### 查看远端 Git 改动

在 2.1 中，使用文件树顶部的「Git 工作树」即可浏览其他工作树，Agent 的工作目录保持不变。在 Git 面板打开「提交历史」，选中一次提交即可查看改动文件和逐文件差异，也可以继续查看父提交。

分别查看工作区和已暂存 diff，筛选文件，点击改动行定位源码。浏览面板保持只读。要暂存、提交或推送，请进入远程工作台并核对操作。

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workbench-git.png" alt="远端 Git 工作区与已暂存改动、文件列表和源码 diff" width="675"/>

### 在远端运行终端

终端进入当前会话的远程目录；像素鱼欢迎图后接真实 SSH shell。已保存凭据可自动应答，支持多终端并行。

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workbench-terminal.png" alt="DSH 远程终端：像素鱼欢迎图与实际 SSH 命令输出" width="1000"/>

### 跨会话共享记忆

把这次任务学到的东西（构建命令、机器怪癖、踩过的坑）用 `rw_memory_write` 存进本地记忆 hub，下次会话自动召回；项目记忆跨机器共享（换一台机器打开同一项目依然可见），写入前有凭据红线扫描。详见详细参考的「共享记忆」。

### 端口转发（SSH 隧道）

谁要发起访问，就在谁那边开监听口：监听口开在本机是本地转发（`ssh -L`），开在远端是远程转发（`ssh -R`）。可同时运行多条；添加转发时可以选择「主机」，每条转发只属于一台机器——给还没连接的主机也能先存下转发，连上后再启动。每条转发都可以点「编辑」调整方向、端口、目标或所属主机，运行中的会先停止、保存后按新配置重新启动。每行能直接勾选「自动重连」——只恢复上次运行中的转发，且按机器隔离，反向转发首次勾选会提示远端监听风险。

从旧版本升级：旧版没有 `lastActive` 的「自动重连」配置会暂停，行上显示「需重新确认」；重新勾选后才会参与自动恢复（反向转发需重新确认远端监听）。

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/port-forwards.png" alt="端口转发面板：本地/反向方向、自动重连勾选框与添加转发表单" width="900"/>

### 与 Agent 一起修改和构建

工具卡展示已应用改动、实际退出码和构建输出，编译诊断可跳转源码。编辑器保存会检测远端冲突、保留 CRLF，并保护保存期间继续输入的内容。

<img src="https://raw.githubusercontent.com/flymysql/dsh-remote/main/docs/shots/workbench-applied-diff.png" alt="Agent 远程编辑成功后的已应用 diff、路径与增删行数" width="485"/>

## 兼容与边界

- 主要面向 **DSH Web 0.2.x**。**dsh-remote 2.1.1** 支持 DSH **0.3.0-rc.1** 至 **rc.4**。0.2.2 需要 **Node.js ≥24.9**。旧版宿主回退、Desktop/TUI 与 Agent diff 差异见[兼容说明](https://github.com/flymysql/dsh-remote/blob/main/docs/reference.zh.md#dsh-版本兼容性)。
- 在精确的 **0.2.3-alpha.4**、**0.3.0-rc.1**、**0.3.0-rc.2**、**0.3.0-rc.3** 和 **0.3.0-rc.4** 上，同一 SSH config 别名绑定的工作区可显式选择官方 SSH Environment / 执行主机；头部显示当前后端并可切回。默认仍是 dsh-remote，官方沙箱失败不会回退到插件 SSH。前置条件与限制见[共存说明](https://github.com/flymysql/dsh-remote/blob/main/docs/reference.zh.md#官方-ssh-environment-共存)。
- 文件栏直接访问远端；镜像按需同步。草稿在当前页面内存，崩溃或强制退出仍可能丢失。
- 手动工具可按需调用远端已安装的语言服务器及 LLDB 或 GDB。插件不托管扩展。Agent 使用配置的 SSH 身份执行命令，请只配置可信主机。

## 文档与社区

[完整工具与配置参考](https://github.com/flymysql/dsh-remote/blob/main/docs/reference.zh.md) · [排障](https://github.com/flymysql/dsh-remote/blob/main/docs/troubleshooting.md) · [自更新修复](https://github.com/flymysql/dsh-remote/blob/main/docs/self-heal.md) · [升级指南](https://github.com/flymysql/dsh-remote/blob/main/docs/migration-1.0.md) · [更新记录](https://github.com/flymysql/dsh-remote/blob/main/CHANGELOG.md)

[代码仓库](https://github.com/FILM6912/dsh-remote) · [贡献指南](./CONTRIBUTING.md) · [定制版维护者](#定制版维护者)

### 定制版维护者

<a href="https://github.com/FILM6912"><img src="https://avatars.githubusercontent.com/u/110533343?s=80&v=4" width="40" height="40" alt="@FILM6912" /></a>

**[@FILM6912](https://github.com/FILM6912)** — [Q200 Ultra 启动画面与 Windows PowerShell 测试（PR #1）](https://github.com/FILM6912/dsh-remote/pull/1)

[上游项目](https://github.com/flymysql/dsh-remote) · [MIT 许可证](./LICENSE)
