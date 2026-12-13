## 検出レポート {#detection-report}

`slide_lens_report.json` は入力フォルダー、PDF のパス、`source_slide_ratio`、`output_page_ratio`、出力サイズを記録します。`batch_summary` には予備検出数と信頼できる結果の数が入ります。推定した各撮影位置には向き、正規化した四隅、該当枚数、二乗平均平方根偏差、一貫性のスコアが含まれます。各ページには入出力パス、検出方法、信頼度、確認状況、元画像の四隅が記録されます。

## 手動確認用データ {#manual-review-data}

`manual_review_data.json` は `manual_review.html` で使用します。`origWidth`、`origHeight`、`sourceQuad` は元画像、`assetWidth`、`assetHeight`、`assetQuad` は確認用 JPEG の値です。ページ上で `assetQuad` を編集し、`manual_quads.json` に書き出すときに元画像の座標に戻します。次回は `--manual` で読み込みます。

## 四隅を手動で指定する {#manual-corner-input}

`--manual` に渡す JSON オブジェクトのキーは拡張子付きまたは拡張子なしのファイル名です。値は元画像のピクセル座標 `[x, y]` の 4 組です。 左上、右上、右下、左下の順です。

ブラウザーと CLI は完全なファイル名、一意な拡張子なしの名前、旧版の HEIC または HEIF 書き出し時の一意な JPEG 名の順で照合します。`IMG_001.HEIC` と `IMG_001.jpg` が両方ある場合は拡張子まで指定してください。`IMG_001` では区別できず、`IMG_001.jpg` は JPEG を選びます。複数のキーで同じ写真を指定することはできません。

座標は有限値で、4 点は凸四角形を作る必要があります。各辺の外側に幅または高さの 30% まで指定できます。許容幅はピクセル単位で四捨五入し、ちょうど 0.5 は切り上げます。1000 × 600 では X が −300 から 1300、Y が −180 から 780 までで、両端を含みます。

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
