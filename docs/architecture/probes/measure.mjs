import { build } from "esbuild"
import { gzipSync } from "node:zlib"
import { writeFileSync } from "node:fs"

const cases = {
  shell: 'import {createRoot} from "react-dom/client"; import {BrowserRouter, Routes, Route} from "react-router"; import {createElement} from "react"; window.lib={createRoot,BrowserRouter,Routes,Route,createElement}',
  d3: 'import {scaleLinear} from "d3-scale"; import {line} from "d3-shape"; window.lib={scaleLinear,line}',
  jsx: 'import JXG from "jsxgraph"; window.lib=JXG',
  plotly: 'import P from "plotly.js-basic-dist-min"; window.lib=P',
  three: 'import {WebGLRenderer,Scene,PerspectiveCamera,Mesh,BoxGeometry,MeshStandardMaterial} from "three"; window.lib={WebGLRenderer,Scene,PerspectiveCamera,Mesh,BoxGeometry,MeshStandardMaterial}',
  katex: 'import {render} from "katex"; window.lib=render',
  schema: 'import {z} from "zod"; window.lib=z.object({id:z.string(),step:z.number()})'
}
for (const [name, contents] of Object.entries(cases)) {
  const result = await build({stdin:{contents,resolveDir:process.cwd()},define:{'process.env.NODE_ENV':'"production"'},bundle:true,minify:true,write:false,legalComments:"none"})
  const js = result.outputFiles[0].contents
  writeFileSync(name + '.js', js)
  console.log(name, js.length, gzipSync(js,{level:9}).length)
}
