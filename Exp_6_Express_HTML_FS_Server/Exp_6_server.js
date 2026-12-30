const express = require('express');
const fs = require('node:fs');
const path = require('node:path');

const app = express();
const port = process.env.PORT || 3000;
const viewsDirectory = path.join(__dirname, 'views');

function serveHtml(fileName, res) {
  const filePath = path.join(viewsDirectory, fileName);

  fs.readFile(filePath, 'utf8', (error, html) => {
    if (error) {
      console.error(`Failed to read HTML file "${filePath}":`, error);
      res.status(500).type('text/plain').send('Internal Server Error');
      return;
    }

    res.status(200).type('html').send(html);
  });
}

app.get('/', (req, res) => {
  serveHtml('index.html', res);
});

app.get('/about', (req, res) => {
  serveHtml('about.html', res);
});

app.get('/contact', (req, res) => {
  serveHtml('contact.html', res);
});

app.use((req, res) => {
  res.status(404).type('text/plain').send('404 Not Found');
});

const server = app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});

function stopServer() {
  server.close((error) => {
    if (error) {
      console.error('Failed to stop server:', error);
      process.exitCode = 1;
      return;
    }
    console.log('Server stopped.');
  });
}

process.once('SIGINT', stopServer);
process.once('SIGTERM', stopServer);
