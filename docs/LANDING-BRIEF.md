# Galacean Effects Viewer 落地页提案

首稿，供本地评审。面向收到动效交付包、需要快速看效果的设计师和开发者。页面先让访客看到文件如何变成动效，再展示如何核对资源、定位卡顿、留图反馈。

## 系列对照与取舍

| 本地 docs 参考 | 已有设计 | 本页采用 |
| --- | --- | --- |
| pagviewer | 蓝色品牌字形、五组功能插图、操作视频、文档与安装 | 章节节奏与大幅留白 |
| SvgaViewer | 紫色字标、纹理、文件包装、Space 演示、双语实拍 | 首选 HTML/CSS/JS 基底，参考提交 2b4018c 的 docs/index.html、page.css、svga.css、hero-brand.css、page.js、develop.html |
| alphavideoviewer | 黑灰底，按识别、合成、回退讲解透明视频 | 用真实输入解释处理过程，改成 JSON 资源目录和 ZIP 两条路径 |
| QuickLook.Plugin.PluginManager | 浅灰石墨色，按操作场景展开，FAQ 与系列入口独立 | 独立 FAQ 与系列互链，功能讲解用真实界面局部 |

## 首屏定稿候选

导航左侧用Galacean Effects 官方火箭图标，右侧为「功能 · 操作演示 · 使用文档 · 安装 · EN」。本地版主按钮滚动到演示，公开发版后再提供下载。

| 位置 | 简体中文 | English |
| --- | --- | --- |
| 眉题 | Windows · QuickLook 插件 | A QuickLook plugin for Windows |
| 品牌 | Galacean Effects Viewer | Galacean Effects Viewer |
| 主张 | 选中动效包，按空格就能看。 | Select a scene. Press Space to preview. |
| 正文 | 在资源管理器里直接预览 Galacean Effects 场景 JSON 或 Web 导出 ZIP。无需手动解压，就能逐帧查看动效、检查资源和渲染耗时。 | Preview a Galacean Effects scene JSON or Web export ZIP in File Explorer. Step through frames, inspect assets and check render times without unpacking the ZIP. |
| 按钮 | 看操作演示 / 查看安装说明 | Watch the demo / Installation guide |

桌面左侧约 45% 放字标、主张和按钮，右侧约 55% 放资源管理器示例。Galacean Effects 保持完整，Viewer 作为插件后缀，窄屏自然换行。背景用暖白 #FFF9F5，正文 #25211F，品牌色 #DD3F17 取自官网应用清单。按钮用深橙 #B83A12 配白字。低对比度轨迹线从样例窗口后方穿过，避开正文。深色真实播放器承担视觉重心。

示例默认选中 find-flower.zip，提供可点击的 Space 键，展开真实播放画面，再按一次收起。旁边可切换到 find-flower/flower.json。仅在演示区获焦时响应空格，Esc 关闭并恢复焦点。标注「网页示例」，不读取访客文件。手机先看标题和可点示例，再看长说明，保留完整播放器比例，可点击放大。

## 从第二屏开始的页面文案与画面

