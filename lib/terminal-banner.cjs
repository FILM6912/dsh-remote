// 28 x 26 sample of the supplied FILM6912 artwork. Two pixels per cell.
const pixels = require('./film6912.json')
const rgb = hex => hex.match(/../g).map(s => parseInt(s,16)).join(';')
const reset = '\x1b[0m'
function render(color) {
  const lines = []
  for (let y=0; y<pixels.length; y+=2) {
    let row = ' '
    pixels[y].forEach((top,x) => {
      const bottom = pixels[y+1][x]
      if (!top && !bottom) { row += ' '; return }
      if (!color) { row += top && bottom ? '█' : top ? '▀' : '▄'; return }
      const bg = top && bottom ? ';48;2;'+rgb(bottom) : ''
      row += '\x1b[38;2;'+rgb(top || bottom)+bg+'m'+(top ? '▀' : '▄')+reset
    })
    lines.push(row.trimEnd())
  }
  lines.push('           '+(color ? '\x1b[96;1mFILM\x1b[91m6912'+reset : 'FILM6912'))
  return '\r\n'+lines.join('\r\n')+'\r\n\r\n'
}
const full = render(true), plain = render(false)
module.exports = function connectionBanner(_target, env=process.env, terminalColumns) {
  const width = Number(terminalColumns || env.COLUMNS) || 80
  if (width < 9) return ''
  if (width < 30 || env.TERM === 'dumb') return '\r\nFILM6912\r\n\r\n'
  return env.NO_COLOR === undefined && env.TERM ? full : plain
}
