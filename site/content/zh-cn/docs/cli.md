## 安装 {#install}

先安装 Git 和 Python 3.9 或更高版本，再按系统选择下面一组命令。如果已有项目副本，在项目根目录打开终端，跳过前两行。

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

在同一终端里继续运行[批处理示例](/docs/examples/)。如果新开的终端找不到命令，重新激活虚拟环境，或直接运行 `.venv/bin/slides-thief` 或 `.\.venv\Scripts\slides-thief.exe`。

## 处理目标 {#goal}

校正文件夹中所有受支持的照片，另存为 JPEG，并生成一份 PDF。请把示例中的输入和输出目录换成实际路径。

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name flattened_slides.pdf
```

每次运行使用新目录。成功后应能找到 PDF、`corrected_images/` 下至少一张图片和有效的 `slide_lens_report.json`。

工具只读取输入目录中的文件，不进入子目录。文件名按文本排序，所以 `1.jpg`、`10.jpg`、`2.jpg` 会依次出现。建议补零，改为 `001.jpg`、`002.jpg`、`010.jpg`。原稿比例不同的照片分批处理。

## 支持的输入格式 {#supported-input-formats}

JPEG / JPG、PNG、TIFF 和 HEIC / HEIF。其中 HEIC 和 HEIF 需要用 macOS 的 `sips` 转换。转换缓存按源路径和文件内容区分，允许不同目录共用工作区。旧版仅按文件名缓存的结果会被忽略。网页版另支持 WebP，不支持 TIFF。见[格式对照表](/docs/faq/)。

## 输出文件 {#outputs}

- `flattened_slides.pdf` — 合并后的 PDF，可用 `--pdf-name` 改名
- `corrected_images/` — 每页一张校正后的 JPEG
- `detection_overlays/` — 标有检测四边形的原图
- `corrected_contact_sheet.jpg` — 校正结果缩略图总览
- `detection_contact_sheet.jpg` — 角点检测缩略图总览
- `manual_review.html` — 拖动角点的本地复查页
- `manual_review_images/` — 复查用的 JPEG 预览图。移动复查页时，请将此文件夹和 `manual_review.html` 放在同一目录下。
- `manual_review_data.json` — 供脚本读取的复查数据副本。改动它不会更新 HTML 页面。
- `slide_lens_report.json` — 包含角点和置信度的[检测报告](/docs/output-schema/)

## 原稿与页面比例 {#ratios}

`--source-ratio` 决定检测和校正使用的原稿比例。`--output-ratio` 只控制 PDF 页面。改变纸张不会改变检测到的四角。两者都可用宽高比或小数。

- `--source-ratio` · `16:9`, `4:3`, `16:10`, `1.777`
- `--output-ratio` · `match-slide`, `16:9`, `4:3`, `16:10`, `1.777`
- ISO · `A4` / `A4-landscape`, `A4-portrait`, `A3` / `A3-landscape`, `A3-portrait`, `A5` / `A5-landscape`, `A5-portrait`
- US Letter · `letter-landscape`, `Letter` / `letter-portrait`

校正图按原稿比例放入页面，纸张预设使用白色边距。PDF 宽度以点为单位，数值取自 `--width`，高度按比例换算或由 `--height` 指定。例如 `--output-ratio A4-landscape --width 2200` 生成宽 2200 点的横向 A4 比例页面。

网页版原稿可选 16:9、4:3、16:10、A4、Letter 或自定义。输出可匹配原稿、指定像素尺寸或使用实际 A4、A3、Letter 纸张的横向和纵向尺寸。A5 仅为 CLI 比例预设。

## 全部参数 {#options}

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `input` | — | 原图文件夹 |
| `--output-dir` | `outputs/slide_lens_example` | 输出目录 |
| `--work-dir` | `work/slide_lens_runtime` | 中间文件目录 |
| `--source-ratio` | `16:9` | 检测和校正用的原稿比例 |
| `--output-ratio` | `match-slide` | PDF 页面比例 |
| `--ratio` | — | 同时设置两个比例的旧参数，已弃用 |
| `--width` | `2200` | 输出图宽度（像素） |
| `--height` | — | 可选的输出高度（像素） |
| `--pdf-name` | `flattened_slides.pdf` | PDF 文件名 |
| `--manual` | — | 将文件名映射到四个原图坐标的 JSON |
| `--image-cache-pixels` | `32000000` | 多轮处理间保留的已解码 RGB 像素上限，`0` 禁用整图缓存 |
| `--jpeg-quality` | `92` | 校正图的 JPEG 质量 |
| `--enhancement` | `original` | 增强模式可选 `original`、`clean`、`high-contrast` 或 `bw` |
| `--grayscale` | — | 已弃用，等同于 `--enhancement bw` |
| `--clean-converted` | off | 仅删除本批次转换的 JPEG |

## 手动校正后再次运行 {#manual-correction-pass}

打开 `manual_review.html` 调整四角，导出 `manual_quads.json` 并通过 `--manual` 传入。同名文件需保留扩展名。四个点必须是有限坐标并构成凸四边形，越界限制见[角点文件格式](/docs/output-schema/#manual-corner-input)。角点顺序为左上、右上、右下、左下。

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY_REFINED \
  --manual OUTPUT_DIRECTORY/manual_quads.json \
  --source-ratio 16:9 \
  --width 2400
```

运行 `slides-thief --help` 查看完整帮助。
