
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
            <form action="https://${request.headers.host}" method="GET">
              <button name="lang" value="en">Change to english server</button>
            </form>
          </body>
      </html>
      `)
  }
});

server.listen(4002, () => {
  console.log("Server Cn listening...")
})
