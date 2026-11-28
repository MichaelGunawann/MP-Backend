import https from "node:https";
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
    const {method, url} = request;

    const cookieHeader = request.headers.cookie;
    if(method === "GET"  && url === "/"){
        if(!cookieHeader){
        
            response.writeHead(201, {
                "content-type" : "text/html"
            })
            response.end(
                `<!DOCTYPE html>
                <html>
                    <body>
                        <h1>Choose your language</h1>
                        <form action= "/" method="GET>
                            <button value="en">English</button>
                            <button value="cn">Chinese</button>
                        </form>
                    </body>
                </html>`
            );
        }else{
            //...
        }
    }
});

reverseProxy.listen(3000, () => {
    console.log("Listening...")
});