## 检测报告 {#detection-report}

`slide_lens_report.json` 记录输入目录、PDF 路径、原稿比例 `source_slide_ratio`、页面比例 `output_page_ratio` 和输出尺寸。`batch_summary` 包含初步检测数、可靠结果数和估算的机位信息。每个机位条目包含方向、归一化四角坐标、样本数、均方根偏差和一致性评分。每页记录原图与输出路径、检测方法、置信度、复查状态和原图上的四角坐标。

## 手动复查数据 {#manual-review-data}

`manual_review.html` 内嵌复查记录，从同级的 `manual_review_images/` 读取 JPEG。`manual_review_data.json` 是给脚本使用的独立副本，修改它不会改变复查页。`origWidth`、`origHeight`、`sourceQuad` 对应原图，`assetWidth`、`assetHeight`、`assetQuad` 对应预览图。拖动角点后导出 `manual_quads.json`，即可得到供 `--manual` 使用的原图像素坐标。

## 手动指定角点 {#manual-corner-input}

`--manual` 接受 JSON 对象，键为原文件名或不带扩展名的主文件名，值为四对 `[x, y]` 像素坐标。从左上角开始，依次为左上、右上、右下、左下。

以一张 1000 × 600 的 `001.jpg` 为例，将下列内容存为 `manual_quads.json`。原点在左上角，X 向右、Y 向下增大。换用其他照片时请重新测量角点，再用此文件[重新处理](/docs/examples/#manual-correction-pass)。

```json
{
  "001.jpg": [[80, 60], [920, 90], [880, 520], [100, 540]]
}
```

网页版和 CLI 先匹配完整文件名，再匹配唯一主文件名，最后兼容旧版 HEIC 或 HEIF 导出的唯一 JPEG 名称。若同时存在 `IMG_001.HEIC` 和 `IMG_001.jpg`，请分别写全名。`IMG_001` 无法区分这两张照片，而 `IMG_001.jpg` 只匹配 JPEG。两个键不能指向同一张照片。

坐标必须是有限数值，四角应构成凸四边形。各边允许越界相应宽度或高度的 30%，按像素四舍五入，恰好半个像素时向上取整。1000 × 600 的照片允许 X 为 −300 到 1300，Y 为 −180 到 780，含端点。

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
