# Quick packaging script (run from project root)
$ErrorActionPreference = "Stop"

Remove-Item QuickLook.Plugin.GalaceanEffectsViewer.qlplugin -ErrorAction SilentlyContinue

$files = Get-ChildItem -Path bin/Release -Exclude "*.pdb", "*.xml"
Compress-Archive -Path $files -DestinationPath "QuickLook.Plugin.GalaceanEffectsViewer.zip"
Move-Item "QuickLook.Plugin.GalaceanEffectsViewer.zip" "QuickLook.Plugin.GalaceanEffectsViewer.qlplugin"

Write-Host "Done: QuickLook.Plugin.GalaceanEffectsViewer.qlplugin" -ForegroundColor Green