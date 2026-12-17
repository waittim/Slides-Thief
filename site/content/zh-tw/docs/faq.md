## 要付費或登入嗎？匯出會加浮水印嗎？ {#is-there-a-fee-sign-in-or-watermark}

網頁版免費，不用註冊或登入。匯出的 PDF 與 JPEG 都不會加浮水印。

## 會上傳相片嗎？ {#are-photos-uploaded}

不會。網頁版只在瀏覽器內處理相片。使用統計方式會依您所在的地區和您的選擇而定。[隱私權說明](/zh-tw/privacy.html)列出統計事件與關閉方式。

## 支援哪些影像格式？ {#which-formats-are-supported}

| 格式 | 網頁版 | CLI |
| --- | --- | --- |
| JPEG / JPG | 支援 | 支援 |
| PNG | 支援 | 支援 |
| WebP | 支援 | 不支援 |
| TIFF | 不支援 | 支援 |
| HEIC / HEIF | 支援 | 支援 |

網頁版透過瀏覽器轉換 HEIC 與 HEIF，[命令列工具](/docs/cli/)則使用 macOS 的 `sips`。

## 為什麼文字被拉長了？ {#why-does-the-text-look-stretched}

如果圓形變成橢圓，先檢查投影內容的長寬比。保持角點不動，比較 16:9、4:3 或 16:10。更換 PDF 紙張只會影響排版。

## 橫拍與直拍的相片能混用嗎？ {#can-i-mix-portrait-and-landscape-photos}

只要原稿比例相同，手機橫拍、直拍都可以。整批相片共用一個原稿比例。寬螢幕投影片和直式講義請分批匯出。需要單一檔案時，再用本機 PDF 工具合併。

## 自動偵測不準時如何修正？ {#can-i-fix-an-incorrect-detection}

在網頁版拖曳四個角點。若使用 CLI，請開啟 `manual_review.html` 修改角點，匯出 JSON 後用 `--manual` [重新執行](/docs/examples/)。

在網頁版中，若有一角沒拍到，請先對齊另外三個角，再按缺角座標旁的 ✨ 按鈕，沿著相鄰兩邊檢查估算結果。請參考[四角校正範例](/perspective-correction/)。

## 手機處理時很慢怎麼辦？ {#why-does-my-phone-slow-down}

相片解碼後比壓縮檔案占用更多記憶體。先關閉不用的分頁，一次試幾張。長篇簡報可換到記憶體較大的裝置。降低輸出寬度能減輕匯出負擔。詳見 [HEIC 匯入教學](/heic-to-pdf/)。

## 可以搜尋或複製 PDF 內的文字嗎？ {#can-i-search-or-copy-text-in-the-pdf}

每頁都是圖片。若要選取文字，請另外執行 OCR 文字辨識，再核對公式與小字。

## 關閉分頁後能繼續編輯嗎？ {#can-i-resume-after-closing-the-tab}

重新載入後不會還原相片與編輯進度。請先下載 PDF。若要繼續編輯，請另外匯出角點 JSON 並保留原圖及檔名。下次先匯入相片，再匯入 JSON。頁序與原稿比例需另行記錄。

## 能選擇哪些輸出比例？ {#which-output-ratios-are-available}

網頁版可沿用原稿比例（含 16:10 與自訂比例）、設定實際 A4、A3、Letter 紙張的橫式或直式尺寸，或指定像素大小。自動填色會從投影片取色，取不到時使用白色。CLI 另有 A5 比例，也能輸入自訂數值，紙張名稱僅指定比例。

## 四個角點依什麼順序排列？ {#what-is-the-corner-order}

從左上角開始，依序為左上、右上、右下、左下。

## 網頁版支援哪些語言？ {#which-languages-does-the-web-app-support}

簡體中文、繁體中文、英文、西班牙文、法文、德文、日文、韓文和巴西葡萄牙文。

## `--enhancement` 有什麼作用？ {#what-does-enhancement-do}

- `original` — 保留透視校正後的影像，不額外處理
- `clean` — 略微銳化並調整對比
- `high-contrast` — 提高低光源相片的對比
- `bw` — 黑白掃描，平衡局部亮度，淡化陰影並保留深色筆畫。舊參數 `--grayscale` 已棄用。網頁版設定中也能選擇這四種模式。
