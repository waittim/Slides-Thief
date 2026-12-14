## Preparar um pequeno lote {#prepare-a-small-test-batch}

[Instale a CLI](/docs/cli/#install). No diretório atual, crie uma pasta `photos` com três fotos de slides 16:9 chamadas `001.jpg`, `002.jpg` e `003.jpg`. Os comandos funcionam no macOS, Linux e Windows. Salve as saídas fora da pasta de entrada.

## Lote de slides em 16:9 {#standard-16-9-deck}

```bash
slides-thief photos --output-dir outputs/event-deck --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

Abra `outputs/event-deck/event-deck.pdf`. Confira se há três páginas em ordem de nome de arquivo e três imagens JPEG de 2400 × 1350 pixels em `corrected_images/`. Compare `corrected_contact_sheet.jpg` e `detection_contact_sheet.jpg` para encontrar títulos cortados ou bordas desalinhadas.

## Repetir com os cantos revisados {#manual-correction-pass}

Abra `outputs/event-deck/manual_review.html` e verifique se a pasta `manual_review_images/` está no mesmo diretório do arquivo HTML. Ajuste os cantos, exporte o JSON e mova o arquivo baixado `manual_quads.json` para `outputs/event-deck/`. Mantenha os nomes originais. Após o comando, compare as duas versões de `event-deck.pdf` e confira se `method` é `manual` nas páginas corrigidas em `slide_lens_report.json`. Veja o [formato dos cantos](/docs/output-schema/#manual-corner-input).

```bash
slides-thief photos --output-dir outputs/event-deck-refined --manual outputs/event-deck/manual_quads.json --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

## Digitalizar uma folha na vertical {#scan-a-portrait-handout}

Coloque em `handouts` apenas fotos de folhas A4 em retrato. O resultado é `outputs/handouts/notes.pdf` nas proporções do A4. Para traços fracos a lápis ou cores, teste `--enhancement original` em outra pasta de saída. Para usar as dimensões físicas de impressão, selecione papel A4 no editor web.

```bash
slides-thief handouts --output-dir outputs/handouts --source-ratio A4-portrait --output-ratio A4-portrait --enhancement bw --width 1600 --pdf-name notes.pdf
```
