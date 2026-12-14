## 몇 장으로 먼저 시험하기 {#prepare-a-small-test-batch}

[CLI를 설치](/docs/cli/#install)하고 현재 디렉터리에 `photos` 폴더를 만드세요. 16:9 슬라이드 사진 세 장을 `001.jpg`, `002.jpg`, `003.jpg` 로 저장합니다. 아래 명령은 macOS, Linux, Windows에서 사용할 수 있습니다. 결과는 입력 폴더 밖에 저장하세요.

## 16:9 슬라이드 일괄 처리 {#standard-16-9-deck}

```bash
slides-thief photos --output-dir outputs/event-deck --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

`outputs/event-deck/event-deck.pdf` 를 열어 파일명 순으로 세 페이지가 있는지 확인합니다. `corrected_images/` 에는 2400 × 1350 JPEG 세 장이 있어야 합니다. `corrected_contact_sheet.jpg` 와 `detection_contact_sheet.jpg` 를 비교해 제목이 잘리거나 테두리가 어긋난 곳을 찾으세요.

## 검토한 좌표로 다시 실행 {#manual-correction-pass}

`outputs/event-deck/manual_review.html` 을 열고 같은 위치에 `manual_review_images/` 가 있는지 확인하세요. 모서리를 조정하고 JSON을 내보낸 뒤 다운로드한 `manual_quads.json` 을 `outputs/event-deck/` 로 옮깁니다. 원본 파일명은 유지합니다. 다음 명령을 실행하고 두 `event-deck.pdf` 를 비교하세요. `slide_lens_report.json` 에서 수정한 페이지의 `method` 값이 `manual` 인지 확인하세요. [좌표 형식](/docs/output-schema/#manual-corner-input)도 참고하세요.

```bash
slides-thief photos --output-dir outputs/event-deck-refined --manual outputs/event-deck/manual_quads.json --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

## 세로 유인물 스캔하기 {#scan-a-portrait-handout}

`handouts` 에는 세로 A4 용지 사진만 넣으세요. A4 비율의 `outputs/handouts/notes.pdf` 가 생성됩니다. 연필 자국이 흐리거나 색이 있다면 출력 폴더를 바꾸고 `--enhancement original` 로 비교하세요. 실제 인쇄 크기를 지정하려면 웹 편집기에서 A4 용지를 선택합니다.

```bash
slides-thief handouts --output-dir outputs/handouts --source-ratio A4-portrait --output-ratio A4-portrait --enhancement bw --width 1600 --pdf-name notes.pdf
```
