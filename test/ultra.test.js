import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import * as warm from '../lib/warm-terminal.js'

test('Ultra uses Q200 quadrants and fits the viewport', () => {
  for (const [w,h] of [[52,22],[80,24],[100,30],[150,75],[42,16],[200,103]]) {
    const env = warm.welcomeEnv(w,h)
    if (w===200) assert.ok(env.DSH_ULTRA.endsWith('Q200.ans'))
    const art = readFileSync(env.DSH_ULTRA,'utf8')
    assert.match(art,/;48;2;/)
    assert.match(art,/[\u2596-\u259f]/)
    assert.doesNotMatch(art,/[\ufffd?]/)
    const rows = art.replace(/\x1b\[[0-9;]+m/g,'').split(/\r?\n/)
    assert.ok(rows.length <= h && rows.every(r=>r.length<w))
  }
})

test('PowerShell clears after two seconds and runs next command',{skip:process.platform!=='win32'},()=>{
  const args=warm.shell.args.at(-1)
  const r=spawnSync(warm.shell.path,['-NoLogo','-NoProfile','-Command',`$sw=[Diagnostics.Stopwatch]::StartNew(); ${args}; [Console]::Write('READY:'+ $sw.ElapsedMilliseconds)`],{encoding:'utf8',env:{...process.env,...warm.welcomeEnv(52,22)},timeout:8000})
  assert.equal(r.status,0,r.stderr)
  assert.equal(r.stderr,'')
  assert.ok(r.stdout.includes(readFileSync(warm.welcomeEnv(52,22).DSH_ULTRA,'utf8')) && r.stdout.includes('\x1b[?1049lREADY:'))
  const elapsed=Number(r.stdout.split('READY:').at(-1))
  assert.ok(elapsed>=1980 && elapsed<3300, String(elapsed))
})
