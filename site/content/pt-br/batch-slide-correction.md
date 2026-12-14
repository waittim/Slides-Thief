## Confira o enquadramento

Compare a primeira foto, uma do meio e a última. Reaproveite os cantos apenas se a projeção ocupar a mesma posição relativa. Separe os grupos quando mudar de lugar, ajustar o zoom, girar o celular ou trocar de tela.

## Escolha uma boa referência

1. Clique em **Corrigir**. Escolha um slide claro com os quatro cantos visíveis e acerte os pontos com a lupa.
2. Marque as fotos com o mesmo enquadramento e aplique os cantos à seleção. Só estenda o ajuste a todas as páginas seguintes se a câmera ficou no mesmo lugar.
3. Confira todos os contornos copiados, principalmente o último. Aplicar os cantos marca a página como ajustada à mão e apaga o aviso de revisão. Confira o alinhamento mesmo sem aviso. Repita a detecção ou mova os pontos nas fotos desalinhadas e gere o PDF novamente.

## Repita o processo com Python

Siga os [exemplos em lote](/docs/examples/). Confira a folha de miniaturas, ajuste os cantos em `manual_review.html` e exporte o JSON. Passe o arquivo com `--manual` e escolha uma nova pasta de saída.

Se houver um HEIC e um JPG com o mesmo nome, mantenha as extensões no [arquivo de cantos](/docs/output-schema/#manual-corner-input).
