# Changelog

## [1.1.0] - 2026-12-31

### Added
- Added the F-key file structure / layer inspector backed by shared `motion-inspector` to browse compositions, elements, images, textures, materials and components by category

### Changed
- Updated shared MotionCore snapshot (shell, layout, UI, interactions and layer inspector modules) so toolbar exclusivity, background controls and performance panels stay aligned with the player family
- Replaced Windows icon font glyphs with inline SVG icons

### Documentation & CI
- Unified plugin navigation links across READMEs and landing pages, added stable in-panel scrolling for long usage tabs, and provisioned FFmpeg in CI for showcase video validation

# Changelog

## [1.0.0] - 2026-12-30

### Added
- QuickLook plugin for previewing Galacean Effects scenes from scene `.json` (with sibling asset folders) and Web-exported `.zip` packages
- Content-based detection of Galacean Effects JSON via top-level `playerVersion` and `compositions` fields, including scene lookup inside ZIP archives
- WebView2 player panel with bundled `@galacean/effects` 2.11.2 runtime and 9 official plugins (DOM Content, FFD, GUI, KTX2, Model, Multimedia, Orientation Transformer, Rich Text, Spine)
- Play/pause, previous/next frame, seek bar, speed cycle (0.5× / 1× / 1.5× / 2×), loop toggle, volume slider / mute / wheel volume, background picker (click cycles default / checkerboard / white / black; long-press opens the full palette with custom color), fit modes (fit / crop / stretch), max FPS (24 / 30 / 60), and keyboard shortcuts
- Compact player UI aligned with the PagViewer / SvgaViewer family (24px top-right MDL2 icon bar, 32px bottom control bar, flat `#202020` palette, compact panels)
- File info & performance overlay: scene metadata plus live FPS, render time, frame interval, timeline chart with hover readout, copy summary, drag and resize support
- File structure panel with search, column sorting, double-click JSON details, and resizable left edge
- PNG export and `Ctrl+C` frame copy routed through the WPF host, plus `Ctrl+wheel` zoom, drag pan, and double-click reset
- Volume control bridge for the bundled runtime AudioContext audio path
- Virtual `https://galacean.local/` host serving app assets and scene files or ZIP entries with path traversal protection
- QuickLook dark/light theme adaptation and Chinese/English localization
- `Scripts/capture-screenshots.ps1` real-panel screenshot generator with read-only `-Check` validation
- `Scripts/test-host.ps1` real QuickLook host smoke test