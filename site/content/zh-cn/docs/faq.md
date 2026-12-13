## 照片会上传吗？ {#are-photos-uploaded}

不会。网页版在浏览器内处理原图。网站使用统计取决于地区和你的选择。[隐私说明（英文）](/privacy.html)列出了统计事件和关闭方法。

## 支持哪些图片格式？ {#which-formats-are-supported}

| 格式 | 网页版 | CLI |
| --- | --- | --- |
| JPEG / JPG | 支持 | 支持 |
| PNG | 支持 | 支持 |
| WebP | 支持 | 不支持 |
| TIFF | 不支持 | 支持 |
| HEIC / HEIF | 支持 | 支持 |

网页版在浏览器中转换 HEIC 和 HEIF，[命令行工具](/docs/cli/)使用 macOS 的 `sips`。

## 可以导出哪些页面比例？ {#which-output-ratios-are-available}

网页版可匹配原稿比例（包括 16:10 或自定义比例），也能按实际 A4、A3、Letter 纸张横向或纵向排版，或自定义像素尺寸。自动填充会从课件取色，取不到时使用白色。CLI 还支持 A5 比例和自定义数值，纸张名称只指定比例。

## 自动检测不准怎么办？ {#can-i-fix-an-incorrect-detection}

拖动网页版的四个角点。使用 CLI 时，打开生成的 `manual_review.html`，导出 JSON 后通过 `--manual` [再次运行](/docs/examples/)。

## 四个角点按什么顺序排列？ {#what-is-the-corner-order}

从左上角开始，依次为左上、右上、右下、左下。

## 网页版支持哪些语言？ {#which-languages-does-the-web-app-support}

简体中文、繁体中文、英语、西班牙语、法语、德语、日语、韩语和巴西葡萄牙语。

## `--enhancement` 有什么作用？网页版也能用吗？ {#what-does-enhancement-do}

- `original` — 保留透视校正后的原图，不做额外处理
- `clean` — 轻度锐化并优化对比度
- `high-contrast` — 提高暗光照片的对比度
- `bw` — 黑白扫描，局部校正光照、减轻阴影并保留深色笔画。旧别名 `--grayscale` 已弃用。网页版设置中也有这四种模式。
