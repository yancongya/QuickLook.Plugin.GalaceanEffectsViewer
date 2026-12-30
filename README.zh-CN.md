# QuickLook.Plugin.GalaceanEffectsViewer

<p align="center">
  <img src="docs/assets/galacean-effects-official.png" width="96" height="96" alt="Galacean Effects">
</p>

<p align="center"><a href="README.md">English</a> | <a href="README.zh-CN.md">简体中文</a></p>

用于预览 **Galacean Effects** 动效场景的 [QuickLook](https://github.com/QL-Win/QuickLook) 插件。面板基于 WebView2 与 `@galacean/effects` 2.11.2 浏览器运行时，支持编辑器「发布」生成的场景 JSON（同级 `images/`、`downgrade/`、`media/`、`bins/` 资源目录）以及「导出 Web 产物」的 ZIP 压缩包，并提供播放控制、场景信息与中英双语界面。在线介绍页：https://yancongya.github.io/QuickLook.Plugin.GalaceanEffectsViewer/ —— [下载最新 Release](https://github.com/yancongya/QuickLook.Plugin.GalaceanEffectsViewer/releases/latest) 或从源码构建。

## 相关仓库

| 仓库 | 说明 |
| --- | --- |
| [quicklook-workspace](https://github.com/yancongya/quicklook-workspace) | 总管仓库：统一管理 QuickLook 插件族的脚本、清单和构建投放 |
| [quicklook-plugin-ship](https://github.com/yancongya/quicklook-plugin-ship) | 插件族开发与发布规范（Agent Skill）：打包、Release 说明、CI、宿主冒烟测试 |
| [QuickLook.Plugin.SvgaViewer](https://github.com/yancongya/QuickLook.Plugin.SvgaViewer) | SVGA 动画预览插件 |
| [QuickLook.Plugin.PagViewer](https://github.com/yancongya/QuickLook.Plugin.PagViewer) | PAG 动画预览插件 |
| [QuickLook.Plugin.AlphaVideoViewer](https://github.com/yancongya/QuickLook.Plugin.AlphaVideoViewer) | Alpha 透明视频预览插件 |
| [QuickLook.Plugin.PluginManager](https://github.com/yancongya/QuickLook.Plugin.PluginManager) | QuickLook 数据目录插件管理器 |
| [QuickLook](https://github.com/QL-Win/QuickLook) | QuickLook 官方宿主 |

## 功能特性

- **两种真实输入**：场景 `.json`（读取同目录资源）与 Web 导出 `.zip`（自动定位包内场景 JSON，按 ZIP 条目提供相对资源）；Priority 20，只在文件内容包含顶层 `playerVersion` 与 `compositions` 时接管
- **内置官方运行时**：随包提供 `@galacean/effects` 2.11.2 浏览器构建与 9 个官方插件（DOM Content、FFD、GUI、KTX2、Model、Multimedia、Orientation Transformer、Rich Text、Spine）
- **播放控制**：自动循环、播放/暂停、上一帧/下一帧、重播、进度条拖动、0.5× / 1× / 1.5× / 2× 倍速、音量滑块/静音/滚轮调音量、背景选择（默认 / 棋盘格 / 白色 / 黑色 / 自定义颜色）、填充模式（适应 / 裁剪 / 拉伸）与帧率上限（24 / 30 / 60）；界面骨架、配色和图标沿用同系列 PagViewer / SvgaViewer 的紧凑播放器风格（右上角 24px 图标栏 + 底部 32px 控制条）
- **文件结构面板**（`F`）：按合成 / 元素 / 图片 / 贴图 / 二进制 / 动画 / 材质 / 组件 / 着色器 / 几何体 / 字体 / Spine / 插件分类列出场景资源，支持搜索、表头排序、双击查看 JSON 详情与拖动左边缘调宽
- **文件信息与性能监控**（`L`）：合成名称、画布尺寸、时长、运行时/场景版本、来源类型、文件大小、图片数量与插件；显示 FPS（当前/平均/最低）、渲染耗时（当前/平均/最高，μs）与帧间隔（当前/平均/最高，ms），提供按时间轴分布的柱状图、悬停查看单帧耗时、复制统计摘要，浮窗可拖动与拖拽缩放
- **导出当前帧**：右上角保存按钮导出 PNG 到源文件旁；`Ctrl+C` 复制当前帧并为剪贴板写入 PNG 文件（支持按当前背景色合成）
- **画布交互**：`Ctrl+滚轮` 以 20%–500% 缩放，放大后拖拽平移，双击重置视图
- **原生 WPF 外壳**：离线加载旋转提示、适配 QuickLook 明暗主题、中英双语界面与拖拽窗口

## 界面预览

以下截图为 `Scripts/capture-screenshots.ps1` 驱动真实 WPF/WebView2 面板自动生成的实拍图（1000×700 逻辑视口、2× 输出，使用仓库内 `Samples/find-flower/flower.json`，含图片目录与 Spine 插件）。

| 播放与时间轴 | 文件信息与性能 |
| --- | --- |
| ![播放与时间轴](docs/assets/real-playback.zh.png) | ![文件信息与性能](docs/assets/real-info.zh.png) |
| ![文件结构](docs/assets/real-structure.zh.png) | ![播放选项](docs/assets/real-options.zh.png) |

## 安装

从 [最新 Release](https://github.com/yancongya/QuickLook.Plugin.GalaceanEffectsViewer/releases/latest) 下载 `QuickLook.Plugin.GalaceanEffectsViewer.qlplugin`：

1. 确保 QuickLook 正在运行
2. 选中下载的 `QuickLook.Plugin.GalaceanEffectsViewer.qlplugin` 文件，按空格键预览
3. 点击「安装 / Click here to install this plugin」交给官方安装器
4. 重启 QuickLook

## 使用方法

1. 在资源管理器中选中 Galacean Effects 场景 `.json`，或包含场景 JSON 与资源目录的 `.zip`
2. 按空格键；插件检测到 Galacean Effects 顶层字段后打开预览面板
3. 在面板中播放、跳转进度、逐帧查看、切换倍速/音量/填充模式/背景，或打开文件结构、信息与性能面板

| 操作 | 方式 |
| --- | --- |
| 播放 / 暂停 | `Space` 或播放按钮 |
| 从头重播 | `R` |
| 上一帧 / 下一帧 | `←` / `→` 或底部按钮 |
| 跳转 | 拖动或点击进度条 |
| 切换倍速 | 控制栏的 `1x` 按钮（0.5× / 1× / 1.5× / 2× 循环） |
| 音量 / 静音 | 底部音量按钮展开滑块；点击喇叭图标静音；滚轮调音量（±4%） |
| 文件结构面板 | `F` 或右上角列表按钮（搜索、表头排序、双击查看详情、拖动左边缘调宽） |
| 文件信息与性能监控 | `L` 或右上角信息按钮（悬停图表查看单帧耗时、复制摘要、拖动/缩放浮窗） |
| 保存当前帧 | 右上角保存按钮，PNG 写到源文件旁 |
| 复制当前帧 | `Ctrl+C`（同时把 PNG 文件写入剪贴板） |
| 切换背景 | 点击右上角背景按钮或按 `B` 循环默认 / 棋盘格 / 白色 / 黑色；长按背景按钮（或右键）打开完整色板（含自定义颜色） |
| 填充模式 / 帧率上限 / 循环 | 右上角选项按钮（适应 / 裁剪 / 拉伸；24 / 30 / 60；循环开关） |
| 缩放 / 平移画布 | `Ctrl+滚轮` 缩放、放大后拖拽平移、双击重置 |
| 关闭浮层 | `Esc` |
| 拖动窗口 | 按住顶部标题区域拖动 |

## 注意事项

- **路由边界**：只接管 `.json` 与 `.zip`；`.json` 必须包含顶层 `playerVersion` 与 `compositions` 字段，`.zip` 内必须存在满足同一条件的 JSON。普通 JSON、普通压缩包、目录、`.vfx` Studio 工程与其他扩展名不会被本插件接管
- **资源完整性**：场景 JSON 依赖同级的 `images/`、`downgrade/`、`media/`、`bins/` 等资源；单独复制 JSON 会加载失败，面板会显示错误详情与重试按钮
- **运行时与插件**：内置 `@galacean/effects` 2.11.2（MIT）；Spine 插件随包提供，但使用 Spine 导出的内容需要自行持有 Spine Editor 许可证
- **只读预览与导出**：插件不会修改场景 JSON、ZIP 或其资源目录；仅在校验后主动保存或复制当前帧时，在源文件旁生成 `{文件名}_{时间戳}.png`；WebView2 使用 `%TEMP%\GalaceanEffectsViewer_WebView2` 临时用户数据目录
- **未验证环境**：目前仅在 Windows 10/11 桌面版 QuickLook 4.x 与 WebView2 Runtime 环境验证；Microsoft Store 版 QuickLook 与其他系统未实测
- **界面语言**：跟随 QuickLook/系统 UI 语言自动切换中文或英文

## 系统要求

- Windows 10/11
- [QuickLook](https://github.com/QL-Win/QuickLook) 4.x
- [WebView2 Runtime](https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/)（Windows 10/11 通常已预装）

## 从源码构建

```powershell
dotnet build -c Release
powershell -ExecutionPolicy Bypass -File Scripts/build.ps1
```

产出 `QuickLook.Plugin.GalaceanEffectsViewer.qlplugin`。`Samples/` 中提供 `gradient.json` 与 `find-flower/flower.json` 两个手动预览样本。

自动化检查：

```powershell
# 生成真实面板截图
powershell -STA -ExecutionPolicy Bypass -File Scripts/capture-screenshots.ps1
# 只读校验截图尺寸、非空白与 README 表格引用
powershell -ExecutionPolicy Bypass -File Scripts/capture-screenshots.ps1 -Check
# 真实 QuickLook 宿主冒烟测试（需本机已安装并启动 QuickLook）
powershell -ExecutionPolicy Bypass -File Scripts/test-host.ps1
```

## 项目结构

```
├── Plugin.cs                           # IViewer 入口（Priority 20；JSON/ZIP 内容检测）
├── GalaceanSceneDetector.cs            # 顶层字段与 ZIP 内场景检测
├── GalaceanViewerPanel.xaml(.cs)       # WebView2 面板、虚拟主机与资源路由
├── Resources/Web/                      # 运行时、官方插件与 player.html 界面
├── Samples/                            # 手动测试用场景样本
├── Translations.config                 # 中英文翻译
├── Scripts/                            # build.ps1 / update-version.ps1 / capture-screenshots.ps1 / test-host.ps1
└── docs/assets/                        # README 图标与真实面板截图
```

## 反馈

有问题或建议请直接开 [Issue](https://github.com/yancongya/QuickLook.Plugin.GalaceanEffectsViewer/issues)，中文或 English 均可。

## 更新日志

见 [CHANGELOG.md](CHANGELOG.md)

## 版权与许可

- [QuickLook](https://github.com/QL-Win/QuickLook) by QL-Win
- [Galacean Effects](https://github.com/galacean/effects-runtime) by Galacean（MIT）
- 界面设计参考 QuickLook 官方插件与同系列 PagViewer / SvgaViewer
- License: [GPL-3.0](LICENSE)