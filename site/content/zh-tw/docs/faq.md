## 會上傳照片嗎？ {#are-photos-uploaded}

不會。網頁版只在瀏覽器內處理照片。使用情況統計會依所在地與您的選擇而異。[隱私權說明（英文）](/privacy.html)列出統計事件與關閉方式。

## 支援哪些影像格式？ {#which-formats-are-supported}

| 格式 | 網頁版 | CLI |
| --- | --- | --- |
| JPEG / JPG | 支援 | 支援 |
| PNG | 支援 | 支援 |
| WebP | 支援 | 不支援 |
| TIFF | 不支援 | 支援 |
| HEIC / HEIF | 支援 | 支援 |

網頁版透過瀏覽器轉換 HEIC 與 HEIF，[命令列工具](/docs/cli/)則使用 macOS 的 `sips`。

## 能選擇哪些輸出比例？ {#which-output-ratios-are-available}

網頁版可沿用原稿比例（含 16:10 與自訂比例）、設定實際 A4、A3、Letter 紙張的橫式或直式尺寸，或指定像素大小。自動填色會從投影片取色，取不到時使用白色。CLI 另有 A5 比例，也能輸入自訂數值，紙張名稱僅指定比例。

## 自動偵測不準時如何修正？ {#can-i-fix-an-incorrect-detection}

在網頁版拖曳四個角點。若使用 CLI，請開啟 `manual_review.html` 修改角點，匯出 JSON 後用 `--manual` [重新執行](/docs/examples/)。

## 四個角點依什麼順序排列？ {#what-is-the-corner-order}

從左上角開始，依序為左上、右上、右下、左下。

## 網頁版支援哪些語言？ {#which-languages-does-the-web-app-support}

簡體中文、繁體中文、英文、西班牙文、法文、德文、日文、韓文和巴西葡萄牙文。

## `--enhancement` 有什麼作用？ {#what-does-enhancement-do}

- `original` — 保留透視校正後的影像，不額外處理
- `clean` — 略微銳化並調整對比
- `high-contrast` — 提高低光源照片的對比
- `bw` — 黑白掃描，平衡局部亮度，淡化陰影並保留深色筆畫。舊參數 `--grayscale` 已棄用。網頁版設定中也能選擇這四種模式。
