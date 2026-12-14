## Instalação {#install}

Instale o Git e o Python 3.9 ou posterior. Escolha o bloco do seu sistema. Se já tiver o repositório, abra o terminal na raiz do projeto e pule as duas primeiras linhas.

**macOS / Linux**

```bash
git clone https://github.com/waittim/Slides-Thief.git
cd Slides-Thief
python3 -m venv .venv
. .venv/bin/activate
python -m pip install .
slides-thief --help
```

**Windows PowerShell**

```powershell
git clone https://github.com/waittim/Slides-Thief.git
cd Slides-Thief
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install .
slides-thief --help
```

Continue com os [exemplos](/docs/examples/) no mesmo terminal. Se um novo terminal não reconhecer o comando, reative o ambiente ou execute `.venv/bin/slides-thief` ou `.\.venv\Scripts\slides-thief.exe` diretamente.

## Objetivo {#goal}

Corrigir todas as imagens compatíveis de uma pasta, salvar cada página em JPEG e criar um único PDF. Substitua os caminhos de entrada e saída do exemplo.

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name flattened_slides.pdf
```

Use uma pasta de saída nova a cada execução. Confira se há um PDF, pelo menos uma imagem em `corrected_images/` e um arquivo `slide_lens_report.json` válido.

Só são lidos arquivos da pasta de entrada, sem percorrer subpastas. Os nomes são ordenados como texto. Por isso, `1.jpg`, `10.jpg` e `2.jpg` saem nessa sequência. Use `001.jpg`, `002.jpg` e `010.jpg`. Separe os lotes pela proporção do original.

## Formatos de entrada {#supported-input-formats}

JPEG / JPG, PNG, TIFF e HEIC / HEIF. Os dois últimos exigem o `sips` do macOS. O cache de conversão usa o caminho e o conteúdo do original. Assim, pastas diferentes podem compartilhar o diretório de trabalho. Conversões antigas identificadas apenas pelo nome são ignoradas. O navegador aceita WebP e não aceita TIFF. Veja a [tabela de formatos](/docs/faq/).

## Arquivos gerados {#outputs}

- `flattened_slides.pdf` — PDF combinado, com nome configurável por `--pdf-name`
- `corrected_images/` — Um JPEG corrigido por slide
- `detection_overlays/` — Fotos originais com os quadriláteros detectados
- `corrected_contact_sheet.jpg` — Folha de miniaturas das páginas corrigidas
- `detection_contact_sheet.jpg` — Visão geral dos cantos detectados
- `manual_review.html` — Página para arrastar os pontos
- `manual_review_images/` — Prévias em JPEG. Ao mover a página, mantenha esta pasta junto de `manual_review.html`.
- `manual_review_data.json` — Cópia dos dados de revisão para scripts. Alterá-la não muda a página HTML.
- `slide_lens_report.json` — [Relatório de detecção](/docs/output-schema/) com pontos e grau de confiança

## Proporções {#ratios}

`--source-ratio` descreve a proporção original usada na detecção e na correção. `--output-ratio` muda apenas a página do PDF, sem alterar os cantos detectados. Ambos aceitam proporções ou números decimais.

- `--source-ratio` · `16:9`, `4:3`, `16:10`, `1.777`
- `--output-ratio` · `match-slide`, `16:9`, `4:3`, `16:10`, `1.777`
- ISO · `A4` / `A4-landscape`, `A4-portrait`, `A3` / `A3-landscape`, `A3-portrait`, `A5` / `A5-landscape`, `A5-portrait`
- US Letter · `letter-landscape`, `Letter` / `letter-portrait`

O slide conserva as proporções e os formatos de papel usam margens brancas. A largura do PDF em pontos usa o valor de `--width`. A altura é calculada pela proporção ou definida com `--height`. Por exemplo, `--output-ratio A4-landscape --width 2200` cria uma página com 2200 pontos de largura e proporções de A4 na horizontal.

O navegador aceita originais em 16:9, 4:3, 16:10, A4, Carta ou proporção personalizada. Para o PDF, você pode manter a proporção do original, definir as dimensões em pixels ou escolher o tamanho real de A4, A3 ou Carta em modo retrato ou paisagem. A proporção A5 está disponível apenas na CLI.

## Opções {#options}

| Opção | Padrão | Descrição |
| --- | --- | --- |
| `input` | — | Pasta das fotos originais |
| `--output-dir` | `outputs/slide_lens_example` | Pasta de saída |
| `--work-dir` | `work/slide_lens_runtime` | Diretório de arquivos intermediários |
| `--source-ratio` | `16:9` | Proporção do original para detecção e correção |
| `--output-ratio` | `match-slide` | Proporção da página do PDF |
| `--ratio` | — | Opção obsoleta que define as duas proporções |
| `--width` | `2200` | Largura de saída em pixels |
| `--height` | — | Altura opcional em pixels |
| `--pdf-name` | `flattened_slides.pdf` | Nome do PDF |
| `--manual` | — | JSON que associa nomes de arquivo a quatro pontos da foto original |
| `--image-cache-pixels` | `32000000` | Limite de pixels RGB decodificados mantidos entre etapas. `0` desativa o cache de imagens inteiras |
| `--jpeg-quality` | `92` | Qualidade JPEG das imagens corrigidas |
| `--enhancement` | `original` | Modo de melhoria entre `original`, `clean`, `high-contrast` e `bw` |
| `--grayscale` | — | Nome obsoleto para `--enhancement bw` |
| `--clean-converted` | off | Remove apenas os JPEGs convertidos neste lote |

## Nova execução após o ajuste manual {#manual-correction-pass}

Ajuste os cantos em `manual_review.html`, exporte `manual_quads.json` e passe o arquivo com `--manual`. Mantenha as extensões se os nomes coincidirem. Os pontos devem ter coordenadas finitas e formar um quadrilátero convexo dentro dos [limites permitidos](/docs/output-schema/#manual-corner-input). Comece pelo canto superior esquerdo e siga em sentido horário pelo superior direito, pelo inferior direito e pelo inferior esquerdo.

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY_REFINED \
  --manual OUTPUT_DIRECTORY/manual_quads.json \
  --source-ratio 16:9 \
  --width 2400
```

Execute `slides-thief --help` para ver a ajuda completa.
