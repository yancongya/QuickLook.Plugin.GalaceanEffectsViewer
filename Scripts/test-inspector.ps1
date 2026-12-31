param(
    [string]$BundleBin = '',
    [string]$OutDir = ''
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName PresentationFramework, PresentationCore, WindowsBase, System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$repoRoot = Split-Path -Parent $PSScriptRoot
$workspace = Split-Path -Parent $repoRoot
$binDir = Join-Path $repoRoot 'bin\Release'
$assemblyName = 'QuickLook.Plugin.GalaceanEffectsViewer'
if ($BundleBin) {
    $binDir = (Resolve-Path -LiteralPath $BundleBin).Path
    $assemblyName = 'QuickLook.Plugin.MotionViewer'
}
if ([string]::IsNullOrWhiteSpace($OutDir)) {
    $OutDir = Join-Path $workspace ("scratch\layer-inspector\ge-" + [DateTime]::Now.ToString('yyyyMMdd-HHmmss'))
}
New-Item -ItemType Directory -Path $OutDir -Force | Out-Null
$OutDir = (Resolve-Path -LiteralPath $OutDir).Path
$workDir = Join-Path $OutDir 'fixtures'
New-Item -ItemType Directory -Path $workDir -Force | Out-Null
$samplePath = Join-Path $workDir 'find-flower-work.zip'
Copy-Item -LiteralPath (Join-Path $repoRoot 'Samples\find-flower.zip') -Destination $samplePath -Force
Write-Host "GE inspector test bin: $binDir"
Write-Host "GE inspector test sample: $samplePath"

$script:passCount = 0
function Assert-True([bool]$Condition, [string]$Label) {
    if (-not $Condition) { throw "ASSERT FAILED: $Label" }
    $script:passCount++; Write-Host "PASS $Label"
}
function Assert-Equal($Actual, $Expected, [string]$Label) {
    if ("$Actual" -ne "$Expected") { throw "ASSERT FAILED: $Label (expected '$Expected', got '$Actual')" }
    $script:passCount++; Write-Host "PASS $Label"
}
foreach ($dll in 'QuickLook.Common', 'Microsoft.Web.WebView2.Core', 'Microsoft.Web.WebView2.Wpf', $assemblyName) {
    [Reflection.Assembly]::LoadFrom((Join-Path $binDir "$dll.dll")) | Out-Null
}
$script:wv = $null; $script:win = $null; $script:plugin = $null
function Wait-Motion([scriptblock]$Condition, [int]$TimeoutSec = 20) {
    $timer = [Diagnostics.Stopwatch]::StartNew()
    while (-not (& $Condition)) {
        if ($timer.Elapsed.TotalSeconds -gt $TimeoutSec) { throw "Timeout waiting for condition" }
        [Windows.Forms.Application]::DoEvents(); Start-Sleep -Milliseconds 25
    }
}
function Invoke-Js([string]$Js) {
    $pending = $script:wv.CoreWebView2.ExecuteScriptAsync($Js)
    Wait-Motion { $pending.IsCompleted }
    return $pending.Result
}
function JsBool([string]$Expr) { return ((Invoke-Js $Expr) -eq 'true') }
function JsVal([string]$Expr) {
    $raw = Invoke-Js $Expr
    if ($raw -eq 'null' -or $raw -eq 'undefined') { return $null }
    return ($raw | ConvertFrom-Json)
}
function Save-Shot([string]$Name) {
    $path = Join-Path $OutDir $Name
    $fs = [IO.File]::Open($path, [IO.FileMode]::Create, [IO.FileAccess]::Write, [IO.FileShare]::ReadWrite)
    try {
        $task = $script:wv.CoreWebView2.CapturePreviewAsync([Microsoft.Web.WebView2.Core.CoreWebView2CapturePreviewImageFormat]::Png, $fs)
        Wait-Motion { $task.IsCompleted } 15
        if ($task.IsFaulted) { throw "Capture failed: $Name" }
    } finally { $fs.Dispose() }
    Write-Host "SHOT $path"
}
$origTemp = $env:TEMP; $origTmp = $env:TMP
$tempSettings = Join-Path ([IO.Path]::GetTempPath()) ("mi-ge-" + [Guid]::NewGuid().ToString('N').Substring(0, 8))
$env:MOTIONVIEWER_SETTINGS_ROOT = $tempSettings
New-Item -ItemType Directory -Path $tempSettings -Force | Out-Null
$exitCode = 0
try {
    [Threading.Thread]::CurrentThread.CurrentUICulture = [Globalization.CultureInfo]::GetCultureInfo('zh-CN')
    [Threading.Thread]::CurrentThread.CurrentCulture = [Globalization.CultureInfo]::GetCultureInfo('zh-CN')
    $script:plugin = New-Object "$assemblyName.Plugin"
    if ($script:plugin.PSObject.Methods['Init']) { $script:plugin.Init() }
    $ctx = New-Object QuickLook.Common.Plugin.ContextObject
    if (-not $script:plugin.CanHandle($samplePath)) { throw "CanHandle false" }
    $script:plugin.Prepare($samplePath, $ctx)
    $script:plugin.View($samplePath, $ctx)
    $panel = $ctx.ViewerContent
    $script:wv = $panel.FindName('WebView')
    $script:win = New-Object System.Windows.Window
    $script:win.Width = 1000; $script:win.Height = 700
    $script:win.ShowInTaskbar = $false; $script:win.Left = -3000; $script:win.Top = -100; $script:win.ShowActivated = $false
    $script:win.Content = $panel; $script:win.Show()
    Wait-Motion { $script:wv.CoreWebView2 -and (Invoke-Js "!!window.__galacean && window.__galacean.getState().loaded && window.__galacean.getState().hasError === false") -eq 'true' } 35

    $init = JsVal "({ rows: document.querySelectorAll('.s-row[data-row-id]').length, hasInspector: !!window.__miStats, ge: window.__galacean.getState() })"
    Assert-True ($init.rows -eq 0 -and ($init.hasInspector -eq $false)) 'ge: inspector/previews not created while panel closed'
    Assert-Equal $init.ge.runtimeMapped 47 'ge: runtime nodes mapped to scene items'
    Assert-True ($init.ge.structureRows -eq 94 -and $init.ge.hasError -eq $false) 'ge: scene loaded without error'

    Invoke-Js "document.getElementById('btnStruct').click(); 'ok'" | Out-Null
    Wait-Motion { (JsBool "document.getElementById('structPanel').classList.contains('show') && document.querySelectorAll('.s-row[data-row-id]').length === 94") } 8
    Wait-Motion { (JsBool "window.__miStats().resourceCount >= 8 && window.__miStats().pending === 0 && window.__miStats().running === 0") } 20
    $opened = JsVal "({ rows: document.querySelectorAll('.s-row[data-row-id]').length, stats: window.__miStats() })"
    Assert-Equal $opened.rows 94 'ge: 94 structure rows built after opening panel'
    Assert-True ($opened.stats.resourceCount -ge 8) 'ge: texture/image resources indexed in panel'
    Invoke-Js "Array.from(document.querySelectorAll('.s-row[data-row-id]')).find(x => x.getAttribute('data-row-id') === 'item_1403').click(); 'ok'" | Out-Null
    Wait-Motion { (JsBool "document.querySelector('#structFooter .mi-preview-media')?.dataset.state === 'ready'") } 12
    Wait-Motion { (JsBool "window.__galaceanOverlay && window.__galaceanOverlay.stats().visible === true") } 5
    $layer = JsVal "({ stats: window.__miStats(), footer: document.getElementById('structFooter').innerText, actions: Array.from(document.querySelectorAll('#structFooter .mi-action')).map(x => x.getAttribute('data-mi-action')), overlay: window.__galaceanOverlay ? window.__galaceanOverlay.stats() : null, bounds: window.__galacean.boundsFor('item_1403') })"
    Assert-Equal $layer.stats.selectedId 'item_1403' 'ge: row click selects item'
    Assert-True ($layer.footer -match '原始素材|Original asset') 'ge: preview labels original asset'
    Assert-True ($layer.footer -match '1024') 'ge: preview shows texture dimensions'
    Assert-True (@($layer.actions) -contains 'locate' -and @($layer.actions) -contains 'isolate' -and @($layer.actions) -contains 'hide' -and @($layer.actions) -contains 'export') 'ge: locate/isolate/hide/export offered'
    Assert-True ($layer.bounds -ne $null -and $layer.bounds.width -gt 1 -and $layer.bounds.height -gt 1) 'ge: mapped layer exposes projected world bounds'
    Assert-True ($layer.overlay.visible -eq $true -and $layer.overlay.itemId -eq 'item_1403') 'ge: selected layer shows canvas selection box'
    Assert-True (([Math]::Abs([double]$layer.overlay.rect.left - [Math]::Round([double]$layer.bounds.left)) -le 1) -and ([Math]::Abs([double]$layer.overlay.rect.top - [Math]::Round([double]$layer.bounds.top)) -le 1)) 'ge: selection box aligns with projected bounds'
    Save-Shot 'ge-zh-layer.png'

    # Resources tab: dedup grid + reverse reference jump.
    Invoke-Js "document.querySelectorAll('.mi-tab')[1].click(); 'ok'" | Out-Null
    Start-Sleep -Milliseconds 200; [Windows.Forms.Application]::DoEvents()
    $res = JsVal "({ cells: Array.from(document.querySelectorAll('.mi-res-cell')).map(c => ({ name: c.querySelector('.mi-res-name')?.textContent, count: Number(c.querySelector('.mi-res-count')?.textContent || 0) })), stats: window.__miStats() })"
    Assert-True (@($res.cells).Count -ge 8) 'ge: resource grid lists deduplicated image assets'
    Assert-True (@($res.cells | Where-Object { $_.count -ge 1 }).Count -ge 8) 'ge: resource cells report references'
    Invoke-Js "document.querySelector('.mi-res-cell').click(); 'ok'" | Out-Null
    Wait-Motion { (JsBool "document.querySelector('#structFooter .mi-ref-btn') !== null") } 5
    $refCount = JsVal "document.querySelectorAll('#structFooter .mi-ref-btn').length"
    Assert-True ($refCount -ge 1) 'ge: resource footer exposes reverse-reference layers'
    Save-Shot 'ge-zh-resources.png'
    Invoke-Js "document.querySelector('#structFooter .mi-ref-btn').click(); 'ok'" | Out-Null
    Wait-Motion { (JsBool "window.__miStats().selectedId !== '' && window.__miStats().activeTab === 'layers'") } 5
    Assert-True ((JsVal "window.__miStats().selectedId") -ne '') 'ge: reference click jumps back to layer'

    # Multi select + hide/restore on mapped runtime items.
    $multi = JsVal @'
(() => {
  const rows = Array.from(document.querySelectorAll('.s-row[data-row-id]')).filter(r => r.dataset.rowId.indexOf('item_') === 0);
  const a = rows[0], b = rows[1];
  window.__galaceanInspector.clearSelection();
  a.click();
  b.dispatchEvent(new MouseEvent('click', { bubbles: true, ctrlKey: true }));
  return { stats: window.__miStats(), highlighted: document.querySelectorAll('.s-row.selected').length, ids: [a.dataset.rowId, b.dataset.rowId] };
})()
'@
    Assert-Equal $multi.stats.multiSelected $true 'ge: ctrl-click enables multi-select'
    Assert-Equal @($multi.stats.selectedIds).Count 2 'ge: two items selected'
    Assert-Equal $multi.highlighted 2 'ge: two rows highlighted'
    Invoke-Js "document.querySelector('#structFooter .mi-action[data-mi-action=hide]').click(); 'ok'" | Out-Null
    Wait-Motion { (JsBool "window.__galacean.getState().hidden >= 1") } 6
    $hiddenCount = JsVal "window.__galacean.getState().hidden"
    Assert-True ($hiddenCount -ge 1) 'ge: hide updates runtime visibility state'
    Assert-True ((JsVal "document.querySelector('#structFooter .mi-action[data-mi-action=hide]').textContent") -match '显示|Show') 'ge: hide label switches to show'
    Invoke-Js "document.querySelector('#structFooter .mi-action[data-mi-action=hide]').click(); 'ok'" | Out-Null
    Wait-Motion { (JsBool "window.__galacean.getState().hidden === 0") } 6
    Assert-Equal (JsVal "window.__galacean.getState().hidden") 0 'ge: show restores hidden items'

    # Isolate + exit on a mapped item.
    Invoke-Js "window.__galaceanInspector.clearSelection(); Array.from(document.querySelectorAll('.s-row[data-row-id]')).find(x => x.getAttribute('data-row-id') === 'item_1403').click(); 'ok'" | Out-Null
    Invoke-Js "document.querySelector('#structFooter .mi-action[data-mi-action=isolate]').click(); 'ok'" | Out-Null
    Wait-Motion { (JsBool "window.__galacean.getState().solo !== ''") } 6
    $solo = JsVal "({ state: window.__galacean.getState(), text: document.querySelector('#structFooter .mi-action[data-mi-action=isolate]').textContent })"
    Assert-True ($solo.state.solo -ne '') 'ge: isolate records solo item'
    Assert-True ($solo.text -match '退出独显|Exit isolate') 'ge: isolate label switches to exit'
    Save-Shot 'ge-zh-isolate.png'
    Invoke-Js "document.querySelector('#structFooter .mi-action[data-mi-action=isolate]').click(); 'ok'" | Out-Null
    Wait-Motion { (JsBool "window.__galacean.getState().solo === ''") } 6
    Assert-Equal (JsVal "window.__galacean.getState().solo") '' 'ge: exit isolate clears solo'

    # Canvas reverse picking, drag suppression, and selection box visibility.
    $pick = JsVal @'
(() => {
  const id = 'item_1403';
  window.__galaceanInspector.select(id);
  const b = window.__galacean.boundsFor(id);
  const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
  const pick = window.__galacean.pickAt(cx, cy);
  const canvas = document.querySelector('#stage canvas');
  canvas.dispatchEvent(new MouseEvent('click', { clientX: cx, clientY: cy, bubbles: true }));
  return { pick, selected: window.__miStats().selectedId, outside: window.__galacean.pickAt(0, 0) };
})()
'@
    Assert-True ($pick.pick -ne $null -and $pick.pick.id -ne '') 'ge: hitTest picks a mapped visible layer under canvas point'
    Assert-Equal $pick.selected $pick.pick.id 'ge: canvas click selects the picked layer'
    Assert-True ($pick.outside -eq $null) 'ge: pick outside canvas returns null'

    $drag = JsVal @'
(() => {
  const before = window.__miStats().selectedId;
  const canvas = document.querySelector('#stage canvas');
  const r = canvas.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  canvas.dispatchEvent(new MouseEvent('mousedown', { button: 0, clientX: cx, clientY: cy, bubbles: true, cancelable: true }));
  document.dispatchEvent(new MouseEvent('mousemove', { clientX: cx + 40, clientY: cy + 20, bubbles: true }));
  document.dispatchEvent(new MouseEvent('mouseup', { clientX: cx + 40, clientY: cy + 20, bubbles: true }));
  canvas.dispatchEvent(new MouseEvent('click', { clientX: cx + 40, clientY: cy + 20, bubbles: true }));
  const after = window.__miStats().selectedId;
  canvas.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
  return { before, after };
})()
'@
    Assert-Equal $drag.after $drag.before 'ge: drag pan does not change canvas picking selection'

    $hidePick = JsVal @'
(() => {
  window.__galaceanInspector.select('item_1403');
  const b = window.__galacean.boundsFor('item_1403');
  const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
  document.querySelector('#structFooter .mi-action[data-mi-action=hide]').click();
  return { cx, cy, hidden: window.__galacean.getState().hidden, bounds: window.__galacean.boundsFor('item_1403') };
})()
'@
    Assert-True ($hidePick.hidden -ge 1 -and $hidePick.bounds -eq $null) 'ge: hidden layer no longer reports bounds'
    Wait-Motion { (JsBool "window.__galaceanOverlay.stats().visible === false") } 5
    Assert-True (JsBool "window.__galaceanOverlay.stats().visible === false") 'ge: hidden selected layer hides selection box'
    $pickHidden = JsVal "window.__galacean.pickAt($($hidePick.cx), $($hidePick.cy))"
    Assert-True ($pickHidden -eq $null -or $pickHidden.id -ne 'item_1403') 'ge: hidden layer excluded from canvas picking'
    Invoke-Js "document.querySelector('#structFooter .mi-action[data-mi-action=hide]').click(); 'ok'" | Out-Null
    Wait-Motion { (JsBool "window.__galacean.getState().hidden === 0 && window.__galaceanOverlay.stats().visible === true") } 6
    Assert-True (JsBool "window.__galaceanOverlay.stats().visible === true") 'ge: restoring layer brings selection box back'
    Invoke-Js "window.__galaceanInspector.clearSelection(); 'ok'" | Out-Null
    Wait-Motion { (JsBool "window.__galaceanOverlay.stats().visible === false") } 5
    Assert-True (JsBool "window.__galaceanOverlay.stats().visible === false") 'ge: clearing selection hides the selection box'

    # Locate action executes and keeps runtime valid.
    $locate = JsVal @'
(() => {
  const r = Array.from(document.querySelectorAll('.s-row[data-row-id]')).find(x => x.getAttribute('data-row-id') === 'item_1403');
  window.__galaceanInspector.clearSelection();
  r.click();
  const btn = document.querySelector('#structFooter .mi-action[data-mi-action=locate]');
  if (!btn) return { ok: false };
  btn.click();
  const st = window.__galacean.getState();
  return { ok: true, loaded: st.loaded, hasError: st.hasError };
})()
'@
    Assert-True ($locate.ok -and $locate.loaded -and ($locate.hasError -eq $false)) 'ge: locate executes without runtime error'

    # Export raw asset: saved next to source with timestamp, never overwrites source.
    $hashBefore = (Get-FileHash -LiteralPath $samplePath -Algorithm SHA256).Hash
    $pngBefore = @(Get-ChildItem -LiteralPath $workDir -Filter '*_asset_*.png' -File -ErrorAction SilentlyContinue).Count
    Invoke-Js "document.querySelector('#structFooter .mi-action[data-mi-action=export]').click(); 'ok'" | Out-Null
    Wait-Motion { @(Get-ChildItem -LiteralPath $workDir -Filter '*_asset_*.png' -File -ErrorAction SilentlyContinue).Count -gt $pngBefore } 15
    $exported = @(Get-ChildItem -LiteralPath $workDir -Filter '*_asset_*.png' -File | Sort-Object LastWriteTime -Descending)
    Assert-True ($exported.Count -ge 1) 'ge: export writes a PNG asset next to source'
    Assert-True ($exported[0].Length -gt 1000) 'ge: exported asset contains PNG bytes'
    $hashAfter = (Get-FileHash -LiteralPath $samplePath -Algorithm SHA256).Hash
    Assert-Equal $hashAfter $hashBefore 'ge: export does not overwrite source file'

    # Esc clears selection but keeps panel open.
    Invoke-Js "window.__galaceanInspector.clearSelection(); Array.from(document.querySelectorAll('.s-row[data-row-id]')).find(x => x.getAttribute('data-row-id') === 'item_1403').click(); 'ok'" | Out-Null
    Invoke-Js "document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })); 'ok'" | Out-Null
    Wait-Motion { (JsBool "window.__miStats().selectedId === '' && document.getElementById('structPanel').classList.contains('show')") } 5
    Assert-Equal (JsVal "window.__miStats().selectedId") '' 'ge: Esc clears selection'
    Assert-True (JsBool "document.getElementById('structPanel').classList.contains('show')") 'ge: Esc keeps inspector panel open'
    Save-Shot 'ge-zh-final.png'
} catch {
    Write-Host "FAIL $($_.Exception.Message)"
    try { if ($script:wv) { Save-Shot 'failure.png' } } catch {}
    $exitCode = 1
} finally {
    if ($script:win) { try { $script:win.Close() } catch {} }
    if ($script:plugin) { try { $script:plugin.Cleanup() } catch {} }
    $env:TEMP = $origTemp; $env:TMP = $origTmp
    try { Remove-Item -LiteralPath $tempSettings -Recurse -Force -ErrorAction SilentlyContinue } catch {}
}
Write-Host "TOTAL pass=$($script:passCount) fail=$(if ($exitCode -eq 0) { 0 } else { 1 })"
exit $exitCode
