## 安裝 {#install}

先安裝 Git 和 Python 3.9 以上版本，再依作業系統選擇下方一組指令。若已有專案副本，請在專案根目錄開啟終端機，略過前兩行。

**macOS / Linux**

```bash
git clone https://github.com/waittim/Slides-Thief.git
cd Slides-Thief
python3 -m venv .venv
. .venv/bin/activate
python -m pip install .
slides-thief --help
```

**Windows PowerShell**

```powershell
git clone https://github.com/waittim/Slides-Thief.git
cd Slides-Thief
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install .
slides-thief --help
```

接著在同一個終端機執行[批次處理範例](/docs/examples/)。若新開的終端機找不到指令，請重新啟用虛擬環境，或直接執行 `.venv/bin/slides-thief` 或 `.\.venv\Scripts\slides-thief.exe`。

## 處理目標 {#goal}

將資料夾中支援的照片校正為 JPEG 並合併成一份 PDF。請將以下輸入與輸出路徑換成實際資料夾。

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name flattened_slides.pdf
```

每次使用新的輸出資料夾。完成後應有 PDF、`corrected_images/` 下至少一張圖片，以及有效的 `slide_lens_report.json`。

程式只讀取輸入資料夾內的檔案，不會進入子資料夾。檔名依文字順序排列，因此 `1.jpg`、`10.jpg`、`2.jpg` 會依序出現。建議補零，改成 `001.jpg`、`002.jpg`、`010.jpg`。原稿比例不同的相片請分批處理。

## 支援的輸入格式 {#supported-input-formats}

JPEG / JPG、PNG、TIFF 和 HEIC / HEIF。HEIC 與 HEIF 需透過 macOS 的 `sips` 轉換。快取依來源路徑與檔案內容區分，允許不同資料夾共用工作目錄，並忽略僅依檔名儲存的舊快取。網頁版另支援 WebP，不接受 TIFF。請參閱[格式對照表](/docs/faq/)。

## 輸出檔案 {#outputs}

- `flattened_slides.pdf` — 合併的 PDF，可用 `--pdf-name` 重新命名
- `corrected_images/` — 每頁一張校正後的 JPEG
- `detection_overlays/` — 在原圖標出偵測到的四邊形
- `corrected_contact_sheet.jpg` — 校正後的縮圖總覽
- `detection_contact_sheet.jpg` — 偵測角點的縮圖總覽
- `manual_review.html` — 可拖曳角點的複查頁面
- `manual_review_images/` — 供檢查的 JPEG 預覽圖。移動檢查頁時，請將此資料夾與 `manual_review.html` 放在同一層。
- `manual_review_data.json` — 供指令碼讀取的檢查資料副本。修改此檔不會更新 HTML 頁面。
- `slide_lens_report.json` — 含角點與可信度的[偵測報告](/docs/output-schema/)

## 原稿與輸出比例 {#ratios}

`--source-ratio` 決定偵測與校正所用的原稿比例。`--output-ratio` 僅影響 PDF 頁面，變更紙張不會改變角點。兩者皆可輸入長寬比或小數。

- `--source-ratio` · `16:9`, `4:3`, `16:10`, `1.777`
- `--output-ratio` · `match-slide`, `16:9`, `4:3`, `16:10`, `1.777`
- ISO · `A4` / `A4-landscape`, `A4-portrait`, `A3` / `A3-landscape`, `A3-portrait`, `A5` / `A5-landscape`, `A5-portrait`
- US Letter · `letter-landscape`, `Letter` / `letter-portrait`

影像依原稿比例置入頁面，紙張預設使用白色邊界。PDF 寬度以點為單位，數值取自 `--width`，高度依比例換算或由 `--height` 指定。例如 `--output-ratio A4-landscape --width 2200` 會產生寬 2200 點、符合橫式 A4 比例的頁面。

網頁版原稿可選 16:9、4:3、16:10、A4、Letter 或自訂。輸出可沿用原稿、指定像素尺寸，或選擇實際 A4、A3、Letter 紙張與方向。A5 僅供 CLI 設定比例。

## 命令列參數 {#options}

| 參數 | 預設值 | 說明 |
| --- | --- | --- |
| `input` | — | 原圖資料夾 |
| `--output-dir` | `outputs/slide_lens_example` | 輸出資料夾 |
| `--work-dir` | `work/slide_lens_runtime` | 暫存工作目錄 |
| `--source-ratio` | `16:9` | 用於偵測與校正的原稿比例 |
| `--output-ratio` | `match-slide` | PDF 頁面比例 |
| `--ratio` | — | 同時設定兩種比例的舊參數，已棄用 |
| `--width` | `2200` | 輸出寬度（像素） |
| `--height` | — | 選填的輸出高度（像素） |
| `--pdf-name` | `flattened_slides.pdf` | PDF 檔名 |
| `--manual` | — | 將檔名對應至原圖四個角點的 JSON |
| `--image-cache-pixels` | `32000000` | 多次處理間保留的已解碼 RGB 像素上限，`0` 停用整張影像快取 |
| `--jpeg-quality` | `92` | 校正後的 JPEG 品質 |
| `--enhancement` | `original` | 選擇 `original`、`clean`、`high-contrast` 或 `bw` |
| `--grayscale` | — | 已棄用，等同 `--enhancement bw` |
| `--clean-converted` | off | 只刪除這一批轉換出的 JPEG |

## 手動校正後重新執行 {#manual-correction-pass}

開啟 `manual_review.html` 調整四角，匯出 `manual_quads.json` 後用 `--manual` 載入。檔名重複時請保留副檔名。座標須為有限數值並構成凸四邊形，範圍請見[角點檔案格式](/docs/output-schema/#manual-corner-input)。 從左上角開始，依序為左上、右上、右下、左下。

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY_REFINED \
  --manual OUTPUT_DIRECTORY/manual_quads.json \
  --source-ratio 16:9 \
  --width 2400
```

執行 `slides-thief --help` 查看完整說明。
