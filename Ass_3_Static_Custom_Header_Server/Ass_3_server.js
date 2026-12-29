const http = require('node:http');

const port = Number(process.env.PORT) || 3000;

const aboutPage = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>About this server</title>
</head>
<body>
  <main>
    <h1>About this server</h1>
    <p>This page is served by Node.js using its built-in HTTP module.</p>
  </main>
</body>
</html>
`;

function sendResponse(res, statusCode, contentType, cacheControl, body, customHeader) {
    const headers = {
        'Content-Type': contentType,
        'Cache-Control': cacheControl,
        'Content-Length': Buffer.byteLength(body),
        'X-Powered-By': 'Node.js built-in http'
    };

    if (customHeader) {
        headers['X-Custom-Header'] = customHeader;
    }

    res.writeHead(statusCode, headers);
    res.end(body);
}

const server = http.createServer((req, res) => {
    const requestUrl = new URL(req.url || '/', 'http://localhost');

    if (req.method === 'GET' && requestUrl.pathname === '/') {
        return sendResponse(
            res,
            200,
            'text/plain; charset=utf-8',
            'no-cache',
            "Hello! This server is built with Node.js's built-in HTTP module.\n",
            'Assignment-3-Root'
        );
    }

    if (req.method === 'GET' && requestUrl.pathname === '/about') {
        return sendResponse(
            res,
            200,
            'text/html; charset=utf-8',
            'public, max-age=3600',
            aboutPage,
            'Assignment-3-About'
        );
    }

    if (req.method === 'GET' && requestUrl.pathname === '/info') {
        const responseBody = `${JSON.stringify({
            method: req.method,
            url: req.url,
            headers: req.headers,
            nodeVersion: process.version,
            platform: process.platform,
            uptime: Number(process.uptime().toFixed(2)),
            timestamp: new Date().toISOString()
        }, null, 2)}\n`;

        return sendResponse(
            res,
            200,
            'application/json; charset=utf-8',
            'no-store',
            responseBody,
            'Assignment-3-Info'
        );
    }

    return sendResponse(
        res,
        404,
        'text/plain; charset=utf-8',
        'no-store',
        'Not Found: The requested resource does not exist.\n',
        'Assignment-3-Not-Found'
    );
});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port} (port ${port})`);
});
