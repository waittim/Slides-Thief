## 検出レポート {#detection-report}

`slide_lens_report.json` は入力フォルダー、PDF のパス、`source_slide_ratio`、`output_page_ratio`、出力サイズを記録します。`batch_summary` には予備検出数と信頼できる結果の数が入ります。推定した各撮影位置には向き、正規化した四隅、該当枚数、二乗平均平方根偏差、一貫性のスコアが含まれます。各ページには入出力パス、検出方法、信頼度、確認状況、元画像の四隅が記録されます。

## 手動確認用データ {#manual-review-data}

`manual_review.html` には確認データが埋め込まれ、同じ階層の `manual_review_images/` から JPEG を読み込みます。`manual_review_data.json` はスクリプト用の別のコピーで、変更してもページには反映されません。`origWidth`、`origHeight`、`sourceQuad` は原画像、`assetWidth`、`assetHeight`、`assetQuad` はプレビューの値です。角をドラッグして `manual_quads.json` を書き出すと、`--manual` で使う原画像のピクセル座標が得られます。

## 四隅を手動で指定する {#manual-corner-input}

`--manual` に渡す JSON オブジェクトのキーは拡張子付きまたは拡張子なしのファイル名です。値は元画像のピクセル座標 `[x, y]` の 4 組です。四隅の順序は左上、右上、右下、左下です。

1000 × 600 の原画像 `001.jpg` の例です。次の内容を `manual_quads.json` に保存します。左上を原点とし、右に行くほど X、下に行くほど Y が大きくなります。別の写真では角を測り直し、このファイルを使って[再処理](/docs/examples/#manual-correction-pass)します。

```json
{
  "001.jpg": [[80, 60], [920, 90], [880, 520], [100, 540]]
}
```

ブラウザーと CLI は完全なファイル名、一意な拡張子なしの名前、旧版の HEIC または HEIF 書き出し時の一意な JPEG 名の順で照合します。`IMG_001.HEIC` と `IMG_001.jpg` が両方ある場合は拡張子まで指定してください。`IMG_001` では区別できず、`IMG_001.jpg` は JPEG を選びます。複数のキーで同じ写真を指定することはできません。

座標は有限値で、4 点は凸四角形を作る必要があります。各辺の外側に幅または高さの 30% まで指定できます。許容幅はピクセル単位で四捨五入し、ちょうど 0.5 は切り上げます。1000 × 600 では X が −300 から 1300、Y が −180 から 780 までで、両端を含みます。

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
