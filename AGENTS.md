# AGENTS.md

## Build Commands

```powershell
# Build + package
powershell -ExecutionPolicy Bypass -File Scripts/build.ps1

# Quick packaging from an existing bin\Release
powershell -ExecutionPolicy Bypass -File Scripts/pack-zip.ps1

# Real WebView2 panel screenshots + README table check
powershell -STA -ExecutionPolicy Bypass -File Scripts/capture-screenshots.ps1
powershell -ExecutionPolicy Bypass -File Scripts/capture-screenshots.ps1 -Check

# Real QuickLook host smoke test
powershell -ExecutionPolicy Bypass -File Scripts/test-host.ps1
```

## Project Overview

QuickLook plugin for previewing Galacean Effects scenes. Uses WebView2 + `@galacean/effects` 2.11.2 browser runtime for rendering.

## Key Files

- `Plugin.cs` — IViewer entry point (Priority 20), handles `.json` and `.zip` content detection
- `GalaceanSceneDetector.cs` — detects top-level `playerVersion` + `compositions`, searches ZIP entries for a scene JSON
- `GalaceanViewerPanel.xaml(.cs)` — WebView2 panel, virtual `https://galacean.local/` host, JSON/ZIP asset routing, theme/i18n bridge
- `Resources/Web/player.html` — player UI (HTML/CSS/JS)
- `Resources/Web/effects.min.js` + `plugin-*.min.js` — official Galacean Effects runtime and plugins

## Architecture

```
Plugin.cs (IViewer)
  └── GalaceanViewerPanel (WPF UserControl)
        └── WebView2 (virtual https://galacean.local/ host)
              └── player.html
                    └── effects.min.js + official plugins
```

## Conventions

- Target framework: .NET Framework 4.6.2
- Namespace: `QuickLook.Plugin.GalaceanEffectsViewer`
- XAML files at project root (not in subdirectories)
- Web assets in `Resources/Web/`
- `.ps1` files must stay UTF-8 with BOM and remain PowerShell 5.1 compatible
- Do not create git tags or bump versions for local testing; tags/versions belong to release only