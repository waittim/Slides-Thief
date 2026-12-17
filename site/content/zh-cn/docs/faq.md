## 要付费或登录吗？导出有水印吗？ {#is-there-a-fee-sign-in-or-watermark}

网页版免费，无需注册或登录。导出的 PDF 和 JPEG 都不会添加水印。

## 照片会上传吗？ {#are-photos-uploaded}

不会。网页版在浏览器内处理原图。网站如何统计使用情况取决于您所在的地区和您的选择。[隐私说明](/zh-cn/privacy.html)列出了统计事件和关闭方法。

## 支持哪些图片格式？ {#which-formats-are-supported}

| 格式 | 网页版 | CLI |
| --- | --- | --- |
| JPEG / JPG | 支持 | 支持 |
| PNG | 支持 | 支持 |
| WebP | 支持 | 不支持 |
| TIFF | 不支持 | 支持 |
| HEIC / HEIF | 支持 | 支持 |

网页版在浏览器中转换 HEIC 和 HEIF，[命令行工具](/docs/cli/)使用 macOS 的 `sips`。

## 为什么文字被拉长了？ {#why-does-the-text-look-stretched}

如果圆变成椭圆，先检查投影内容的宽高比。保持角点不动，比较 16:9、4:3 或 16:10。更换 PDF 纸张只会改变排版。

## 横拍和竖拍的照片可以混用吗？ {#can-i-mix-portrait-and-landscape-photos}

原稿比例相同时，手机横拍、竖拍都可以。整批照片共用一个原稿比例。宽屏课件和竖版讲义请分批导出。需要一个文件时，再用本地 PDF 工具合并。

## 自动检测不准怎么办？ {#can-i-fix-an-incorrect-detection}

拖动网页版的四个角点。使用 CLI 时，打开生成的 `manual_review.html` 调整角点，导出 JSON 后通过 `--manual` [再次运行](/docs/examples/)。

在网页版中，如果有一个角没拍到，先对齐另外三个角，再点击缺失角点坐标旁的 ✨ 按钮，沿相邻两边检查估算结果。可参考[四角校正示例](/perspective-correction/)。

## 手机处理时很慢怎么办？ {#why-does-my-phone-slow-down}

照片解码后比压缩文件占用更多内存。先关掉不用的标签页，一次试几张。长课件可换到内存更大的设备。调低输出宽度能减轻导出负担。详见 [HEIC 导入教程](/heic-to-pdf/)。

## 可以搜索或复制 PDF 里的文字吗？ {#can-i-search-or-copy-text-in-the-pdf}

每页都是图片。需要可选取的文字时，请另外运行 OCR 文字识别，并核对公式和小字。

## 关闭标签页后能继续编辑吗？ {#can-i-resume-after-closing-the-tab}

刷新后不会恢复照片和编辑进度。请先下载 PDF。如需继续编辑，另行导出角点 JSON 并保留原图和文件名。下次先导入照片，再导入 JSON。页序和原稿比例需单独记录。

## 可以导出哪些页面比例？ {#which-output-ratios-are-available}

网页版可匹配原稿比例（包括 16:10 或自定义比例），也能按实际 A4、A3、Letter 纸张横向或纵向排版，或自定义像素尺寸。自动填充会从课件取色，取不到时使用白色。CLI 还支持 A5 比例和自定义数值，纸张名称只指定比例。

## 四个角点按什么顺序排列？ {#what-is-the-corner-order}

从左上角开始，依次为左上、右上、右下、左下。

## 网页版支持哪些语言？ {#which-languages-does-the-web-app-support}

简体中文、繁体中文、英语、西班牙语、法语、德语、日语、韩语和巴西葡萄牙语。

## `--enhancement` 有什么作用？网页版也能用吗？ {#what-does-enhancement-do}

- `original` — 保留透视校正后的原图，不做额外处理
- `clean` — 轻度锐化并优化对比度
- `high-contrast` — 提高暗光照片的对比度
- `bw` — 黑白扫描，局部校正光照、减轻阴影并保留深色笔画。旧别名 `--grayscale` 已弃用。网页版设置中也有这四种模式。
