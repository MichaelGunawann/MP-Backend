import http, { request } from "node:http"


const server = http.createServer((req, res)=>{
    const fullURL = new URL(req.url, "http://localhost:4000")
    console.log(req.url);
    

    res.write(`
        
        <!DOCTYPE html>

        <html>
            <body>
                <form action="http://localhost:4000/" method="GET">
                <h1>Choose Theme</h1>
                <button name="theme" value="light">Light</button>
                <button name="theme" value="dark">Dark</button>
                </form>
            </body>
        </html>
        `)
    res.end();
})

server.listen(4000);