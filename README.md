# 依可陪玩工作室 Echo Game Companion Studio

依可陪玩工作室的展示網站。網站只負責展示陪玩師、價目與下單流程，所有下單、詢問、付款都在 Discord 由機器人處理：<https://discord.gg/BkwYcdhCSN>

## 檔案

- `index.html`：整個網站（樣式與程式都在裡面）
- `logo.webp`、`logo2.webp`：Logo 圖片

## 修改內容

打開 `index.html`，在最下方 `<script>` 裡可以找到這些資料，直接改文字即可：

| 變數 | 內容 |
| --- | --- |
| `SVC` | 服務項目與價格（價目表、卡片價格都從這裡來） |
| `P` | 陪玩師（名字、性別、聲線、會的項目、狀態 on/busy/off、段位、簡介、可約時段） |
| `GAMES` | 遊戲篩選與跑馬燈 |
| `STEPS` | 下單流程 |
| `RULES` | 陪玩須知 |
| `FAQ` | 常見問題 |

價目表為正式價格；目前陪玩師、在線狀態、須知為示範內容，上線前請換成真實資料。

## 上線（GitHub Pages）

Settings → Pages → Build and deployment → Source 選 **Deploy from a branch**，Branch 選 **main** / **(root)** → Save。
約一分鐘後網站會在 <https://butter0927.github.io/echo-studio-website/>。
