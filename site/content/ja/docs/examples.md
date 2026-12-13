## 16:9 のスライドを一括処理する {#standard-16-9-deck}

写真のフォルダーにパスを変更してください。`event-deck.pdf` と確認用の一覧画像が作られます。

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name event-deck.pdf
```

## 確認した座標でやり直す {#manual-correction-pass}

`outputs/event-deck/manual_review.html` で四隅を調整し、同じフォルダーに `manual_quads.json` を保存します。結果を比較できるよう出力先を変えます。詳しくは [CLI のオプション](/docs/cli/)をご覧ください。

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck-refined \
  --manual outputs/event-deck/manual_quads.json \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400
```
