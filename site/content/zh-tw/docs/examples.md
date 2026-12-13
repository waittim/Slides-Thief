## 處理一組 16:9 投影片 {#standard-16-9-deck}

將來源路徑換成照片所在的資料夾。執行後會產生 `event-deck.pdf` 和供複查的縮圖。

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name event-deck.pdf
```

## 使用手動複查的角點重新處理 {#manual-correction-pass}

在 `outputs/event-deck/manual_review.html` 調整角點，將匯出的 `manual_quads.json` 放在同一個資料夾。另選輸出路徑以便比較結果。詳見[命令列參數](/docs/cli/)。

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck-refined \
  --manual outputs/event-deck/manual_quads.json \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400
```
