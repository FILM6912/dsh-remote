import path from 'node:path'
import { existsSync, statSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import banner from './terminal-banner.cjs'
export function apply(ctx) {
  if (process.platform === 'win32') ctx.inject(['terminalController'], installWarmTerminal)
}

// Restricted to the rc.4 controller: no public PTY adoption API exists.
export function local(cwd) {
  if (!cwd || !/^[a-z]:[\\/]/i.test(cwd) || /(^|[\\/])remote-workspaces([\\/]|$)/i.test(cwd)) return false
  try {
    for (let dir = cwd; ; dir = path.dirname(dir)) {
      if (existsSync(path.join(dir, '.dsh-remote-meta.json'))) return false
      if (path.dirname(dir) === dir) return true
    }
  } catch { return false }
}
const init = `function global:Enable-Conda { $exe = Join-Path $env:LOCALAPPDATA 'miniconda3\\Scripts\\conda.exe'; if (!(Test-Path -LiteralPath $exe)) { throw 'Miniconda not found' }; $hook = & $exe shell.powershell hook | Out-String; if ($LASTEXITCODE -ne 0) { throw 'Conda initialization failed' }; Invoke-Expression $hook }`
const welcome = `if ($env:DSH_WELCOME) { [Console]::Write($env:DSH_WELCOME); Remove-Item Env:DSH_WELCOME }; `
const logo = cols => banner(null, {TERM:'xterm-256color', ...process.env}, cols)
export const shell = {name:'PowerShell', path:path.join(process.env.SystemRoot || 'C:\\Windows','System32','WindowsPowerShell','v1.0','powershell.exe'), args:['-NoLogo','-NoProfile','-NoExit','-Command',welcome+init]}
export function installWarmTerminal(ctx) {
  const c = ctx.get('terminalController')
  if (process.platform !== 'win32' || !existsSync(shell.path)) return
  const base = {spawn:c.spawn, environment:c.environment, shells:c.shells}
  if (!c?.lifetime?.signal || !c.config || ![...Object.values(base),c.owner,c.execution].every(f=>typeof f==='function')) return
  const auto = p => typeof p==='string' && /^remote ssh(?:\.cmd)?$/i.test(path.basename(p))
  let spare, stopped=false
  const warn = e=>ctx.get('logger')?.warn('Warm terminal: '+e.message)
  function detach(s) {
    if (spare===s) spare=undefined
    clearTimeout(s.timer)
    s.life.removeEventListener('abort',s.drop)
  }
  function discard(s) {
    if (!s || spare!==s) return
    detach(s)
    s.abort.abort()
    return s.ready.then(t=>t?.dispose()).catch(warn)
  }
  function reserve(agent,cwd,cols=100,rows=30) {
    if (stopped || !auto(c.config.shell?.path) || !local(cwd) || !agent.ctx) return
    if (spare?.agent===agent && spare.cwd===cwd) return
    const owner=c.owner(agent), life=owner.lifetime.signal
    if (life.aborted || owner.terminals.size+owner.pending.size>=c.config.maxTerminals) return
    const stat=statSync(cwd,{bigint:true})
    if (!stat.isDirectory()) return
    discard(spare)
    const s=spare={agent,cwd,life,stat,abort:new AbortController()}
    const id=randomUUID()
    const launch={argv:[shell.path,...shell.args],env:{DSH_SESSION_ID:agent.id},info:{id,shell,title:shell.name,cwd,cols,rows,state:'running',exitCode:null,origin:'user',control:'user'}}
    launch.env.DSH_WELCOME=logo(cols)
    s.drop=()=>discard(s)
    s.timer=setTimeout(s.drop,180000); s.timer.unref()
    life.addEventListener('abort',s.drop,{once:true})
    s.ready=base.spawn.call(c,agent,owner,id,async()=>launch,AbortSignal.any([life,c.lifetime.signal,s.abort.signal])).catch(e=>{detach(s);if(!s.abort.signal.aborted)warn(e)})
  }
  function schedule(agent,cwd,cols,rows) {
    setImmediate(()=>{try{reserve(agent,cwd,cols,rows)}catch(e){warn(e)}})
  }
  const hooks={
    environment(agent,signal){const result=base.environment.call(this,agent,signal);schedule(agent,result.cwd);return result},
    shells(agent,signal){const result=base.shells.call(this,agent,signal);try{schedule(agent,base.environment.call(this,agent,signal).cwd)}catch{}return result},
    async spawn(agent,owner,id,prepare,signal){
      // Keep original shell selection, policy checks and workingDirectory.ensure.
      const launch=await prepare(signal), info=launch.info
      const cold=()=>base.spawn.call(this,agent,owner,id,async()=>launch,signal)
      if(stopped || info.origin!=='user' || !auto(info.shell.path) || !local(info.cwd)) return cold()
      const {cwd,cols,rows}=info
      launch.argv=[shell.path,...shell.args];info.shell=shell;info.title=shell.name
      launch.env={...launch.env,DSH_WELCOME:logo(cols)}
      const s=spare
      try {
        if(s?.agent===agent && s.cwd===cwd){
          detach(s)
          const t=await s.ready
          if(t){
            try {
              const st=statSync(cwd,{bigint:true})
              if(!stopped && !t.exited && t.info.state==='running' && st.ino===s.stat.ino && st.dev===s.stat.dev && local(cwd) && logo(t.info.cols)===launch.env.DSH_WELCOME){
                if(cols!==t.info.cols || rows!==t.info.rows){await t.handle.resize(cols,rows);t.screen.resize(cols,rows)}
                signal.throwIfAborted()
                if(!t.exited){t.info=info;return t}
              }
            } catch(e){if(!signal.aborted)warn(e)}
            await t.dispose()
          }
        }
        signal.throwIfAborted()
        return await cold()
      } finally {if(!signal.aborted)schedule(agent,cwd,cols,rows)}
    }
  }
  ctx.effect(()=>{
    Object.assign(c,hooks)
    return ()=>{stopped=true;for(const k of Object.keys(hooks))if(c[k]===hooks[k])c[k]=base[k];return discard(spare)}
  })
}
