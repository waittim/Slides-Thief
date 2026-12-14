## 偵測報告 {#detection-report}

`slide_lens_report.json` 記錄輸入資料夾、PDF 路徑、原稿比例 `source_slide_ratio`、頁面比例 `output_page_ratio` 與輸出尺寸。`batch_summary` 包含初步偵測數、可靠結果數和推估的拍攝位置。各位置記錄方向、正規化的四角座標、樣本數、均方根偏差與一致性分數。每頁包含來源與輸出路徑、偵測方法、可信度、檢查狀態與原圖四角座標。

## 手動檢查資料 {#manual-review-data}

`manual_review.html` 內嵌檢查資料，並從同一層的 `manual_review_images/` 讀取 JPEG。`manual_review_data.json` 是供指令碼使用的獨立副本，修改它不會改變檢查頁。`origWidth`、`origHeight`、`sourceQuad` 對應原圖，`assetWidth`、`assetHeight`、`assetQuad` 對應預覽圖。拖曳角點後匯出 `manual_quads.json`，即可取得供 `--manual` 使用的原圖像素座標。

## 手動指定角點 {#manual-corner-input}

`--manual` 接受以完整檔名或不含副檔名的主檔名為鍵的 JSON 物件。每個值為四對 `[x, y]` 像素座標。從左上角開始，依序為左上、右上、右下、左下。

以一張 1000 × 600 的 `001.jpg` 為例，將下列內容存為 `manual_quads.json`。原點在左上角，X 往右增加、Y 往下增加。換用其他相片時請重新測量角點，再用這個檔案[重新處理](/docs/examples/#manual-correction-pass)。

```json
{
  "001.jpg": [[80, 60], [920, 90], [880, 520], [100, 540]]
}
```

網頁版與 CLI 先比對完整檔名，再比對唯一主檔名，最後比對舊版 HEIC 或 HEIF 匯出的唯一 JPEG 檔名。若同時有 `IMG_001.HEIC` 和 `IMG_001.jpg`，請分別寫全名。`IMG_001` 無法區分兩者，而 `IMG_001.jpg` 只會比對到 JPEG。兩個鍵不可指向同一張相片。

座標須為有限數值，四角構成凸四邊形。各邊允許向外延伸對應寬度或高度的 30%，以像素為單位四捨五入，恰好半個像素時進位。1000 × 600 的相片允許 X 從 −300 到 1300，Y 從 −180 到 780，包含端點。

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
