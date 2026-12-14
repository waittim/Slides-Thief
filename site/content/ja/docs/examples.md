## 少数の写真で試す {#prepare-a-small-test-batch}

[CLI をインストール](/docs/cli/#install)し、現在のディレクトリに `photos` フォルダーを作ります。16:9 のスライド写真 3 枚を `001.jpg`、`002.jpg`、`003.jpg` として保存します。以下は macOS、Linux、Windows 共通のコマンドです。出力先は入力フォルダーの外にします。

## 16:9 のスライドを一括処理する {#standard-16-9-deck}

```bash
slides-thief photos --output-dir outputs/event-deck --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

`outputs/event-deck/event-deck.pdf` を開き、ファイル名順で 3 ページあることを確認します。`corrected_images/` には 2400 × 1350 の JPEG が 3 枚入ります。`corrected_contact_sheet.jpg` と `detection_contact_sheet.jpg` を見比べ、タイトルの欠けや輪郭のずれを探します。

## 調整した座標で再処理する {#manual-correction-pass}

`manual_review_images/` と同じ階層にある `outputs/event-deck/manual_review.html` を開きます。角を調整して JSON を書き出し、ダウンロードした `manual_quads.json` を `outputs/event-deck/` に移します。元のファイル名は変えません。次のコマンドの実行後、2 つの `event-deck.pdf` を比較し、`slide_lens_report.json` で修正したページの `method` が `manual` になっているか確認します。[座標の形式](/docs/output-schema/#manual-corner-input)も参照してください。

```bash
slides-thief photos --output-dir outputs/event-deck-refined --manual outputs/event-deck/manual_quads.json --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

## 縦向きの配布資料をスキャンする {#scan-a-portrait-handout}

`handouts` には縦向きの A4 用紙の写真だけを入れます。出力は A4 比率の `outputs/handouts/notes.pdf` です。薄い鉛筆の線や色があるときは出力先を変え、`--enhancement original` と比較します。実寸で印刷するにはウェブ版で用紙に A4 を選びます。

```bash
slides-thief handouts --output-dir outputs/handouts --source-ratio A4-portrait --output-ratio A4-portrait --enhancement bw --width 1600 --pdf-name notes.pdf
```
