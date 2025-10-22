
//apps.js
//console.log("Hello from node.js!.");


const http = require('http');

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, this is your first Node.js server!');
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});
