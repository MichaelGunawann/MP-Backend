import http from "node:http"
import fs from "node:fs"
import path from "node:path"
import { PROXY_SECRET } from "./proxySecret.js"

const server = new http.Server({});

server.on("request", (request, response) => {
    if (request.headers["x-proxy-secret"] !== PROXY_SECRET) {
        response.writeHead(403, {
            "content-type": "text/plain",
        });
        response.end("Forbidden: Access through reverse proxy only");
        return;
    }
    const { method, url } = request;
    if(method === "GET"  && url === "/"){
        response.writeHead(200,{
            'content-type' : 'text/html',
        })

        const indexFile = fs.createReadStream(path.resolve(import.meta.dirname, "html", "english", "index.html"))
        indexFile.pipe(response);

    }else if(method === "GET" && url === "/page2"){

        response.writeHead(200,{
            'content-type' : 'text/html',
        })

        const page2File = fs.createReadStream(path.resolve(import.meta.dirname, "html", "english", "page2.html"))
        page2File.pipe(response);

    }else if(method === "GET" && url === "/page3"){

        response.writeHead(200,{
            'content-type' : 'text/html',
        })

        const page3File = fs.createReadStream(path.resolve(import.meta.dirname, "html", "english", "page3.html"))
        page3File.pipe(response);

  } else if (method === "GET" && (url === "/image1.jpg" || url === "/image2.jpg" || url === "/image3.jpg")) {
    const fileName = url.slice(1);
    const imgPath = path.resolve(import.meta.dirname, "html", "assets", fileName);
    const imgFile = fs.createReadStream(imgPath);

    imgFile.on("open", () => {
      response.writeHead(200, {
        "content-type": "image/jpeg",
        "cache-control": "no-cache"
      });
      imgFile.pipe(response);
    });

    imgFile.on("error", (err) => {
      console.error("File gambar tidak ditemukan:", err.message);
      response.writeHead(404, { "content-type": "text/plain" });
      response.end("Image not found");
    });

  } else if (method === "GET" && url === "/style.css") {
    response.writeHead(200, {
      "content-type": "text/css",
    });

    const cssFile = fs.createReadStream(path.resolve(import.meta.dirname, "html", "assets", "style.css"));
    cssFile.pipe(response);
  }
});

server.listen(4001, () => {
    console.log("Server En listening...")
})