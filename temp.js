import path from "node:path"


let p = path.resolve(import.meta.dirname, "html", "lang.html")
console.log(p)