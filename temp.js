import http from "node:http";

const server = http.createServer((request, response) => {
    // 1. Parse URL yang masuk agar query parameter mudah dibaca
    const parsedUrl = new URL(request.url, "http://localhost:8080");
    console.log(request.url)
    
    // 2. Ambil nilai berdasarkan atribut name="tema" dari tombol HTML
    const pilihanTema = parsedUrl.searchParams.get("tema");

    // 3. Jika tombol baru saja diklik (URL menjadi /?tema=gelap atau /?tema=terang)
    if (pilihanTema === "gelap" || pilihanTema === "terang") {
        console.log("URL asli yang masuk:", request.url);       // Contoh: "/?tema=gelap"
        console.log("Nilai yang berhasil diambil:", pilihanTema); // Contoh: "gelap"

        // Pasang cookie lalu redirect kembali ke URL bersih "/"
        response.writeHead(302, {
            "Set-Cookie": `tema=${pilihanTema}; Path=/`,
            "Location": "/"
        });
        response.end();
        return;
    }

    // 4. Jika tidak ada query parameter, tampilkan form HTML
    response.writeHead(200, { "Content-Type": "text/html" });
    response.end(`
        <!DOCTYPE html>
        <html>
            <body>
                <h1>Pilih Tema</h1>
                <p>Cookie saat ini: ${request.headers.cookie || "Belum ada"}</p>
                <form action="/" method="GET">
                    <button name="tema" value="gelap">Mode Gelap</button>
                    <button name="tema" value="terang">Mode Terang</button>
                </form>
            </body>
        </html>
    `);
});

server.listen(8080, () => {
    console.log("Server berjalan di http://localhost:8080");
});