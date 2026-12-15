import http from 'node:http'
import fs from 'node:fs'

const pages = new Map([['/', 'index.html'], ['/index.html', 'index.html'], ['/平面核对.html', '平面核对.html']])
http.createServer((req, res) => {
  let file
  try {
    file = pages.get(decodeURIComponent(new URL(req.url, 'http://localhost').pathname))
  } catch {
    res.writeHead(400).end()
    return
  }
  if (!file) return res.writeHead(404).end()
  res.setHeader('Content-Type','text/html;charset=utf-8')
  fs.createReadStream(file).on('error', () => res.writeHead(500).end()).pipe(res)
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'))
