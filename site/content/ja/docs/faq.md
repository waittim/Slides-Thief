## 写真はアップロードされますか？ {#are-photos-uploaded}

いいえ。元画像はブラウザー内で処理されます。利用状況の計測は地域と選択内容によって異なります。対象となるイベントと停止方法は[プライバシーに関する説明（英語）](/privacy.html)をご覧ください。

## どの画像形式に対応していますか？ {#which-formats-are-supported}

| 形式 | ブラウザー | CLI |
| --- | --- | --- |
| JPEG / JPG | 対応 | 対応 |
| PNG | 対応 | 対応 |
| WebP | 対応 | 非対応 |
| TIFF | 非対応 | 対応 |
| HEIC / HEIF | 対応 | 対応 |

HEIC と HEIF はブラウザー内で変換します。[CLI](/docs/cli/) では macOS の `sips` を使用します。

## PDF のサイズは選べますか？ {#which-output-ratios-are-available}

ブラウザーでは 16:10 や独自の比率を含む原稿の縦横比、縦または横向きの A4・A3・レターの実寸、指定したピクセル数から選べます。自動の余白色はスライドから取得し、取得できない場合は白になります。CLI では A5 の比率と任意の数値も使えます。用紙名で指定するのは縦横比だけです。

## 検出結果を直せますか？ {#can-i-fix-an-incorrect-detection}

ブラウザーで四隅をドラッグします。CLI では `manual_review.html` を開いて修正し、JSON を書き出して `--manual` で[再実行します](/docs/examples/)。

## 四隅はどの順番で指定しますか？ {#what-is-the-corner-order}

左上、右上、右下、左下の順です。

## どの言語で使えますか？ {#which-languages-does-the-web-app-support}

簡体字中国語、繁体字中国語、英語、スペイン語、フランス語、ドイツ語、日本語、韓国語、ブラジルポルトガル語です。

## `--enhancement` で補正後の画質はどう変わりますか？ {#what-does-enhancement-do}

- `original` — 追加の加工をせずに補正結果を保持
- `clean` — 輪郭とコントラストを軽く調整
- `high-contrast` — 暗い写真のコントラストを強調
- `bw` — 部分ごとの明るさを整え、影を抑えながら濃い文字を残す白黒スキャン。旧指定の `--grayscale` は非推奨です。ブラウザーの設定でも同じ 4 種類から選べます。
