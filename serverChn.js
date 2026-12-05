
import http from "node:http"

const server = new http.Server({});

server.on("request", (request, response) => {
  const { method, url } = request;
  if (method === "GET" && url === "/") {
    response.writeHead(200, {
      "content-type": "text/html"
    });
    response.end(`
      <!DOCTYPE html>

      <html>
          <body>
            <h1>Ni Hao Wo bu shi zhong guo ren!</h1>
            <form action="/" method="GET">
              <button name="lang" value="en">Change to english server</button>
            </form>
          </body>
      </html>
      `)
  }else if(method === "GET" && url === "/page2"){

  }else if(method === "GET" && url === "/page3"){

  }else{
    
  }
});

server.listen(4002, () => {
  console.log("Server Cn listening...")
})
