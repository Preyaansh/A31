const http = require("http");
const fs = require("fs");
const path = require("path");

const port = Number(process.env.PORT || 3000);
const indexPath = path.join(__dirname, "public", "index.html");

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", assignment: "A31" }));
    return;
  }

  fs.readFile(indexPath, "utf8", (error, html) => {
    if (error) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Unable to load page");
      return;
    }

    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(html);
  });
});

server.listen(port, () => {
  console.log(`A31 app running on port ${port}`);
});
