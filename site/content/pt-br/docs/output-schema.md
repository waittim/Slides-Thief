## Relatório de detecção {#detection-report}

`slide_lens_report.json` registra a pasta de entrada, o caminho do PDF, `source_slide_ratio`, `output_page_ratio` e as dimensões de saída. `batch_summary` conta resultados preliminares e confiáveis. Cada posição estimada da câmera inclui orientação, quadrilátero normalizado, número de fotos, desvio quadrático médio e pontuação de consistência. Cada slide registra caminhos de origem e destino, método, confiança, estado da revisão e quatro pontos no original.

## Dados de revisão manual {#manual-review-data}

`manual_review.html` inclui os registros de revisão e carrega os JPEGs da subpasta `manual_review_images/`. `manual_review_data.json` é uma cópia independente para scripts. Editá-la não altera a página. `origWidth`, `origHeight` e `sourceQuad` descrevem o original. `assetWidth`, `assetHeight` e `assetQuad` descrevem a prévia. Arraste os cantos e exporte `manual_quads.json` para obter as coordenadas em pixels do original usadas por `--manual`.

## Entrada manual dos cantos {#manual-corner-input}

`--manual` aceita um objeto JSON com nomes de arquivo com ou sem extensão como chaves. Cada valor contém quatro pares `[x, y]` em pixels da foto original. Comece pelo canto superior esquerdo e siga em sentido horário pelo superior direito, pelo inferior direito e pelo inferior esquerdo.

Para uma foto `001.jpg` de 1000 × 600, salve estes dados como `manual_quads.json`. A partir do canto superior esquerdo, X aumenta para a direita e Y para baixo. Meça os cantos das suas fotos e [repita o processamento](/docs/examples/#manual-correction-pass) com esse arquivo.

```json
{
  "001.jpg": [[80, 60], [920, 90], [880, 520], [100, 540]]
}
```

O navegador e a CLI procuram o nome completo, depois um nome único sem extensão e por fim um nome JPEG único de exportações antigas de HEIC ou HEIF. Se houver `IMG_001.HEIC` e `IMG_001.jpg`, escreva os dois nomes completos. `IMG_001` é ambíguo e `IMG_001.jpg` seleciona o JPEG. Duas chaves não podem indicar a mesma foto.

Os valores devem ser finitos e formar um quadrilátero convexo. Cada borda admite uma margem externa de 30% da largura ou altura correspondente, arredondada ao pixel mais próximo, com os valores de meio pixel arredondados para cima. Para 1000 × 600, X vai de −300 a 1300 e Y de −180 a 780, incluindo os limites.

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