| 顺序 | 标题与正文草案 | 画面与动作 |
| --- | --- | --- |
| 01 交付场景 | **收到的是 JSON，还是整个 ZIP？** 编辑器发布的 JSON 要和资源目录放在一起。拿到 Web 导出包时，直接选中 ZIP，插件会在包内查找场景。 | 左右展示同一份样例的两种交付方式，汇入同一幅播放画面。目录名可选中复制。 |
| 02 播放 | **把动作停在想看的那一帧。** 拖动时间轴找到大致位置，再逐帧前进或后退。想看清转场，可以切到 0.5× 慢放。 | 播放实拍与底部时间轴局部放大，后续各节交错排列。 |
| 03 画面 | **换个底色，检查透明边缘。** 在棋盘格、白底和黑底之间切换，用 Ctrl + 滚轮放大细节，双击还原。 | 用同一帧透明素材切换底色。若样例不透明，改用真实选项截图，避免模拟透明效果。 |
| 04 资源 | **这个场景用了哪些资源？** 按 F 打开文件结构，搜索图片、合成或组件，双击条目查看 JSON 详情。 | 结构面板特写，突出搜索与条目。 |
| 05 性能 | **哪一帧花的时间最长？** 按 L 查看帧率、渲染耗时和帧间隔。把鼠标移到柱状图上查看单帧数据，复制统计摘要发给开发者。 | 信息浮窗特写，保留真实单位和数值。不要把预览环境的数值称为目标设备性能。 |
| 06 反馈 | **把这一帧发给同事。** 保存为 PNG，或按 Ctrl + C 复制当前帧。两种操作都会在源文件旁生成 PNG。 | 真实帧缩略图与文件出现的过程，用 HTML/CSS 表达。 |
| 07 实拍 | **从选中动效包到保存一帧** | 约 25 秒实录。选中 ZIP → Space → 慢放与逐帧 → F → L → 保存。未录制前用四组双语截图切换，按钮改为「查看界面」。 |
| 08 文档 | **从安装到第一次预览** | 页签为安装、文件准备、快捷键、开发。开发页写明 .NET Framework 4.6.2、WebView2、内置 Effects 2.11.2 和 9 个官方插件。 |
| 09 安装 | **先装 QuickLook，再装预览插件。** | Windows 桌面版 QuickLook 4.x 与 WebView2 Runtime → 本地构建 .qlplugin → 选中安装包按空格安装 → 重启 QuickLook → 选中样例按空格。正式发布后将构建步骤换成已验证的下载。 |
| 10 FAQ 与系列 | **哪些文件可以预览？** 只识别含顶层 playerVersion 和 compositions 的场景 JSON 或包含该场景的 ZIP。普通 JSON、普通 ZIP 和 .vfx 工程不接管。 | 补充缺失资源、复制写盘、Store 版未实测、Spine 授权说明。页尾列出其余四款插件，逐个验证链接。 |

## 素材工单

