import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
try {
  console.log(browser.version())
  for (const name of ['d3','jsx','plotly']) {
    const page=await browser.newPage()
    await page.route('**/*',route=>route.abort())
    await page.setContent('<div id="graph" style="width:450px;height:320px"></div>')
    await page.addScriptTag({path:name+'.js'})
    const result=await page.evaluate(async name=>{
      const graph=document.querySelector('#graph')
      const x=[0,1,2,3,4], y=[-.5,-1,null,1,.5]
      if(name==='d3'){
        const scale=lib.scaleLinear().domain([0,4]).range([0,450])
        const path=lib.line().defined(i=>y[i]!==null).x(i=>scale(x[i])).y(i=>160-y[i]*80)(x)
        return (path.match(/M/g)||[]).length
      }
      if(name==='jsx'){
        const board=lib.JSXGraph.initBoard('graph',{boundingbox:[-1,2,5,-2],showCopyright:false,showNavigation:false})
        const curve=board.create('curve',[x,y.map(v=>v??NaN)])
        const count=(curve.rendNode.getAttribute('d').match(/M/g)||[]).length
        lib.JSXGraph.freeBoard(board)
        return count
      }
      await lib.newPlot(graph,[{x,y,mode:'lines',connectgaps:false}],{},{staticPlot:true})
      const count=graph.querySelectorAll('.js-line').length
      lib.purge(graph)
      return count
    },name)
    console.log(name,result)
    assert.equal(result,2)
    await page.close()
  }
} finally { await browser.close() }
