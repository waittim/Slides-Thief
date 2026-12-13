## Relatório de detecção {#detection-report}

`slide_lens_report.json` registra a pasta de entrada, o caminho do PDF, `source_slide_ratio`, `output_page_ratio` e as dimensões de saída. `batch_summary` conta resultados preliminares e confiáveis. Cada posição estimada da câmera inclui orientação, quadrilátero normalizado, número de fotos, desvio quadrático médio e pontuação de consistência. Cada slide registra caminhos de origem e destino, método, confiança, estado da revisão e quatro pontos no original.

## Dados de revisão manual {#manual-review-data}

`manual_review_data.json` fornece os dados de `manual_review.html`. `origWidth`, `origHeight` e `sourceQuad` correspondem ao original. `assetWidth`, `assetHeight` e `assetQuad` correspondem ao JPEG de revisão. A página edita `assetQuad` e converte os pontos para as coordenadas originais ao exportar `manual_quads.json` para uso com `--manual`.

## Entrada manual dos cantos {#manual-corner-input}

`--manual` aceita um objeto JSON com nomes de arquivo com ou sem extensão como chaves. Cada valor contém quatro pares `[x, y]` em pixels da foto original. Superior esquerdo, superior direito, inferior direito e inferior esquerdo.

O navegador e a CLI procuram o nome completo, depois um nome único sem extensão e por fim um nome JPEG único de exportações antigas de HEIC ou HEIF. Se houver `IMG_001.HEIC` e `IMG_001.jpg`, escreva os dois nomes completos. `IMG_001` é ambíguo e `IMG_001.jpg` seleciona o JPEG. Duas chaves não podem indicar a mesma foto.

Os valores devem ser finitos e formar um quadrilátero convexo. Cada borda admite uma margem externa de 30% da largura ou altura correspondente, arredondada ao pixel mais próximo, com metades para cima. Para 1000 × 600, X vai de −300 a 1300 e Y de −180 a 780, incluindo os limites.

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
