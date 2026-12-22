# claudia 白裙

Claude 桌面版 Code 分頁的淺色主題：米白與橘色配色，加上右下角的向量背景圖。

## 安裝

桌面版：按輸入框旁的 **+** → **Plugins** → **Add marketplace**，輸入 `a23718408/claudia-white-dress`，再按 **Add plugin**。

終端機的 Claude Code：

```
/plugin install claudia-white-dress --marketplace a23718408/claudia-white-dress
```

或在一般命令列：

```
claude plugin install claudia-white-dress --marketplace a23718408/claudia-white-dress
```

儲存庫若是私人的，那台裝置要先能用 git 登入 GitHub（例如 `gh auth login` 後執行 `gh auth setup-git`）。安裝過程不會跳出登入畫面。

## 使用

安裝後開新對話，在輸入框輸入：

| 指令 | 效果 |
|---|---|
| `/claudia-theme soft` | 柔和背景（預設） |
| `/claudia-theme vivid` | 全彩背景，小字對比較低 |
| `/claudia-theme plain` | 只有配色，沒有背景圖 |
| `/claudia-theme off` | 停用 |
| `/claudia-theme on` | 重新啟用 |

設定存在各台裝置上，不會同步。

## 移除

```
claude plugin uninstall claudia-white-dress
```
