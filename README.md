# 依可陪玩工作室 Echo Game Companion Studio

依可陪玩工作室的展示網站，二次元手遊官網風格，看板娘是依小可。網站只負責展示陪陪、價目與下單流程，所有下單、詢問、付款都在 Discord 由機器人處理：<https://discord.gg/BkwYcdhCSN>

## 檔案

- `js/site.js`：**主題設定**（要換風格改這裡）
- `js/data.js`：**網站內容**（陪陪、價格、須知、台詞都在這裡，所有主題共用）
- `js/core.js`：共用功能（存檔、抽卡規則、頭像、下單文字、合成音效）
- `index.html`：主題「MAIN」，明亮的粉紅二遊風
- `fantasy.html`：主題「幻境」，原神、鳴潮風
- `assets/`：圖片
  - `logo-echo.webp`：Logo；`logo-echo-gold.webp`：幻境用的金色 Logo
  - `xk-full.webp`：依小可全身立繪（首頁、招募橫幅）
  - `xk-*.webp`：依小可的各種表情（對話框、小助手、抽卡道具）
  - `og.jpg`：分享到 Discord／社群時的預覽圖
  - `favicon.png`、`icon-180.png`：網頁小圖示
  - `kv-square.webp`、`kv-wide.webp`：原始主視覺（目前網頁沒有直接使用）

## 切換主題（網站風格）

每個主題都是一整套不同的版面、動畫、特效和音樂，但內容和功能共用：改 `js/data.js` 一次，所有主題都會更新。

打開 `js/site.js`，最上面的 `window.SITE` 就是主題設定：

```js
window.SITE={
  theme:'main',
  palette:'',
  schedule:[
    // {from:'12-20', to:'12-26', palette:'xmas'},
    // {from:'01-25', to:'02-05', theme:'fantasy'},
  ]
};
```

- `theme`：平常使用的整套主題
  - `'main'`：明亮奇幻，粉紅二遊風（`index.html`）
  - `'fantasy'`：幻境，原神、鳴潮風（`fantasy.html`）
- `palette`：只換 MAIN 的配色、版面不變，給節日用（例如聖誕配色）。之後確定 MAIN 是哪一套再做。
- `schedule`：指定日期自動切換（月-日，頭尾都算），過了自動換回上面的設定。把那一行前面的 `//` 拿掉就會生效。
- 預覽：在網址後面加 `#theme-fantasy` 或 `#theme-main`，只會改變你自己這一頁，不影響其他人。

訪客不管從哪個網址進來，都會自動被帶到目前設定的主題。

## 修改內容

打開 `js/data.js`，直接改文字即可：

| 變數 | 內容 |
| --- | --- |
| `SVC` | 服務項目與價格（商店、陪陪檔案的價格都從這裡來） |
| `P` | 陪陪（名字、性別、聲線、會的項目、狀態 on/busy/off、星級 `r` 4 或 5、段位、台詞、可約時段、頭像底色） |
| `GAMES` | 陪陪名冊的遊戲篩選 |
| `STEPS` | 新手任務（下單流程） |
| `RULES` | 陪玩須知 |
| `FAQ` | 常見問題 |
| `ITEMS` | 招募抽到的三星小道具 |
| `LINES`、`POKE` | 首頁依小可的對話、被戳時的台詞 |
| `MATE`、`MTALK` | 小助手依小可的台詞 |
| `TIPS` | 載入畫面的小提示 |

依小可的表情代號：`shy` 害羞側臉、`shyF` 害羞正面、`wow` 驚訝、`corn` 爆米花、`cry` 哭哭、`bored` 半眼、`pout` Q 版嘟嘴。

陪陪目前用貓咪佔位圖。之後有陪陪的照片時，可以再改成放圖片。

## 音樂與音效

背景音樂和音效都是在網頁裡直接合成的，沒有音檔。每個主題有自己的曲子：MAIN 是輕快的 96 拍，幻境是 72 拍的豎琴、弦樂和鐘聲。之後有正式音樂時，可以換成 mp3 檔。

## 上線

推到 `main` 後，GitHub Pages 會自動更新。
