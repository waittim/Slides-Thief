## 16:9 슬라이드 일괄 처리 {#standard-16-9-deck}

입력 경로를 사진이 있는 폴더로 바꾸세요. `event-deck.pdf`와 검토용 모음 이미지가 생성됩니다.

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name event-deck.pdf
```

## 검토한 좌표로 다시 실행 {#manual-correction-pass}

`outputs/event-deck/manual_review.html`에서 모서리를 수정하고 `manual_quads.json`을 같은 폴더에 저장합니다. 두 결과를 비교할 수 있게 새 출력 경로를 지정하세요. [CLI 옵션](/docs/cli/)도 참고하세요.

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck-refined \
  --manual outputs/event-deck/manual_quads.json \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400
```
