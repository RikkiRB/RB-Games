import { build } from 'esbuild'
import { readFile,writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const { outputFiles } = await build({entryPoints:['src/main.js'],format:'esm',bundle:true,minify:true,write:false})
const data = outputFiles[0].contents
const file = 'flight-'+createHash('sha256').update(data).digest('hex').slice(0,12)+'.js'
const html = await readFile('../dist/index.html','utf8')
if(!html.match(/src="flight-[0-9a-f]{12}\.js"/)) throw new Error('Missing portal entry')
await writeFile('../dist/'+file,data)
await writeFile('../dist/index.html',html.replace(/src="flight-[0-9a-f]{12}\.js"/,'src="'+file+'"'))
console.log(file)
