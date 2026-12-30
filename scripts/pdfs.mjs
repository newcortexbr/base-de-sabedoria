#!/usr/bin/env node
// Índice dos passo a passo em PDF: pdfs/<produto>/<publico>/<modulo>/<nome>.pdf, cada um com um <nome>.json ao lado.
// Gera pdfs/indice.json e pdfs/README.md. Rodar depois de indice.mjs. Uso: node scripts/pdfs.mjs [--conferir]
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..'), PDFS = join(RAIZ, 'pdfs')
const ler = p => JSON.parse(readFileSync(p, 'utf8'))
const arquivos = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? arquivos(join(d, e.name)) : d === PDFS ? [] : [join(d, e.name)]).sort()
const erros = [], todos = arquivos(PDFS), artigos = ler(join(RAIZ, 'indice.json')).artigos

const pdfs = todos.filter(a => a.endsWith('.pdf')).flatMap(arq => {
  const caminho = relative(RAIZ, arq), dados = arq.replace(/\.pdf$/, '.json'), [, produto, publico, modulo, nome] = caminho.split('/')
  if (!nome) erros.push(`fora do padrão pdfs/<produto>/<publico>/<modulo>/: ${caminho}`)
  if (!todos.includes(dados)) { erros.push(`PDF sem o .json ao lado: ${caminho}`); return [] }
  const { video_id, titulo, ...resto } = ler(dados), ficha = join(RAIZ, 'videos/resumos', `${video_id}.json`)
  const { resumo = '', cobre = [] } = existsSync(ficha) ? ler(ficha) : {}
  return [{ caminho, titulo, produto, publico, modulo, video_id, video: `https://youtu.be/${video_id}`, ...resto, resumo, cobre, artigos: artigos.filter(a => a.videos.includes(video_id)).map(a => a.id) }]
})
for (const a of todos.filter(a => a.endsWith('.json'))) if (!todos.includes(a.replace(/\.json$/, '.pdf'))) erros.push(`.json sem PDF: ${relative(RAIZ, a)}`)
for (const p of pdfs) if (pdfs.filter(q => q.video_id === p.video_id).length > 1) erros.push(`vídeo com mais de um PDF: ${p.video_id} (${p.caminho})`)
if (erros.length) { console.error(erros.join('\n')); process.exit(1) }

const linhas = ['<!-- gerado por scripts/pdfs.mjs: não editar à mão -->', '# passo a passo em PDF', '', `${pdfs.length} PDFs, um por vídeo tutorial, com as telas tiradas do próprio vídeo. Para busca por programa, use \`indice.json\` desta pasta.`]
let grupo = ''
for (const p of pdfs) {
  const g = `${p.produto} › ${p.publico} › ${p.modulo}`
  if (g !== grupo) linhas.push('', `## ${grupo = g}`, '')
  linhas.push(`- [${p.titulo}](${relative('pdfs', p.caminho)}): ${p.passos} passos, ${p.paginas} páginas · [vídeo](${p.video})${p.artigos.length ? ` · artigos ${p.artigos.map(a => `\`${a}\``).join(', ')}` : ''}`)
}
const saidas = { 'indice.json': JSON.stringify({ total: pdfs.length, pdfs }, null, 1) + '\n', 'README.md': linhas.join('\n') + '\n' }
for (const [nome, novo] of Object.entries(saidas)) {
  const arq = join(PDFS, nome)
  if (!process.argv.includes('--conferir')) writeFileSync(arq, novo)
  else if (!existsSync(arq) || readFileSync(arq, 'utf8') !== novo) { console.error(`pdfs/${nome} desatualizado: rode node scripts/pdfs.mjs`); process.exitCode = 1 }
}
if (!process.exitCode) console.log(`pdfs/: ${pdfs.length} PDFs`)
