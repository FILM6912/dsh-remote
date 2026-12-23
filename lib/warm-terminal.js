import path from 'node:path'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export function apply(ctx) {
  if (process.platform === 'win32') ctx.inject(['terminalController'], installWarmTerminal)
}

export function local(cwd) {
  if (!cwd || !/^[a-z]:[\\/]/i.test(cwd) || /(^|[\\/])remote-workspaces([\\/]|$)/i.test(cwd)) return false
  try {
    for (let dir = cwd; ; dir = path.dirname(dir)) {
      if (existsSync(path.join(dir, '.dsh-remote-meta.json'))) return false
      if (path.dirname(dir) === dir) return true
    }
  } catch { return false }
}

// All sizes come from Ultra Q200. No trailing newline or prompt on the temporary screen.
export function welcomeEnv(cols = 80, rows = 24) {
  const size = [200,160,132,100,76,64,54,48,40,32,24].find(w => (w === 200 ? 195 : w) < cols && Math.round(w * .515) <= rows)
  return { DSH_ULTRA: size ? fileURLToPath(new URL(`./ultra/Q${size}.ans`, import.meta.url)) : '' }
}

const init = `function global:Enable-Conda { $exe = Join-Path $env:LOCALAPPDATA 'miniconda3\\Scripts\\conda.exe'; if (!(Test-Path -LiteralPath $exe)) { throw 'Miniconda not found' }; $hook = & $exe shell.powershell hook | Out-String; if ($LASTEXITCODE -ne 0) { throw 'Conda initialization failed' }; Invoke-Expression $hook }`
const welcome = `& {
  $esc = [string][char]27
  $shown = $false
  $previousEncoding = [Console]::OutputEncoding
  try {
    if (!$env:DSH_ULTRA -or $env:TERM -eq 'dumb') { return }
    $art = [IO.File]::ReadAllText($env:DSH_ULTRA, [Text.Encoding]::UTF8) -replace '\\r?\\n', [Environment]::NewLine
    [Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
    $shown = $true
    [Console]::Write($esc + '[?1049h' + $esc + '[?25l' + $esc + '[2J' + $esc + '[H' + $art)
    [Console]::Out.Flush()
    Start-Sleep -Milliseconds 2000
  } catch {
    # A missing optional artwork must not prevent opening the shell.
  } finally {
    if ($shown) { [Console]::Write($esc + '[0m' + $esc + '[?25h' + $esc + '[?1049l') }
    if ($shown) { [Console]::OutputEncoding = $previousEncoding }
    Remove-Item Env:DSH_ULTRA -ErrorAction SilentlyContinue
  }
}`
export const shell = {
  name:'PowerShell', path:path.join(process.env.SystemRoot || 'C:\\Windows','System32','WindowsPowerShell','v1.0','powershell.exe'),
  args:['-NoLogo','-NoProfile','-NoExit','-Command',init+'; '+welcome]
}

export function installWarmTerminal(ctx) {
  const c = ctx.get('terminalController')
  if (process.platform !== 'win32' || !existsSync(shell.path) || typeof c?.spawn !== 'function') return
  const spawn = c.spawn
  // Start on demand: a pre-spawned shell would run the whole splash before adoption.
  async function launchTerminal(agent,owner,id,prepare,signal) {
    const launch = await prepare(signal)
    const info = launch.info
    if (info.origin === 'user' && /^remote ssh(?:\.cmd)?$/i.test(path.basename(info.shell.path || '')) && local(info.cwd)) {
      launch.argv = [shell.path, ...shell.args]
      info.shell = shell
      info.title = shell.name
      launch.env = {...launch.env, ...welcomeEnv(info.cols, info.rows)}
    }
    return spawn.call(this,agent,owner,id,async()=>launch,signal)
  }
  ctx.effect(()=>{
    c.spawn = launchTerminal
    return ()=>{ if (c.spawn === launchTerminal) c.spawn = spawn }
  })
}
