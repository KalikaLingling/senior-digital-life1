## 檔案說明

- `index.html`：網頁結構，連接 CSS 與 JavaScript。
- `assets/style.css`：網頁配色、字級、版面及手機適配樣式。
- `assets/app.js`：頁面互動、所有繁體中文內容、四個情境、五道測驗。
- `課程教案.md`：教學目標、四個情境、標準答案及教師提醒。
- `standalone.html`：與上一版本對應的單檔 HTML 網頁，方便單獨開啟。

## 使用方式

1. 解壓縮整個資料夾，保留原有目錄結構。
2. 雙擊 `index.html` 即可在瀏覽器中開啟網頁（需一併保留 `assets` 資料夾）。
3. 如需單獨傳送一個 HTML 檔案，請使用 `standalone.html`。
4. 修改故事、題目與答案：編輯 `assets/app.js` 裡的 `const CONTENT = {...}`；答案編號從 **0** 開始。
5. 修改顏色、按鈕或字級：編輯 `assets/style.css`，特別是檔案開頭的 `:root` 變數。

## 課堂與部署

- 建議課時：45 分鐘；不須登入。
- GitHub Pages：將本語言資料夾的 `index.html` 及 `assets/` 上傳到網站對應目錄；保留相對路徑。
- 語音朗讀使用瀏覽器的 `speechSynthesis`，不同系統語音支援可能不同。
- 網站的外部參考連結需連網，其餘課堂練習可離線使用。
- 網頁不會自動上傳學員作答結果；重新整理頁面後學習狀態會重置。
