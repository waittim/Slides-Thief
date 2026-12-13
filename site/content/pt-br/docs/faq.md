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

## Quais tamanhos de página posso escolher? {#which-output-ratios-are-available}

No navegador, mantenha a proporção original, inclusive 16:10 ou personalizada, use as medidas reais de A4, A3 ou Carta em ambas as orientações ou indique dimensões em pixels. O preenchimento automático usa uma cor do slide ou branco se não conseguir identificá-la. A CLI também aceita A5 e valores numéricos. Os nomes de papel na CLI definem apenas proporções.

## Como corrigir uma detecção errada? {#can-i-fix-an-incorrect-detection}

Arraste os quatro pontos no editor. Na CLI, abra `manual_review.html`, exporte o JSON e [execute de novo](/docs/examples/) com `--manual`.

## Qual é a ordem dos cantos? {#what-is-the-corner-order}

Superior esquerdo, superior direito, inferior direito e inferior esquerdo.

## Quais idiomas estão disponíveis? {#which-languages-does-the-web-app-support}

Chinês simplificado e tradicional, inglês, espanhol, francês, alemão, japonês, coreano e português do Brasil.

## O que `--enhancement` faz após a correção de perspectiva? {#what-does-enhancement-do}

- `original` — Mantém a imagem corrigida sem tratamento adicional
- `clean` — Ajusta levemente a nitidez e o contraste
- `high-contrast` — Reforça o contraste de fotos com pouca luz
- `bw` — Digitaliza em preto e branco, ajusta a iluminação local e reduz sombras sem perder os traços escuros. O antigo nome `--grayscale` está obsoleto. Os quatro modos também estão nos ajustes do navegador.
