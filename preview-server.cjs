const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const appDir = path.join(root, ".next", "server", "app");
const staticDir = path.join(root, ".next", "static");
const port = Number(process.env.PORT || 3000);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".rsc": "text/x-component; charset=utf-8",
};

function sendFile(response, filePath) {
  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }

    response.writeHead(200, {
      "content-type": contentTypes[path.extname(filePath)] || "application/octet-stream",
      "cache-control": filePath.includes(`${path.sep}.next${path.sep}static${path.sep}`)
        ? "public, max-age=31536000, immutable"
        : "no-cache",
    });
    response.end(data);
  });
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host || "127.0.0.1"}`);
  const pathname = decodeURIComponent(url.pathname);

  if (pathname === "/" || pathname === "/index.html") {
    sendFile(response, path.join(appDir, "index.html"));
    return;
  }

  if (pathname === "/index.rsc") {
    sendFile(response, path.join(appDir, "index.rsc"));
    return;
  }

  if (pathname.startsWith("/_next/static/")) {
    const relativePath = pathname.replace("/_next/static/", "").replaceAll("/", path.sep);
    const filePath = path.normalize(path.join(staticDir, relativePath));
    if (!filePath.startsWith(staticDir)) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }
    sendFile(response, filePath);
    return;
  }

  sendFile(response, path.join(appDir, "index.html"));
});

server.listen(port, "127.0.0.1", () => {
  console.log(`AI Lab portfolio preview ready at http://127.0.0.1:${port}`);
});
