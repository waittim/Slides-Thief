## 설치 {#install}

Git과 Python 3.9 이상을 설치하고 운영체제에 맞는 명령을 실행하세요. 저장소가 이미 있다면 프로젝트 최상위 폴더에서 터미널을 열고 첫 두 줄을 건너뜁니다.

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

같은 터미널에서 [일괄 처리 예제](/docs/examples/)를 실행하세요. 새 터미널에서 명령을 찾지 못하면 가상 환경을 다시 활성화하거나 `.venv/bin/slides-thief` 또는 `.\.venv\Scripts\slides-thief.exe`를 직접 실행하세요.

## 처리 목적 {#goal}

한 폴더 안의 지원 이미지들을 보정해 각각 JPEG로 저장하고 하나의 PDF로 합칩니다. 예제의 입력 및 출력 경로를 실제 폴더로 바꾸세요.

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name flattened_slides.pdf
```

실행할 때마다 새 출력 폴더를 사용하세요. 완료되면 PDF와 `corrected_images/` 안에 한 장 이상의 사진, 올바른 `slide_lens_report.json`이 있는지 확인하세요.

입력 폴더 바로 아래에 있는 파일만 읽습니다. 이름을 문자 순서로 정렬하므로 `1.jpg`, `10.jpg`, `2.jpg` 순으로 나옵니다. `001.jpg`, `002.jpg`, `010.jpg`처럼 자릿수를 맞추세요. 원본 비율이 다르면 나누어 처리하세요.

## 입력 형식 {#supported-input-formats}

JPEG / JPG, PNG, TIFF, HEIC / HEIF를 지원합니다. HEIC와 HEIF는 macOS의 `sips`로 변환합니다. 원본의 경로와 내용을 기준으로 변환 캐시를 구분하므로 여러 폴더가 작업 디렉터리를 공유할 수 있습니다. 이름만으로 저장한 이전 캐시는 무시합니다. 웹 편집기에서는 WebP를 지원하지만 TIFF는 지원하지 않습니다. [형식 비교표](/docs/faq/)를 확인하세요.

## 출력 파일 {#outputs}

- `flattened_slides.pdf` — 합친 PDF. `--pdf-name`으로 이름 변경 가능
- `corrected_images/` — 슬라이드별로 보정된 JPEG
- `detection_overlays/` — 감지한 사각형이 표시된 원본 사진
- `corrected_contact_sheet.jpg` — 보정한 페이지 모음
- `detection_contact_sheet.jpg` — 감지한 모서리 모음
- `manual_review.html` — 모서리를 드래그해 조정하는 검토 페이지
- `manual_review_images/` — 검토용 JPEG 미리보기입니다. 페이지를 옮길 때 이 폴더와 `manual_review.html`을 같은 위치에 두세요.
- `manual_review_data.json` — 스크립트용 검토 데이터 사본입니다. 수정해도 HTML은 바뀌지 않습니다.
- `slide_lens_report.json` — 좌표와 신뢰도가 담긴 [감지 보고서](/docs/output-schema/)

## 원본과 출력 페이지 비율 {#ratios}

`--source-ratio`는 감지와 보정에 쓰는 원본 비율입니다. `--output-ratio`는 PDF 페이지만 바꾸며 감지한 모서리에 영향을 주지 않습니다. 둘 다 가로세로 비율이나 소수로 입력할 수 있습니다.

- `--source-ratio` · `16:9`, `4:3`, `16:10`, `1.777`
- `--output-ratio` · `match-slide`, `16:9`, `4:3`, `16:10`, `1.777`
- ISO · `A4` / `A4-landscape`, `A4-portrait`, `A3` / `A3-landscape`, `A3-portrait`, `A5` / `A5-landscape`, `A5-portrait`
- US Letter · `letter-landscape`, `Letter` / `letter-portrait`

슬라이드는 원본 비율을 유지하며 용지 프리셋에는 흰색 여백이 생깁니다. PDF 너비는 `--width`의 숫자를 포인트 단위로 사용합니다. 높이는 비율로 계산하거나 `--height`로 지정합니다. 예를 들어 `--output-ratio A4-landscape --width 2200`은 가로 A4 비율에 너비 2200포인트인 페이지를 만듭니다.

웹 편집기에서는 원본 비율로 16:9, 4:3, 16:10, A4, Letter 또는 사용자 지정 비율을 선택할 수 있습니다. 출력 페이지는 원본 비율에 맞추거나 픽셀 단위로 지정할 수 있습니다. A4, A3, Letter 용지의 실제 크기에 맞춰 가로 또는 세로 방향으로 출력할 수도 있습니다. A5 비율은 CLI에서만 제공됩니다.

## 전체 옵션 {#options}

| 옵션 | 기본값 | 설명 |
| --- | --- | --- |
| `input` | — | 원본 사진 폴더 |
| `--output-dir` | `outputs/slide_lens_example` | 출력 폴더 |
| `--work-dir` | `work/slide_lens_runtime` | 중간 파일 작업 폴더 |
| `--source-ratio` | `16:9` | 감지 및 보정에 쓰는 원본 비율 |
| `--output-ratio` | `match-slide` | PDF 페이지 비율 |
| `--ratio` | — | 두 비율을 한 번에 설정하는 이전 옵션으로 사용 비권장 |
| `--width` | `2200` | 출력 너비(픽셀) |
| `--height` | — | 출력 높이(픽셀, 선택 사항) |
| `--pdf-name` | `flattened_slides.pdf` | PDF 파일 이름 |
| `--manual` | — | 파일 이름과 원본의 네 점을 연결한 JSON |
| `--image-cache-pixels` | `32000000` | 처리 단계 사이에 보관하는 디코딩된 RGB 픽셀 수의 상한. `0`이면 전체 이미지 캐시를 끔 |
| `--jpeg-quality` | `92` | 보정한 이미지의 JPEG 품질 |
| `--enhancement` | `original` | `original`, `clean`, `high-contrast`, `bw` 중 선택 |
| `--grayscale` | — | `--enhancement bw`의 이전 별칭으로 사용 비권장 |
| `--clean-converted` | off | 이번 일괄 작업에서 변환한 JPEG만 삭제 |

## 수동으로 수정해 다시 실행하기 {#manual-correction-pass}

`manual_review.html`에서 점을 옮기고 `manual_quads.json`을 내보내 `--manual`로 전달합니다. 이름이 겹치면 확장자까지 적으세요. 네 점은 [허용 범위](/docs/output-schema/#manual-corner-input) 내의 유한한 좌표로 볼록 사각형을 이뤄야 합니다. 왼쪽 위, 오른쪽 위, 오른쪽 아래, 왼쪽 아래 순서입니다.

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY_REFINED \
  --manual OUTPUT_DIRECTORY/manual_quads.json \
  --source-ratio 16:9 \
  --width 2400
```

`slides-thief --help`로 전체 도움말을 확인하세요.
