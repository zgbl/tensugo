# Desktop 新版下载提示开关

唯一开关在公开网站仓库的 `docs/download/latest/version.json`。Desktop 启动时读取它，运行中每六小时复查一次；发现 `enabled: true` 且 `version` 高于本机版本，便在窗口顶部显示新版提示和下载按钮。按钮打开对应系统的公开下载页，不在应用内安装。

## 发布顺序

1. 发布 GitHub Release，确认 macOS DMG、Windows 含引擎 MSI 和 Windows 纯界面 MSI 都能下载。
2. 更新并发布两个 `docs/download/latest/.../index.html` 下载页，实际点击检查链接、版本和文件名。等待网站页面可访问。
3. **最后**编辑 `docs/download/latest/version.json`：把 `version` 改成安装包里的三段版本号（例如 `1.1.28`），同时把 `enabled` 改成 `true`，提交并推送公开网站仓库的 `main`。这就是通知开关。`docs/**` 的变更会触发 Pages 部署。GitHub Raw 最多可能缓存约五分钟。
4. 用低于该版本的 Desktop 打开应用，确认提示及下载按钮；同版本不应提示。关闭提示只作用于该版本，新版本会再次出现。

撤回提示时把 `enabled` 改回 `false`，并把 `version` 改为 `0.0.0`，提交并推送。不要提前把未来版本号写进清单：旧版 Desktop 可能不认识 `enabled` 字段。

可选 `notes.zh/en/ja/ko` 是横幅短说明；`mandatory` 默认 `false`，普通更新不要改成 `true`。正式安装包的版本号应与 Desktop 的 `version.json`、`package.json`、`tauri.conf.json` 一致。
