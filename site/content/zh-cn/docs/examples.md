## 准备一小组照片 {#prepare-a-small-test-batch}

[安装命令行工具](/docs/cli/#install)，在当前目录新建 `photos` 文件夹，放入三张 16:9 课件照片，依次命名为 `001.jpg`、`002.jpg`、`003.jpg`。下列命令适用于 macOS、Linux 和 Windows。输出目录放在输入目录之外。

## 处理一组 16:9 课件 {#standard-16-9-deck}

```bash
slides-thief photos --output-dir outputs/event-deck --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

打开 `outputs/event-deck/event-deck.pdf`，应有三页，顺序与文件名一致。`corrected_images/` 中应有三张 2400 × 1350 的 JPEG。对照 `corrected_contact_sheet.jpg` 和 `detection_contact_sheet.jpg`，检查标题是否被裁掉、边框是否对齐。

## 使用手动调整后的角点重新处理 {#manual-correction-pass}

打开 `outputs/event-deck/manual_review.html`，确保旁边有 `manual_review_images/`。调整角点并导出 JSON，把下载的 `manual_quads.json` 移到 `outputs/event-deck/`。保留原图文件名。执行下方命令后，对比两份 `event-deck.pdf`，检查新 `slide_lens_report.json` 中相应页面的 `method` 是否为 `manual`。参见[角点格式](/docs/output-schema/#manual-corner-input)。

```bash
slides-thief photos --output-dir outputs/event-deck-refined --manual outputs/event-deck/manual_quads.json --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

## 扫描竖版讲义 {#scan-a-portrait-handout}

在 `handouts` 中只放竖版 A4 讲义的照片。以下命令生成 A4 比例的 `outputs/handouts/notes.pdf`。如果有浅色铅笔字或彩色标记，换一个输出目录，用 `--enhancement original` 比较效果。需要实际 A4 打印尺寸时，请在网页版选择 A4 纸张。

```bash
slides-thief handouts --output-dir outputs/handouts --source-ratio A4-portrait --output-ratio A4-portrait --enhancement bw --width 1600 --pdf-name notes.pdf
```
