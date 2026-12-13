## 감지 보고서 {#detection-report}

`slide_lens_report.json`에는 입력 폴더, PDF 경로, `source_slide_ratio`, `output_page_ratio`, 출력 크기가 들어 있습니다. `batch_summary`에는 예비 감지 수와 신뢰할 수 있는 결과 수가 기록됩니다. 추정한 각 촬영 위치에 대해 방향, 정규화된 사각형, 사진 수, 제곱평균제곱근 편차와 일관성 점수를 제공합니다. 각 페이지에는 원본과 출력 경로, 감지 방법, 신뢰도, 검토 상태, 원본 모서리 좌표가 기록됩니다.

## 수동 검토 데이터 {#manual-review-data}

`manual_review_data.json`은 `manual_review.html`에서 사용합니다. `origWidth`, `origHeight`, `sourceQuad`는 원본 기준입니다. `assetWidth`, `assetHeight`, `assetQuad`는 검토용 JPEG 기준입니다. 페이지에서는 `assetQuad`를 편집하고 `manual_quads.json`을 내보낼 때 원본 좌표로 환산합니다. 다음 실행에서 `--manual`로 불러옵니다.

## 모서리 직접 입력 {#manual-corner-input}

`--manual`은 원본 파일 이름이나 확장자를 뺀 이름이 키인 JSON 객체를 받습니다. 각 값은 원본 픽셀 좌표 `[x, y]` 네 쌍입니다. 왼쪽 위, 오른쪽 위, 오른쪽 아래, 왼쪽 아래 순서입니다.

브라우저와 CLI는 전체 이름, 확장자를 뺀 고유한 이름, 예전 HEIC나 HEIF 내보내기의 고유한 JPEG 이름 순으로 찾습니다. `IMG_001.HEIC`와 `IMG_001.jpg`가 함께 있으면 각각 전체 이름을 적으세요. `IMG_001`은 모호하며 `IMG_001.jpg`는 JPEG만 선택합니다. 두 키가 같은 사진을 가리킬 수 없습니다.

좌표는 유한한 숫자여야 하며 볼록 사각형을 이뤄야 합니다. 각 변 바깥으로 해당 너비나 높이의 30%까지 지정할 수 있습니다. 허용 폭은 가장 가까운 픽셀 단위로 반올림하며 절반이면 올립니다. 1000 × 600 사진은 X가 −300부터 1300까지, Y가 −180부터 780까지이며 양 끝값도 포함합니다.

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
