import path from  "node:path";
import fs from "node:fs";
const privateKeyPath = path.resolve(import.meta.dirname, "server", "server.key")

console.log(privateKeyPath)