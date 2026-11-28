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
    let requestUrl = "";

    request.on("data", (chunk) => {
        requestUrl+=chunk
    });

    request.on("end",  ()=>{
       const splitUrl = requestUrl.split("=");
       if(splitUrl[2] == "cn" || splitUrl[2] == "en"){
        response.writeHead(302,{
            "Set-Cookie": `lang=${splitUrl[2]}; Path ="/"`,
            "Location": "/"
        });
       }
    });
    response.writeHead(200, {
        "content-type" : "text/html"
    })
    response.end(
        `<!DOCTYPE html>
        <html>
            <body>
                <h1>Choose your language</h1>
                <form action ="/" method="POST">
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