const http = require('http');
const port = process.argv[2] || 4000;

const server = http.createServer((req, res) => {
  res.end('Bonjour depuis le serveur Node.js !');
});

server.listen(port, () => {
  console.log(`Server on port ${port}`);
});
