## 处理一组 16:9 课件 {#standard-16-9-deck}

把照片放入示例输入目录，或改成你的路径。命令会生成 `event-deck.pdf` 和供复核的缩略图。

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name event-deck.pdf
```

## 带上人工复核的坐标重新处理 {#manual-correction-pass}

在 `outputs/event-deck/manual_review.html` 中调整角点，将导出的 `manual_quads.json` 放到同一目录。再次运行时使用新的输出路径，方便比较两次结果。详见[命令行参数](/docs/cli/)。

```bash
slides-thief ~/Downloads/slide-photos \
  --output-dir outputs/event-deck-refined \
  --manual outputs/event-deck/manual_quads.json \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400
```
