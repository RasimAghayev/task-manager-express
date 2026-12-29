const http = require("http");

const PORT = 3000;

function createServer() {
  return http.createServer((req, res) => {
    res.end("OK");
  });
}

if (require.main === module) {
  createServer().listen(PORT);
}

module.exports = { createServer };
