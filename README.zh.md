# dsh-remote：在 Windows 本机与 SSH 主机之间切换

[泰语版](./README.md) · [英文版](./README.en.md)

**原始仓库：** <https://github.com/flymysql/dsh-remote>。FILM6912 在 `flymysql` 的 `dsh-remote` 基础上开发了此定制版，新增 Windows 终端的 Q200 Ultra 启动画面。

**FILM6912 定制版**是为 DeepSeek Harness（DSH）开发的插件。给本地项目和服务器上的项目分别建立工作区后，`Remote SSH` 启动器会根据当前工作区决定命令在哪台机器上执行。

选择 `Remote SSH` 并不一定会连接服务器。在 Windows 本地目录中新建终端时，**Q200 Ultra** 会显示两秒，然后进入 PowerShell 提示符。

## 安装定制版

在运行 DSH 的机器上用 Git 克隆本仓库。npm 上的同名包 `dsh-remote` 是上游版本，不包含此定制功能。

```powershell
git clone https://github.com/FILM6912/dsh-remote.git
cd dsh-remote
(Get-Location).Path
```

1. 复制最后一条命令输出的完整路径，在 DSH 中打开「插件 → 添加插件」。
2. 将目录路径粘贴到「包名或地址」，选择「安装」，然后点击「立即启用」。
3. 保留本地仓库目录。如 DSH 提示重启，请重启后再测试。

两个版本的包名相同。如果已安装上游版本，请确认 DSH 加载的是刚克隆的目录。

## 连接远程工作区

1. 打开「设置 → 远程工作区」，添加主机或选择 SSH 别名，点击「测试连接」。
2. 选择「添加工作区 → 远程」，指定主机和目录，然后在新工作区中打开会话。保存主机不会切换已有会话。
3. 在终端运行 `hostname`，在 Linux 上用 `pwd` 核对目录。编辑文件后，在 Git 面板检查差异再暂存。

## Q200 显示与排障

此启动画面仅适用于用户通过 `Remote SSH` 打开的 Windows 本地终端，不影响 DSH 外部的 PowerShell 或实际 SSH 连接。在本地目录打开新标签页，待画面消失后运行 `Get-Location` 即可检查工作目录。

- **没有画面：** 检查终端启动器，放大窗口后重新打开标签页。最小图片需要 25 列、12 行。
- **显示方框：** 选择支持 Unicode 块元素（`▘ ▝ ▖ ▗`）的等宽字体。启动器仅在显示期间使用 UTF-8，随后恢复原编码。
- **修改时长：** 调整[启动器](./lib/warm-terminal.js)中的 `Start-Sleep`，并同步更新[测试](./test/ultra.test.js)中的时间范围。

在安装了 Node.js 的 Windows 环境下，从仓库根目录运行：

```powershell
node --test test/ultra.test.js
```

## 文档与维护

[配置参考](./docs/reference.zh.md) · [SSH 故障排查](./docs/troubleshooting.md) · [更新日志](./CHANGELOG.md)

**定制版维护者：** [@FILM6912](https://github.com/FILM6912) · [MIT 许可证](./LICENSE)
