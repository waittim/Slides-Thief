## 감지 보고서 {#detection-report}

`slide_lens_report.json`에는 입력 폴더, PDF 경로, `source_slide_ratio`, `output_page_ratio`, 출력 크기가 들어 있습니다. `batch_summary`에는 예비 감지 수와 신뢰할 수 있는 결과 수가 기록됩니다. 추정한 각 촬영 위치에 대해 방향, 정규화된 사각형, 사진 수, 평균 제곱근 편차(RMSD)와 일관성 점수를 제공합니다. 각 페이지에는 원본과 출력 경로, 감지 방법, 신뢰도, 검토 상태, 원본 모서리 좌표가 기록됩니다.

## 수동 검토 데이터 {#manual-review-data}

`manual_review.html`에는 검토 데이터가 포함되어 있고 같은 위치의 `manual_review_images/`에서 JPEG를 읽습니다. `manual_review_data.json`은 스크립트용 사본으로 수정해도 검토 페이지는 바뀌지 않습니다. `origWidth`, `origHeight`, `sourceQuad`는 원본 기준이고 `assetWidth`, `assetHeight`, `assetQuad`는 미리보기 기준입니다. 모서리를 옮긴 뒤 `manual_quads.json`을 내보내면 `--manual`에 사용할 원본 픽셀 좌표를 얻습니다.

## 모서리 직접 입력 {#manual-corner-input}

`--manual`은 원본 파일 이름이나 확장자를 뺀 이름이 키인 JSON 객체를 받습니다. 각 값은 원본 픽셀 좌표 `[x, y]` 네 쌍입니다. 왼쪽 위, 오른쪽 위, 오른쪽 아래, 왼쪽 아래 순서입니다.

1000 × 600 크기의 `001.jpg`를 예로 들어 아래 내용을 `manual_quads.json`으로 저장합니다. 왼쪽 위에서 오른쪽으로 갈수록 X, 아래로 갈수록 Y가 커집니다. 다른 사진은 모서리를 다시 측정한 뒤 이 파일로 [다시 처리](/docs/examples/#manual-correction-pass)하세요.

```json
{
  "001.jpg": [[80, 60], [920, 90], [880, 520], [100, 540]]
}
```

브라우저와 CLI는 전체 이름, 확장자를 뺀 고유한 이름, 예전 HEIC나 HEIF 내보내기의 고유한 JPEG 이름 순으로 찾습니다. `IMG_001.HEIC`와 `IMG_001.jpg`가 함께 있으면 각각 전체 이름을 적으세요. `IMG_001`만으로는 두 파일을 구분할 수 없으며 `IMG_001.jpg`는 JPEG만 선택합니다. 두 키가 같은 사진을 가리킬 수 없습니다.

좌표는 유한한 숫자여야 하며 볼록 사각형을 이뤄야 합니다. 각 변 바깥으로 해당 너비나 높이의 30%까지 지정할 수 있습니다. 허용 폭은 가장 가까운 픽셀 단위로 반올림하며 절반이면 올립니다. 1000 × 600 사진은 X가 −300부터 1300까지, Y가 −180부터 780까지이며 양 끝값도 포함합니다.

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
