const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const ROOT = 'd:/海报墙';

http.createServer((req, res) => {
  const parsed = url.parse(req.url);
  const pathname = parsed.pathname;
  const filePath = path.join(ROOT, pathname === '/' ? 'index.html' : pathname);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
    } else {
      const ext = path.extname(filePath).slice(1);
      const mime = { html: 'text/html', css: 'text/css', js: 'text/javascript' };
      res.writeHead(200, { 'Content-Type': (mime[ext] || 'text/plain') + ';charset=utf-8' });
      res.end(data);
    }
  });
}).listen(3000, () => console.log('Server running at http://localhost:3000'));
