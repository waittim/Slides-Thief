## Lote de slides em 16:9 {#standard-16-9-deck}

Troque o caminho de entrada pelo da pasta de fotos. Você terá o arquivo `event-deck.pdf` e as folhas de miniaturas para revisão.

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name event-deck.pdf
```

## Repetir com os cantos revisados {#manual-correction-pass}

Abra `outputs/event-deck/manual_review.html`, ajuste os pontos e salve `manual_quads.json` na mesma pasta. Use outra pasta de saída para comparar os resultados. Veja as [opções da CLI](/docs/cli/).

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck-refined \
  --manual outputs/event-deck/manual_quads.json \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400
```
