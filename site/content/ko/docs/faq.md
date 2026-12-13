## 사진을 업로드하나요? {#are-photos-uploaded}

아니요. 원본은 브라우저 안에서 처리합니다. 사용 통계는 지역과 선택에 따라 달라집니다. [개인정보 처리방침(영어)](/privacy.html)에서 수집하는 이벤트와 통계를 끄는 방법을 확인하세요.

## 어떤 형식을 지원하나요? {#which-formats-are-supported}

| 형식 | 브라우저 | CLI |
| --- | --- | --- |
| JPEG / JPG | 지원 | 지원 |
| PNG | 지원 | 지원 |
| WebP | 지원 | 미지원 |
| TIFF | 미지원 | 지원 |
| HEIC / HEIF | 지원 | 지원 |

HEIC와 HEIF는 브라우저에서 직접 변환합니다. [CLI](/docs/cli/)에서는 macOS의 `sips`를 사용합니다.

## 어떤 페이지 크기를 선택할 수 있나요? {#which-output-ratios-are-available}

웹에서는 16:10과 사용자 지정 비율을 포함한 원본 비율, 가로 또는 세로 방향의 실제 A4, A3, Letter 크기, 직접 지정한 픽셀 크기를 사용할 수 있습니다. 여백 자동 채우기는 슬라이드에서 색을 가져오고 실패하면 흰색을 사용합니다. CLI는 A5와 사용자 지정 숫자도 지원합니다. CLI의 용지 이름은 비율만 결정합니다.

## 잘못 감지한 모서리를 바꿀 수 있나요? {#can-i-fix-an-incorrect-detection}

편집기에서 네 점을 드래그하세요. CLI에서는 `manual_review.html`을 열어 수정하고 JSON을 내보낸 다음 `--manual`로 [다시 실행하세요](/docs/examples/).

## 모서리는 어떤 순서로 지정하나요? {#what-is-the-corner-order}

왼쪽 위, 오른쪽 위, 오른쪽 아래, 왼쪽 아래 순서입니다.

## 어떤 언어를 지원하나요? {#which-languages-does-the-web-app-support}

중국어 간체와 번체, 영어, 스페인어, 프랑스어, 독일어, 일본어, 한국어, 브라질 포르투갈어를 지원합니다.

## `--enhancement`는 원근 보정 후 어떤 효과를 적용하나요? {#what-does-enhancement-do}

- `original` — 추가 처리 없이 보정 결과 유지
- `clean` — 선명도와 대비를 약간 높임
- `high-contrast` — 어두운 사진의 대비를 더 강하게 높임
- `bw` — 부분별 밝기를 조절해 그림자를 줄이고 진한 획을 살리는 흑백 스캔. 이전 옵션 `--grayscale`은 사용을 권장하지 않습니다. 웹 설정에서도 네 가지 모드를 모두 고를 수 있습니다.
