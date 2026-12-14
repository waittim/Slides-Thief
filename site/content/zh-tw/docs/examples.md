## 準備一小批相片 {#prepare-a-small-test-batch}

[安裝命令列工具](/docs/cli/#install)，在目前的目錄建立 `photos` 資料夾，放入三張 16:9 投影片相片，依序命名為 `001.jpg`、`002.jpg`、`003.jpg`。下列指令可在 macOS、Linux 和 Windows 使用。請將輸出資料夾放在輸入資料夾之外。

## 處理一組 16:9 投影片 {#standard-16-9-deck}

```bash
slides-thief photos --output-dir outputs/event-deck --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

開啟 `outputs/event-deck/event-deck.pdf`，應有三頁，順序與檔名一致。`corrected_images/` 中應有三張 2400 × 1350 的 JPEG。比對 `corrected_contact_sheet.jpg` 與 `detection_contact_sheet.jpg`，確認標題是否被裁掉、外框是否對齊。

## 使用手動檢查的角點重新處理 {#manual-correction-pass}

開啟 `outputs/event-deck/manual_review.html`，確認旁邊有 `manual_review_images/`。調整角點並匯出 JSON，將下載的 `manual_quads.json` 移到 `outputs/event-deck/`。保留原始檔名。執行下方指令後，比較兩份 `event-deck.pdf`，檢查新 `slide_lens_report.json` 中對應頁面的 `method` 是否為 `manual`。詳見[角點格式](/docs/output-schema/#manual-corner-input)。

```bash
slides-thief photos --output-dir outputs/event-deck-refined --manual outputs/event-deck/manual_quads.json --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

## 掃描直式講義 {#scan-a-portrait-handout}

在 `handouts` 裡只放直式 A4 講義的相片。以下指令會產生 A4 比例的 `outputs/handouts/notes.pdf`。若有淺色鉛筆字或彩色註記，換個輸出資料夾，用 `--enhancement original` 比較效果。需要實際 A4 列印尺寸時，請在網頁版選擇 A4 紙張。

```bash
slides-thief handouts --output-dir outputs/handouts --source-ratio A4-portrait --output-ratio A4-portrait --enhancement bw --width 1600 --pdf-name notes.pdf
```
