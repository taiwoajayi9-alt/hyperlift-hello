const http = require('http');
const port = process.env.PORT || 8080;
const page = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hello from Hyperlift</title>
<style>body{font-family:system-ui,sans-serif;max-width:640px;margin:15vh auto;padding:0 16px;color:#222}h1{color:#f26722}code{background:#f3f3f3;padding:2px 6px;border-radius:4px}</style></head>
<body><h1>Hello from Hyperlift</h1><p>Deployed by Tai from GitHub to Spaceship's Hyperlift.</p><p>Deployed at: <code>${new Date().toISOString()}</code></p></body></html>`;
http.createServer((req, res) => {
  if (req.url === '/health') { res.writeHead(200); return res.end('ok'); }
  res.writeHead(200, {'Content-Type': 'text/html'}); res.end(page);
}).listen(port, () => console.log(`Listening on ${port}`));
