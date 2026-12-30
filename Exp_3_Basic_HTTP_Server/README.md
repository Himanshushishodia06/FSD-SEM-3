# Experiment 3: Basic HTTP Server

A basic HTTP server built with Node.js's built-in `http` module. A `GET /` request responds with `200 OK`, the requested headers, and `Hello World`. Other routes or methods return `404 Not Found`.

## Run and test

From the repository root, start the server:

```bash
cd Exp_3_Basic_HTTP_Server
node Exp_3_http_server.js
```

In another terminal, test the response:

```bash
curl -i http://localhost:3000
```

On Windows PowerShell, use `curl.exe` to invoke curl rather than the `curl` alias. To suppress curl's progress meter while keeping the response headers, use:

```powershell
curl.exe --silent -i http://localhost:3000
```

Stop the server with Ctrl+C after testing.

## Response

- **Status:** `200 OK`
- **Headers:** `Content-Type: text/plain`, `X-Custom-Header: Experiment-3-HTTP-Server`, and `Cache-Control: no-cache`
- **Body:** `Hello World`

## Captured terminal output

The following startup message and HTTP response were captured from the server and `curl.exe --silent -i`:

```text
Server listening at http://localhost:3000
HTTP/1.1 200 OK
Content-Type: text/plain
X-Custom-Header: Experiment-3-HTTP-Server
Cache-Control: no-cache
Date: Wed, 30 Dec 2026 04:41:55 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

Hello World
```

The captured output is also saved in `Exp_3_output.txt`.
