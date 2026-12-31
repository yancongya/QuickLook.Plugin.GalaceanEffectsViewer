# QuickLook.Plugin.GalaceanEffectsViewer

<p align="center">
  <img src="docs/assets/galacean-effects-official.png" width="96" height="96" alt="Galacean Effects">
</p>

<p align="center"><a href="README.md">English</a> | <a href="README.zh-CN.md">简体中文</a></p>

A [QuickLook](https://github.com/QL-Win/QuickLook) plugin for previewing **Galacean Effects** scenes. The panel is built on WebView2 with the [`@galacean/effects`](https://github.com/galacean/effects-runtime) 2.11.2 browser runtime, supporting both editor “Publish” scene JSON (with sibling `images/`, `downgrade/`, `media/`, and `bins/` asset folders) and “Export Web” ZIP packages, with playback controls, a scene info panel, and a bilingual UI. Landing page: https://yancongya.github.io/QuickLook.Plugin.GalaceanEffectsViewer/ — [download the latest release](https://github.com/yancongya/QuickLook.Plugin.GalaceanEffectsViewer/releases/latest) or build from source.

## Related repositories

| Repository | Description |
| --- | --- |
| [quicklook-plugin-ship](https://github.com/yancongya/quicklook-plugin-ship) | Development and release guidelines (Agent Skill) for the plugin family |
| [QuickLook.Plugin.SvgaViewer](https://github.com/yancongya/QuickLook.Plugin.SvgaViewer) | SVGA animation preview plugin |
| [QuickLook.Plugin.PagViewer](https://github.com/yancongya/QuickLook.Plugin.PagViewer) | PAG animation preview plugin |
| [QuickLook.Plugin.AlphaVideoViewer](https://github.com/yancongya/QuickLook.Plugin.AlphaVideoViewer) | Alpha-channel transparent video preview plugin |
| [QuickLook.Plugin.MotionViewer](https://github.com/yancongya/QuickLook.Plugin.MotionViewer) | Aggregate preview plugin for PAG, SVGA, Alpha Video and Galacean Effects |
| [QuickLook.Plugin.PluginManager](https://github.com/yancongya/QuickLook.Plugin.PluginManager) | QuickLook data-folder plugin manager |
| [QuickLook](https://github.com/QL-Win/QuickLook) | QuickLook host application |

> Development and release work uses the global [quicklook-plugin-ship](https://github.com/yancongya/quicklook-plugin-ship) Agent Skill. Install it with `skilldo install --url https://github.com/yancongya/quicklook-plugin-ship` (or `skilldo track-local` for a local checkout); this repository does not bundle a copy.

## Features

- **Two real input types**: scene `.json` (served with its sibling asset folder) and Web-exported `.zip` (locates the scene JSON inside the archive and serves relative assets from ZIP entries); Priority 20, and only takes over when the file contains top-level `playerVersion` and `compositions`
- **Bundled official runtime**: ships the `@galacean/effects` 2.11.2 browser build and 9 official plugins (DOM Content, FFD, GUI, KTX2, Model, Multimedia, Orientation Transformer, Rich Text, Spine)
- **Playback controls**: automatic looping, play/pause, previous/next frame, restart, seek bar, 0.5× / 1× / 1.5× / 2× speed cycling, volume slider / mute / mouse-wheel volume, background picker (default / checkerboard / white / black / custom color), fit modes (fit / crop / stretch), and max FPS (24 / 30 / 60); layout, palette, and icons follow the compact player shell of the PagViewer / SvgaViewer family (24px top-right icon bar + 32px bottom control bar)
- **File structure panel** (`F`): lists compositions / items / images / textures / bins / animations / materials / components / shaders / geometries / fonts / Spine / plugins with search, column sorting, double-click JSON details, and a resizable left edge
- **Info & performance overlay** (`L`): composition name, canvas size, duration, runtime/scene version, source type, file size, image count, and plugins; live FPS (current/avg/min), render time (current/avg/max μs), and frame interval (current/avg/max ms), a timeline bar chart with per-frame hover readout, copy-summary action, plus drag and resize support
- **Frame export**: the top-right save button writes a PNG next to the source file; `Ctrl+C` copies the current frame as a PNG file to the clipboard (composited against the current background when opaque)
- **Canvas interaction**: `Ctrl+wheel` zoom (20%–500%), drag to pan while zoomed, double-click to reset
- **Native WPF shell**: offline spinning loading indicator, QuickLook dark/light theme support, bilingual Chinese/English UI, and drag-to-move window

## Screenshots

These images are real captures produced by `Scripts/capture-screenshots.ps1` driving the actual WPF/WebView2 panel (1000×700 CSS viewport at 2× output, using `Samples/find-flower/flower.json`, which includes an image folder and the Spine plugin). The demo video is produced by `Scripts/record-demo.ps1`: the Windows 11-style File Explorer is a UI mockup that selects `find-flower.zip`, presses Space to open the real preview as a centered floating window, switches to `gradient.json`, and closes with Space; the preview window frames are captured from the real plugin. It covers playback, frame stepping, info, file structure, playback options, background switching, and canvas zoom / drag-pan / double-click reset.

https://github.com/user-attachments/assets/e7e3b248-e0fc-4af2-8761-cbbeebec7bc0

| Playback & Timeline | Info & Performance |
| --- | --- |
| ![Playback & Timeline](docs/assets/real-playback.en.png) | ![Info & Performance](docs/assets/real-info.en.png) |
| ![File Structure](docs/assets/real-structure.en.png) | ![Playback Options](docs/assets/real-options.en.png) |

## Installation

Download `QuickLook.Plugin.GalaceanEffectsViewer.qlplugin` from the [latest release](https://github.com/yancongya/QuickLook.Plugin.GalaceanEffectsViewer/releases/latest):

1. Make sure QuickLook is running
2. Select the downloaded `QuickLook.Plugin.GalaceanEffectsViewer.qlplugin` file and press Space to preview it
3. Click “Click here to install this plugin” to hand it to the official installer
4. Restart QuickLook

## Usage

1. Select a Galacean Effects scene `.json`, or a `.zip` containing a scene JSON and its asset folders, in File Explorer
2. Press Space; once the plugin detects the top-level Galacean Effects fields, the preview panel opens
3. Play, seek, step frames, cycle speed/volume/fit mode/background, or open the file structure and info & performance overlays

| Action | How |
| --- | --- |
| Play / Pause | `Space` or the play button |
| Restart from beginning | `R` |
| Previous / next frame | `←` / `→` or the bottom buttons |
| Seek | Drag or click the progress bar |
| Cycle speed | The `1x` button (0.5× / 1× / 1.5× / 2× cycle) |
| Volume / mute | Bottom speaker button opens the slider; click the icon to mute; mouse wheel changes volume (±4%) |
| File structure panel | `F` or the top-right list button (search, column sort, double-click details, drag left edge to resize) |
| Info & performance overlay | `L` or the top-right info button (hover chart for per-frame render time, copy summary, drag/resize panel) |
| Save current frame | Top-right save button writes a PNG next to the source file |
| Copy current frame | `Ctrl+C` (writes a PNG file into the clipboard file list) |
| Cycle background | Click the top-right background button or press `B` to cycle default / checkerboard / white / black; long-press the button (or right-click) opens the full palette including custom color |
| Fit mode / max FPS / loop | Top-right options button (fit / crop / stretch; 24 / 30 / 60; loop toggle) |
| Zoom / pan canvas | `Ctrl+wheel` zoom, drag to pan when zoomed, double-click to reset |
| Close overlays | `Esc` |
| Move window | Drag the top title area |

## Notes and caveats

- **Routing boundaries**: only handles `.json` and `.zip`; a `.json` must contain top-level `playerVersion` and `compositions` fields, and a `.zip` must contain a JSON matching the same condition. Ordinary JSON, ordinary archives, folders, `.vfx` Studio projects, and other extensions are not handled
- **Asset completeness**: scene JSON depends on sibling `images/`, `downgrade/`, `media/`, and `bins/` assets; moving the JSON alone fails to load, and the panel shows the error detail and a retry button
- **Runtime and plugins**: bundles `@galacean/effects` 2.11.2 (MIT); the Spine plugin is included, but content exported from Spine requires your own Spine Editor license
- **Read-only preview & export**: the plugin never modifies the scene JSON, ZIP, or its asset folders; only an explicit save or copy action writes `{name}_{timestamp}.png` next to the source file. WebView2 uses `%TEMP%\GalaceanEffectsViewer_WebView2` as a temporary user data folder
- **Unverified environments**: only tested on Windows 10/11 desktop QuickLook 4.x with WebView2 Runtime; the Microsoft Store build of QuickLook and other systems are untested
- **UI language**: follows the QuickLook/system UI language to switch between Chinese and English

## Requirements

- Windows 10/11
- [QuickLook](https://github.com/QL-Win/QuickLook) 4.x
- [WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/) (usually preinstalled on Windows 10/11)

## Build from source

```powershell
dotnet build -c Release
powershell -ExecutionPolicy Bypass -File Scripts/build.ps1
```

The package is `QuickLook.Plugin.GalaceanEffectsViewer.qlplugin`. `Samples/` contains two manual preview samples: `gradient.json` and `find-flower/flower.json`.

Automated checks:

```powershell
# Generate real-panel screenshots
powershell -STA -ExecutionPolicy Bypass -File Scripts/capture-screenshots.ps1
# Read-only check of screenshot size, non-blank pixels, and README table references
powershell -ExecutionPolicy Bypass -File Scripts/capture-screenshots.ps1 -Check
# Real QuickLook host smoke test (requires QuickLook installed and running locally)
powershell -ExecutionPolicy Bypass -File Scripts/test-host.ps1
```

## Project structure

```
├── MotionCore/                         # Synced shared-core snapshot (manifest.json verified; do not edit by hand)
├── MotionModule.targets                # Module compile declaration shared by standalone and aggregate builds
├── Plugin.cs                           # Galacean Effects format module (.json/.zip content detection) and standalone entry (Priority 20)
├── GalaceanSceneDetector.cs            # Top-level field and in-ZIP scene detection
├── GalaceanViewerPanel.xaml(.cs)       # Galacean Effects playback adapter panel, virtual host and asset routing
├── Resources/Web/                      # Runtime, official plugins and player.html format adapter UI
├── Samples/                            # Manual preview samples
├── Translations.config                 # Chinese/English translations
├── Scripts/                            # build.ps1 / update-version.ps1 / capture-screenshots.ps1 / test-host.ps1
└── docs/assets/                        # README logo and real-panel screenshots
```

### Shared core and maintenance

This repository owns only the Galacean Effects format business: the `Format` in `Plugin.cs` handles the `.json` / `.zip` extensions and the standalone entry point (Priority 20), `GalaceanSceneDetector` performs top-level `playerVersion` / `compositions` and in-ZIP scene detection, and `GalaceanViewerPanel` plus `Resources/Web` own asset routing, playback adaptation and runtime assets.

The shared WPF shell, WebView2 lifecycle, message bridge, export, localization, common player controls, background interaction, performance sampling and shared web layout/interactions are maintained in the shared core inside the `quicklook-plugin-ship` Skill (`core/Shared`) and synchronized into this repository as the `MotionCore/` snapshot (with a `manifest.json` hash) by `sync-motion-core.py`. Do not edit `MotionCore/` by hand: change the shared core at its source, sync it, then verify and build both the standalone and aggregate plugins.

[QuickLook.Plugin.MotionViewer](https://github.com/yancongya/QuickLook.Plugin.MotionViewer) is the aggregate four-format preview plugin (Priority 101, with a format takeover menu) and reuses the same shared core and four format modules. In the aggregate workspace, `scripts/build-motion.ps1` first syncs the core snapshots automatically, then runs `sync-motion-modules.py` to copy the shared core and four format modules into the aggregate `QuickLook.Plugin.MotionViewer/` snapshot before building it, so shared-core fixes and format-business updates in this repository flow into the aggregate preview plugin on its next build. The standalone plugin keeps its own Priority and package and is released separately.

## Feedback

Please open an [issue](https://github.com/yancongya/QuickLook.Plugin.GalaceanEffectsViewer/issues) — Chinese or English is welcome.

## Changelog

See [CHANGELOG.md](CHANGELOG.md)

## Credits & License

- [QuickLook](https://github.com/QL-Win/QuickLook) by QL-Win
- [Galacean Effects](https://github.com/galacean/effects-runtime) by Galacean (MIT)
- UI design references official QuickLook plugins and the PagViewer / SvgaViewer family
- License: [GPL-3.0](LICENSE)