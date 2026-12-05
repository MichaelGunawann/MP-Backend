import http from "node:http"
import fs from "node:fs"
import path from "node:path"

const server = new http.Server({});

server.on("request", (request, response) => {
    const { method, url } = request;
    if(method === "GET"  && url === "/"){
        response.writeHead(200,{
            'content-type' : 'text/html',
            'content-encoding' : 'gzip'
        })

        const indexFile = fs.createReadStream(path.resolve(import.meta.dirname, "html", "english", "index.html"))
        indexFile.pipe(response);

    }else if(method === "GET" && url === "/page2"){

        response.writeHead(200,{
            'content-type' : 'text/html',
            'content-encoding' : 'gzip'
        })

        const page2File = fs.createReadStream(path.resolve(import.meta.dirname, "html", "english", "page2.html"))
        page2File.pipe(response);

    }else if(method === "GET" && url === "/page3"){

        response.writeHead(200,{
            'content-type' : 'text/html',
            'content-encoding' : 'gzip'
        })

        const page3File = fs.createReadStream(path.resolve(import.meta.dirname, "html", "english", "page3.html"))
        page3File.pipe(response);

    }
});

server.listen(4001, () => {
    console.log("Server En listening...")
})