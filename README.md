# 三角洲行动账号检测 / Delta Force Account Inspector

Windows 桌面软件 — 通过 Steam OpenID 网页授权登录，一站式查询 Steam 账号数据与三角洲行动游戏角色信息。

A Windows desktop app for inspecting Steam account data and Delta Force game character info via Steam OpenID sign-in.

## 功能 Features

- **Steam OpenID 登录** — 跳转 Steam 官方页面授权，不接触账号密码
- **Steam 档案** — 昵称、头像、SteamID、等级、注册时间
- **封禁检测** — VAC 封禁、游戏封禁、社区封禁、交易封禁，红绿指示灯
- **库存资产** — 公开库存道具列表与数量
- **三角洲行动** — 角色 UID、哈弗币余额、仓库资产、官方封禁状态（可配置 API）

## 截图 Preview

深色军事风主题，赛博朋克数据面板。Dark military-themed cyberpunk dashboard.

## 技术栈 Tech Stack

| 层 Layer | 技术 Tech |
|---|---|
| 桌面壳 Shell | Electron 29 |
| 前端 UI | React 18 + TypeScript + Vite |
| 样式 CSS | TailwindCSS 3 |
| 打包 Package | electron-builder (NSIS) |
| 认证 Auth | Steam OpenID 2.0 |

## 快速开始 Quick Start

```bash
npm install
npm run build        # 构建 Windows exe
# 输出在 release/ 目录
```

## 配置 Config

务必替换 `electron/main.ts` 中的 Steam API Key：
```
https://steamcommunity.com/dev/apikey
```

三角洲行动 API 通过环境变量配置：
```powershell
$env:DF_API_URL="https://api.deltaforce.game"
$env:DF_API_KEY="your-key"
```

## 项目结构 Structure

```
├── electron/           # Electron 主进程
│   ├── main.ts         # 入口 + IPC
│   ├── preload.ts      # 安全桥接
│   └── steam-auth.ts   # Steam OpenID
├── src/                # React 前端
│   ├── components/     # UI 组件
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   ├── SteamProfileCard.tsx
│   │   ├── BanStatus.tsx
│   │   ├── InventoryAssets.tsx
│   │   └── DeltaForcePanel.tsx
│   └── services/       # API 层
└── electron-builder.yml # 打包配置
```

## License

MIT
