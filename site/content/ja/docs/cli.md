## 処理内容 {#goal}

フォルダー内の対応画像を補正して JPEG に保存し、1 つの PDF にまとめます。例の入出力先を実際のパスに置き換えてください。

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name flattened_slides.pdf
```

毎回新しい出力先を指定します。完了後に PDF、`corrected_images/` 内の 1 枚以上の画像、有効な `slide_lens_report.json` を確認します。

## 入力形式 {#supported-input-formats}

JPEG / JPG、PNG、TIFF、HEIC / HEIF に対応します。HEIC と HEIF は macOS の `sips` で変換します。変換キャッシュは元ファイルのパスと内容で識別するため、複数のフォルダーで作業ディレクトリを共有できます。ファイル名だけで識別した古いキャッシュは無視します。ブラウザーは WebP に対応し、TIFF は対象外です。[形式の比較表](/docs/faq/)もご覧ください。

## 出力ファイル {#outputs}

- `flattened_slides.pdf` — 結合した PDF。`--pdf-name` で名前を変更可能
- `corrected_images/` — スライドごとの補正済み JPEG
- `detection_overlays/` — 検出した四角形を重ねた元画像
- `corrected_contact_sheet.jpg` — 補正後のページ一覧
- `detection_contact_sheet.jpg` — 検出した四隅の一覧
- `manual_review.html` — 四隅をドラッグして調整するページ
- `manual_review_data.json` — 確認用ページのデータ
- `slide_lens_report.json` — 座標と信頼度を含む[検出レポート](/docs/output-schema/)

## 原稿とページの縦横比 {#ratios}

`--source-ratio` は検出と補正に使う原稿の比率です。`--output-ratio` は PDF のページだけを変更し、検出位置には影響しません。どちらも幅と高さの比または小数で指定できます。

- `--source-ratio` · `16:9`, `4:3`, `16:10`, `1.777`
- `--output-ratio` · `match-slide`, `16:9`, `4:3`, `16:10`, `1.777`
- ISO · `A4` / `A4-landscape`, `A4-portrait`, `A3` / `A3-landscape`, `A3-portrait`, `A5` / `A5-landscape`, `A5-portrait`
- US Letter · `letter-landscape`, `Letter` / `letter-portrait`

画像は原稿の比率を保ち、用紙のプリセットでは余白が白になります。PDF の幅は `--width` の値をポイント単位で使い、高さは比率から計算するか `--height` で指定します。例えば `--output-ratio A4-landscape --width 2200` なら幅 2200 ポイントで横向き A4 の比率になります。

ブラウザーの原稿は 16:9、4:3、16:10、A4、レター、任意の比率です。出力には原稿と同じ比率、ピクセル指定、縦または横向きの A4・A3・レターの実寸が選べます。A5 の比率は CLI 専用です。

## オプション一覧 {#options}

| 引数 | 既定値 | 説明 |
| --- | --- | --- |
| `input` | — | 元画像のフォルダー |
| `--output-dir` | `outputs/slide_lens_example` | 出力先 |
| `--work-dir` | `work/slide_lens_runtime` | 中間ファイル用の作業ディレクトリ |
| `--source-ratio` | `16:9` | 検出と補正に使う原稿の縦横比 |
| `--output-ratio` | `match-slide` | PDF ページの縦横比 |
| `--ratio` | — | 両方の比率を一括指定する旧オプション。非推奨 |
| `--width` | `2200` | 出力画像の幅（ピクセル） |
| `--height` | — | 任意の出力高（ピクセル） |
| `--pdf-name` | `flattened_slides.pdf` | PDF ファイル名 |
| `--manual` | — | ファイル名に元画像の 4 点を対応付けた JSON |
| `--image-cache-pixels` | `32000000` | 処理間で保持する展開済み RGB 画素数の上限。`0` で画像全体のキャッシュを無効化 |
| `--jpeg-quality` | `92` | 補正済み JPEG の品質 |
| `--enhancement` | `original` | 画質調整を `original`、`clean`、`high-contrast`、`bw` から選択 |
| `--grayscale` | — | `--enhancement bw` の旧指定。非推奨 |
| `--clean-converted` | off | 今回変換した JPEG だけを削除 |

## 手動で修正して再実行する {#manual-correction-pass}

`manual_review.html` で四隅を調整し、`manual_quads.json` を書き出して `--manual` で指定します。同名の画像には拡張子を付けます。座標は[許容範囲](/docs/output-schema/#manual-corner-input)内の有限値で、凸四角形になるよう指定します。 左上、右上、右下、左下の順です。

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY_REFINED \
  --manual OUTPUT_DIRECTORY/manual_quads.json \
  --source-ratio 16:9 \
  --width 2400
```

すべての引数は `slides-thief --help` で確認できます。
