## É preciso pagar ou entrar na conta? Há marca-d’água? {#is-there-a-fee-sign-in-or-watermark}

O editor é gratuito e dispensa cadastro. Os arquivos PDF e JPEG saem sem marca-d’água.

## As fotos são enviadas para um servidor? {#are-photos-uploaded}

Não. O navegador processa os originais no seu aparelho. As estatísticas de uso dependem da sua região e da sua escolha. O [aviso de privacidade em inglês](/privacy.html) explica quais eventos são registrados e como desativar a medição.

## Quais formatos são aceitos? {#which-formats-are-supported}

| Formato | Navegador | CLI |
| --- | --- | --- |
| JPEG / JPG | Sim | Sim |
| PNG | Sim | Sim |
| WebP | Sim | Não |
| TIFF | Não | Sim |
| HEIC / HEIF | Sim | Sim |

O navegador converte HEIC e HEIF localmente. A [CLI](/docs/cli/) usa o `sips` do macOS.

## Por que o texto fica esticado? {#why-does-the-text-look-stretched}

Se um círculo virar uma elipse, verifique a proporção do slide projetado. Teste 16:9, 4:3 ou 16:10 sem mover os cantos. O tamanho do papel no PDF só altera a disposição do conteúdo na página.

## Posso misturar fotos horizontais e verticais? {#can-i-mix-portrait-and-landscape-photos}

A orientação da câmera pode variar se os originais tiverem a mesma proporção. Uma só proporção de origem vale para todo o lote. Exporte slides largos e folhas em retrato separadamente e, se necessário, junte os PDFs com uma ferramenta local.

## Como corrigir uma detecção errada? {#can-i-fix-an-incorrect-detection}

Arraste os quatro pontos no editor. Na CLI, abra `manual_review.html`, ajuste os cantos, exporte o JSON e [execute de novo](/docs/examples/) com `--manual`.

No editor web, se faltar um canto, alinhe os outros três e clique em ✨ ao lado das coordenadas do canto ausente. Confira as duas bordas vizinhas no [exemplo dos quatro cantos](/perspective-correction/).

## Por que meu celular fica lento? {#why-does-my-phone-slow-down}

As fotos decodificadas ocupam mais memória que os arquivos compactados. Feche abas sem uso, teste poucas fotos e use um aparelho com mais memória para lotes grandes. Reduzir a largura de saída ajuda na exportação. Veja o [guia de HEIC](/heic-to-pdf/).

## Posso pesquisar ou copiar o texto do PDF? {#can-i-search-or-copy-text-in-the-pdf}

O PDF contém imagens. Para selecionar texto, execute o reconhecimento de caracteres (OCR) à parte e confira fórmulas e letras pequenas.

## Posso retomar a edição depois de fechar a aba? {#can-i-resume-after-closing-the-tab}

Ao recarregar, as fotos e edições não são restauradas. Baixe o PDF primeiro. Exporte as coordenadas dos cantos em JSON e guarde os originais com os mesmos nomes. Ao voltar, importe as fotos antes do JSON. Anote a ordem e a proporção à parte.

## Quais tamanhos de página posso escolher? {#which-output-ratios-are-available}

No navegador, mantenha a proporção original, inclusive 16:10 ou personalizada, use as medidas reais de A4, A3 ou Carta em ambas as orientações ou indique dimensões em pixels. O preenchimento automático usa uma cor do slide ou branco se não conseguir identificá-la. A CLI também aceita A5 e valores numéricos. Na CLI, os formatos de papel definem apenas a proporção da página.

## Qual é a ordem dos cantos? {#what-is-the-corner-order}

Superior esquerdo, superior direito, inferior direito e inferior esquerdo.

## Quais idiomas estão disponíveis? {#which-languages-does-the-web-app-support}

Chinês simplificado e tradicional, inglês, espanhol, francês, alemão, japonês, coreano e português do Brasil.

## O que `--enhancement` faz após a correção de perspectiva? {#what-does-enhancement-do}

- `original` — Mantém a imagem corrigida sem tratamento adicional
- `clean` — Ajusta levemente a nitidez e o contraste
- `high-contrast` — Reforça o contraste de fotos com pouca luz
- `bw` — Digitaliza em preto e branco, ajusta a iluminação local e reduz sombras sem perder os traços escuros. O antigo nome `--grayscale` está obsoleto. Os quatro modos também estão nas configurações do editor.
