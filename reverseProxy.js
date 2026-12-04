import https from "node:https";
import http from "node:http"
import path from  "node:path";
import fs from "node:fs";
import zlib from "node:zlib";

const privateKeyPath = path.resolve(import.meta.dirname, "server", "server.key")
const certificatePath = path.resolve(import.meta.dirname, "server", "server.crt")

const privateKey = fs.readFileSync(privateKeyPath)
const certificate = fs.readFileSync(certificatePath)


const reverseProxy = new https.Server({
    key  : privateKey,
    cert : certificate,
});

reverseProxy.on("request", (clientReq, clientRes) => {
    const cookieHeaders = clientReq.headers.cookie;

    const fullURL = new URL(clientReq.url, "https://localhost:3000/")
    const params = new URLSearchParams(fullURL.searchParams)
    
    const language =  params.get("lang");

    if(!cookieHeaders && !language){
        clientRes.writeHead(200, {
            "content-type" : "text/html"
        })
        clientRes.end(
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
    }else if(!cookieHeaders && language){
        clientRes.writeHead(302, {
            "set-cookie" : `lang=${language}; Max-Age=6`,
            "location" : "/"
        });
        clientRes.end();

    }else{
        const splitBySemiColon = cookieHeaders.split(";");
        const langCookie = splitBySemiColon.find((item) => item.trim().startsWith("lang="));
        const language = langCookie ? langCookie.split("=")[1].trim() : null;

        let port = language === "en" ? 4001 : 4002;
        const proxyReq = http.request({
            host: "localhost",
            port : port,
            path : clientReq.url,
            method : clientReq.method,
            headers : clientReq.headers

        }, (proxyRes) => {
            clientRes.writeHead(proxyRes.statusCode, proxyRes.headers);
            proxyRes.pipe(zlib.createGzip()).pipe(clientRes);
        })
        clientReq.pipe(proxyReq);

        proxyReq.on('error', (err) => {})
    }

});

reverseProxy.listen(3000, () => {
    console.log("Listening...")
});