# 依可陪玩工作室 Echo Game Companion Studio

依可陪玩工作室的展示網站，二次元手遊官網風格，看板娘是依小可。網站只負責展示陪陪、價目與下單流程，所有下單、詢問、付款都在 Discord 由機器人處理：<https://discord.gg/BkwYcdhCSN>

## 檔案

- `index.html`：整個網站（樣式與程式都在裡面）
- `assets/`：圖片
  - `logo-echo.webp`：Logo
  - `xk-full.webp`：依小可全身立繪（首頁、招募橫幅）
  - `xk-*.webp`：依小可的各種表情（對話框、小助手、抽卡道具）
  - `og.jpg`：分享到 Discord／社群時的預覽圖
  - `favicon.png`、`icon-180.png`：網頁小圖示
  - `kv-square.webp`、`kv-wide.webp`：原始主視覺（目前網頁沒有直接使用）

## 修改內容

打開 `index.html`，在下方 `<script>` 裡搜尋這些名稱，直接改文字即可：

| 變數 | 內容 |
| --- | --- |
| `SVC` | 服務項目與價格（商店、陪陪檔案的價格都從這裡來） |
| `P` | 陪陪（名字、性別、聲線、會的項目、狀態 on/busy/off、星級 `r` 4 或 5、段位、台詞、可約時段、頭像底色） |
| `GAMES` | 陪陪名冊的遊戲篩選 |
| `STEPS` | 新手任務（下單流程） |
| `RULES` | 陪玩須知 |
| `FAQ` | 常見問題 |
| `ITEMS` | 招募抽到的 R 小道具 |
| `LINES`、`POKE` | 首頁依小可的對話、被戳時的台詞 |
| `MATE`、`MTALK` | 右下角小助手依小可的台詞 |
| `TIPS` | 載入畫面的小提示 |

依小可的表情代號：`shy` 害羞側臉、`shyF` 害羞正面、`wow` 驚訝、`corn` 爆米花、`cry` 哭哭、`bored` 半眼、`pout` Q 版嘟嘴。

陪陪目前用貓咪佔位圖。之後有陪陪的照片時，可以再改成放圖片。

## 音樂與音效

背景音樂和音效都是在網頁裡直接合成的，沒有音檔。之後有正式音樂時，可以換成 mp3 檔。

## 上線

推到 `main` 後，GitHub Pages 會自動更新。
