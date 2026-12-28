import type { Definition, Row } from './contracts'
import { catalogue } from '../simulations/catalogue'

export function difference(a?: string, b?: string) {
  if (!a?.trim() || !b?.trim()) return ''
  const n = Number(b) - Number(a)
  if (!Number.isFinite(n) || !n) return ''
  return (n > 0 ? '+' : '') + Number(n.toPrecision(6))
}
function escape(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
export function report(
  def: Definition,
  rows: Row[],
  conclusion: string,
  pair: number[],
  notebook?: { title: string; hypothesis: string; notes: string },
) {
  const lab = catalogue.find((l) => l.id === def.id)
  const name = escape(lab?.title ?? def.id)
  const [a, b] = pair.map((i) => rows[i])
  const changes =
    a && b
      ? Array.from(new Set([...Object.keys(a.cells), ...Object.keys(b.cells)])).filter(
          (k) => a.cells[k] !== b.cells[k],
        )
      : []
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
 <title>${name} · Lab report · Mukera Labs</title>
 <style>
 body{margin:auto;max-width:760px;padding:28px;font:16px/1.5 system-ui;color:#163b37;overflow-wrap:anywhere}
 header{border-top:5px solid #157963;padding-top:14px}
 h1,h2,h3{line-height:1.2;break-after:avoid}
 small{color:#42615e}table{width:100%;border-collapse:collapse;text-align:left;table-layout:fixed;font-size:14px}
 th,td{border-bottom:1px solid #cddfd9;padding:7px}th{background:#eff8f6}tr{break-inside:avoid}
 blockquote{margin:12px 0;padding:12px 18px;border-left:4px solid #22806d;background:#f3faf7;white-space:pre-wrap}
 @media screen and (max-width:520px){body{padding:16px}thead{display:none}tr{display:flex;flex-wrap:wrap;margin-bottom:10px}th{flex-basis:100%;text-align:left}td{flex:1;min-width:0}td[data-label]::before{content:attr(data-label);display:block;font-size:12px;color:#42615e}}
 @media screen and (prefers-color-scheme:dark){
 html{color-scheme:dark;background:#0d191c}body{color:#e3f2ed}small,td[data-label]::before{color:#b3ccc7}
 th,td{border-color:#36504e}th,blockquote{background:#1b3235}header,blockquote{border-color:#59cfac}
 }
 @media print{body{padding:0}article{break-inside:avoid}}
 </style><header>Mukera Labs · ${escape(def.activity)} · ${new Date().toISOString().slice(0, 10)}<h1>${name}</h1>
 <small>${escape(def.id)} · Model ${escape(def.version)} · ${rows.length} observations</small></header>
 <p>${escape(lab?.objective ?? def.guide.title)}</p>
 ${notebook ? '<h2>' + escape(notebook.title) + '</h2><h3>Hypothesis</h3><blockquote>' + escape(notebook.hypothesis) + '</blockquote><h3>Notebook</h3><blockquote>' + escape(notebook.notes) + '</blockquote>' : ''}
 <h2>Investigation</h2><p>${escape(def.guide.predict)}</p>
 ${
   a && b
     ? `<h2>Comparison</h2><p>Trial ${pair[0] + 1} → Trial ${pair[1] + 1}. Changes use the displayed readings.</p>
 ${changes.length ? `<table><thead><tr><th>Reading</th><th>Trial ${pair[0] + 1}</th><th>Trial ${pair[1] + 1}</th><th>Change</th></tr></thead><tbody>${changes.map((k) => `<tr><th>${escape(k)}</th><td data-label="Trial ${pair[0] + 1}">${escape(a.cells[k] ?? '—')}</td><td data-label="Trial ${pair[1] + 1}">${escape(b.cells[k] ?? '—')}</td><td data-label="Change">${difference(a.cells[k], b.cells[k]) || '—'}</td></tr>`).join('')}</tbody></table>` : 'All displayed readings match.'}`
     : ''
 }
 <h2>Conclusion</h2><p>${escape(def.guide.conclude)}</p><blockquote>${escape(conclusion.trim() || 'No conclusion entered.')}</blockquote>
 <h2>Observations</h2>${rows
   .map(
     (
       r,
       i,
     ) => `<article><h3>Trial ${i + 1} · ${r.mode === 'experiment' ? 'Experiment ' + r.attempt : 'Explore'}</h3>
 ${r.note ? `<blockquote>${escape(r.note)}</blockquote>` : ''}
 ${r.mode === 'experiment' ? '<p>' + escape(r.stage) + '</p>' : ''}
 <table><tbody>${Object.entries(r.cells)
   .map(([key, value]) => `<tr><th scope="row">${escape(key)}</th><td>${escape(value)}</td></tr>`)
   .join('')}</tbody></table></article>`,
   )
   .join('')}
 <h2>Model and source</h2><p>${escape(def.notes)}</p><p>${escape(def.source)}</p></html>`
}
export function downloadReport(def: Definition, rows: Row[], conclusion: string, pair: number[]) {
  const file = new Blob([report(def, rows, conclusion, pair)], { type: 'text/html;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = def.id + '-report.html'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
