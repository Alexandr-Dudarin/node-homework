const http = require("http");
const fs = require("fs");
const path = require("path");

const host = "localhost";
const port = 8000;

const requestListener = (req, res) => {
  switch (req.url) {
    case "/html": {
      res.writeHead(200, { "Content-Type": "text/html; charset=UTF-8" });
      res.end(`
        <!DOCTYPE html>
        <html lang="ru">
          <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Hello from web server!</title>
          </head>
          <body>
            <div>
              <h1>Hello world!</h1>
              <h2>Current time: ${new Date().toLocaleString()}</h2>
              <p>Должно рабоать. Дударин.</p>
            </div>
          </body>
        </html>
      `);
      break;
    }

    case "/image": {
      const imagePath = path.join(__dirname, "public", "image.jpg");

      fs.readFile(imagePath, (err, data) => {
        if (err) {
          res.writeHead(404, { "Content-Type": "text/plain; charset=UTF-8" });
          res.end("Image not found");
          return;
        }

        res.writeHead(200, { "Content-Type": "image/jpeg" });
        res.end(data);
      });
      break;
    }

    default: {
      res.writeHead(200, { "Content-Type": "text/plain; charset=UTF-8" });
      res.end("Test text. Текст для проверки.");
    }
  }
};

const server = http.createServer(requestListener);

server.listen(port, host, () => {
  console.log(`Server is running on http://${host}:${port}`);
});