import http from "node:https"

const server = new http.Server({});

server.on("request", (request, response) => {
    const { method, url } = request;

    if(method == "GET"  && )
});