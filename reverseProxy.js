import https from "node:https";
import http from "node:http"
import path from  "node:path";
import fs from "node:fs";

const privateKeyPath = path.resolve(import.meta.dirname, "server", "server.key")
const certificatePath = path.resolve(import.meta.dirname, "server", "server.crt")

const privateKey = fs.readFileSync(privateKeyPath)
const certificate = fs.readFileSync(certificatePath)


const reverseProxy = new https.Server({
    key  : privateKey,
    cert : certificate,
});

reverseProxy.on("request", (request, response) => {
    const fullURL = new URL(request.url, "https://localhost:3000/")

    const params = new URLSearchParams(fullURL.searchParams)
    
    const language = params.get("lang")
    if(language === "en" || language === "cn"){
        response.writeHead(302, {
            "set-cookie": `lang=${language}`,
        })
        
        const port = (language === "en") ? 4001 : 4002;
        const server = http.request({
            host: 'localhost',
            port: port,
            method : "GET",
            path: fullURL.pathname,
            headers: request.headers
        })
        request.pipe(server);
        response.end();

        return;
    }

    response.writeHead(200, {
        "content-type" : "text/html"
    })
    response.end(
        `<!DOCTYPE html>
        <html>
            <body>
                <h1>Choose your language</h1>
                <form action ="https://localhost:3000/" method="GET">
                    <button name="lang" value="en">English</button>
                    <button name="lang" value="cn"/>Chinese</button>
                <form/>
            </body>
        </html>`
    );
});

reverseProxy.listen(3000, () => {
    console.log("Listening...")
});