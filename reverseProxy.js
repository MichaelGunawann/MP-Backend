import https from "node:https";
import http from "node:http"
import path from  "node:path";
import fs from "node:fs";
import zlib, { Gzip } from "node:zlib";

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
    const encodings = clientReq.headers['accept-encoding'] || '';
    
    const fullURL = new URL(clientReq.url, "https://localhost:3000/")
    const params = new URLSearchParams(fullURL.searchParams)
    
    const language =  params.get("lang");
    
    if(!cookieHeaders && !language){
        clientRes.writeHead(200, {
            "content-type" : "text/html",
            "content-encoding" : "gzip"
        })
        
        const langPath = path.resolve(import.meta.dirname, "html", "lang.html")
        const langFile = fs.createReadStream(langPath);
        
        langFile.pipe(zlib.createGzip()).pipe(clientRes)
    }else if(language){
      clientRes.writeHead(302, {
        "set-cookie" : `lang=${language}; Secure; SameSite=strict; HttpOnly`,
        "location" : "/"
      });
      clientRes.end();
    }else{
        const splitBySemiColon = cookieHeaders.split(";");
        const langCookie = splitBySemiColon[0].split("=");
        const language = langCookie[1];

        let port = language === "en" ? 4001 : 4002;
        const proxyReq = http.request({
        host: fullURL.hostname,
        port: port,
        path: clientReq.url,
        method: clientReq.method,
        headers: clientReq.headers
        });

        clientReq.pipe(proxyReq);

<<<<<<< HEAD
        proxyReq.on("response", (proxyRes) => {
            clientRes.writeHead(proxyRes.statusCode, proxyRes.headers);
            proxyRes.pipe(zlib.createGzip()).pipe(clientRes);
        });
=======
      proxyReq.on("response", (proxyRes) => {
        const contentType = proxyRes.headers["content-type"] || "";

        if (contentType.startsWith("image/")) {
          clientRes.writeHead(proxyRes.statusCode, proxyRes.headers);
          proxyRes.pipe(clientRes);
        } else {
          clientRes.writeHead(proxyRes.statusCode, proxyRes.headers);
          proxyRes.pipe(zlib.createGzip()).pipe(clientRes);
        }
      });
>>>>>>> 9d535e11f5f28b94c6d59b5aebbd37d68278dc78

        proxyReq.on('error', (err) => {})
    }
    
});

reverseProxy.listen(3000, () => {
    console.log("Listening...")
});
