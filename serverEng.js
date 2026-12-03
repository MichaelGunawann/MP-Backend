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
            <h1>English Server</h1>
            <form action="https://${request.headers.host}" method="GET">
              <button name="lang" value="cn">Change to chinese server</button>
            </form>
          </body>
      </html>
      `)
  }
});

server.listen(4001, () => {
  console.log("Server En listening...")
})