| 优先级 | 资产 | 制作说明 |
| --- | --- | --- |
| 已有 | assets/galacean-effects-official.png | [官网](https://www.galacean.com/effects/) [应用清单](https://gw.alipayobjects.com/render/p/yuyan/180020010001230030/effects/webmanifest.json)中的 [512px 原图](https://gw.alipayobjects.com/render/p/yuyan/180020010001230030/effects/android-chrome-512x512.png) 用于导航和包装，浏览器使用同目录官方 favicon-32x32.png。 |
| 已有 | assets/real-{playback,options,structure,info}.{zh,en}.png | 4 组共 8 张。语言同步切图，完整展示和局部放大共用原图。更新走 Scripts/capture-screenshots.ps1。 |
| 首版 | galacean-hero-wordmark.svg | 优先采用官方横版字标，未取得时用网页文字排版，保留原版火箭图标。保留可读 alt。 |
| 首版 | galacean-hero-texture.svg | 宽幅矢量轨迹与少量关键帧节点，透明底，约 4%–7% 不透明度。 |
| 首版 | quicklook-icon.png | 核对系列已有图标来源后复用。文件树、按键和放大框用 DOM/CSS 绘制。 |
| 可生成 | galacean-package.png | 透明底 1600×1600，三分之四视角白色软件盒，橙色侧脊，柔和接触阴影，正面留白，后期贴官方火箭标识。沿用系列包装透视和边距。 |
| 可选 | galacean-trail.webp | 仅在首屏实拍周围过空时生成一条半透明橙色粒子弧线。无文字、无界面、无角色，和 SVG 纹理二选一。 |
| 发布前 | showcase.mp4、social-cover.png | 视频用真实宿主录制，提供播放控制与同语言截图封面。分享图 1200×630，由字标和实拍排版。公开使用样例前核对展示授权。 |

## 实施与检查

依据 README.zh-CN.md、GalaceanSceneDetector.cs、Resources/Web/player.html 和 quicklook-plugin-ship/references/landing-contract.md。本地实现进度见下节。当前目录由上级 Git 工作区识别为未跟踪目录。独立仓库、公开 Release 与 Pages 地址待核实，不填猜测的链接。

实现时保留手动操作优先、离屏暂停、减少动态效果、无 JS 静态截图和视频失败回退。检查 320、390、768、1440 四档中英布局、触控目标、弹窗开合与焦点、重复触发、图片完整性。浏览器、真实 QuickLook 宿主及公开站点分别验收。

## 本地预览实现记录

- 从 SvgaViewer 2b4018c 复用导航 DOM、滚动定位、章节入场、移动菜单和页签逻辑。播放器改为内联网页示例，默认展开，支持 Space、Esc 和文件切换。品牌使用官方火箭和排版标题，背景使用 galacean-hero-texture.svg。
- 用 QuickLook.Plugin.SvgaViewer/docs/assets/svga-download-package-purple.png 作为 ImageGen 输入，输出透明白盒和橙色封条 galacean-package.png。网页通过独立图层叠加官方 512px 图标。quicklook-icon.png 取自同一模板。
- flower.mp4 由 Edge 中加载的 Resources/Web/player.html 和 Samples/find-flower/flower.json 逐帧渲染，10 秒、24 fps。两种文件入口展示同一场景，网页不解析用户文件。四组双语截图用于面板展示。真实宿主操作视频、样例对外展示授权和发布仍待处理。
- 本地运行方式为在插件根目录执行 python -m http.server 8176 --bind 127.0.0.1 --directory docs。

## 第二版系列对齐

首页增加格式与开发缘由、QuickLook 介绍、四页签使用文档、开发入口、安装步骤演示、本地构建区、系列展示和分栏页脚。开发页展开文件职责、编译打包、面板检查和真实宿主验证步骤。四款插件的标识取自各自 docs/assets，PAG 使用 reference/pag.io/img/new_official_website/logo.png。改动只在本插件目录。

五组功能演示由 examples.js 控制。时间轴使用 24 fps 样例视频，画布和下载使用播放器 captureAsBase64 导出的第 1、4、8 秒 PNG。结构演示读取 flower.json 的合成元素字段摘录。性能演示取自 Edge 加载该场景时 perfProfiler 的 36 个渲染耗时样本，单位为微秒。数据只说明如何读图，不代表用户设备或 QuickLook 宿主的性能。实际界面导览使用四组双语面板截图。公开发布前仍需确认样例展示及下载授权。

## 第三版以 PagViewer 为版式基准

直接复用 PagViewer d58045a 的 docs/index.html、develop.html、hero-latest.html、page.js、page.css 以及 assets/reference/pag.io/css 下的 main.css、pc.css。首页样式按 family-main.css、family-pc.css、family.css、effects.css 加载。数字、功能箭头、按钮与帮助图标来自同一模板。保留 Galacean 官方图标、独立场景和橙色主题。旧版 page.css、sections.css 和 page.js 已不再加载。

格式和开发缘由合为同一段，交付目录切换移至文档文件准备页签，开发详情放入开发页。首屏沿用 PAG 选中文件、Space 展开与收起机制，按 Esc 关闭。演示使用真实面板导览，FAQ 在浮动帮助入口。系列互链放在 QuickLook 介绍末尾。安装沿用左步骤右插图，下载区域按本地状态提供构建入口。首页实际区块高度随语言与屏宽变化，系列链接额外占用一行。
## 系列自动播放与滚动条

五个独立站点各自包含 preview-ux.css 和 preview-ux.js。首屏保留手动 Space 展开与收起。普通模式下自动播放仅用于首屏下方的演示组件，操作期间暂停自动轮播，空闲后恢复，保留正在输入的搜索词。预览视频静音循环，切换标签页或滚出视口暂停。遵循系统减少动态效果与高对比度偏好。主页面和开发页的滚动条和 HTML range 滑杆采用与产品色匹配的内凹轨道与立体滑块。浏览器原生媒体控件和系统覆盖式滚动条外观由浏览器与系统决定。
