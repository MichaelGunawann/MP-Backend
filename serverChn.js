
import http from "node:http"
import fs from "node:fs"
import path from "node:path"
const server = new http.Server({});

server.on("request", (request, response) => {
  const { method, url } = request;
  if (method === "GET" && url === "/") {
    response.writeHead(200, {
      "content-type": "text/html",
      "content-encoding" : "gzip"
    });

    const indexFile = fs.createReadStream(path.resolve(import.meta.dirname, "chinese", "index.html"))
    indexFile.pipe(response)
  }else if(method === "GET" && url === "/page2"){

  }else if(method === "GET" && url === "/page3"){

  }else{

  }
});

server.listen(4002, () => {
  console.log("Server Cn listening...")
})
