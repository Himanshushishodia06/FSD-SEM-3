# Assignment 3 — Static and Custom Header HTTP Server

A small server built with Node.js's built-in `http` module. It has no external
dependencies.

## Run the server

From the repository root:

```text
cd Ass_3_Static_Custom_Header_Server
node Ass_3_server.js
```

Or use `npm start`. The server listens on **http://localhost:3000** by default.
Set `PORT` to use a different port.

## Routes and expected responses

The custom headers below are set by the server. Node.js may also include
transport headers such as `Date` and `Connection`; their values depend on the
runtime and request. `Content-Length` is the UTF-8 byte length of the body.

### 1. `GET /` — plain-text greeting

**Request**

```text
curl.exe -i http://localhost:3000/
```

**Expected status:** `200 OK`

**Application response headers**

```text
Content-Type: text/plain; charset=utf-8
Cache-Control: no-cache
X-Powered-By: Node.js built-in http
X-Custom-Header: Assignment-3-Root
Content-Length: 65
```

**Response body**

```text
Hello! This server is built with Node.js's built-in HTTP module.
```

The body ends with a newline.

### 2. `GET /about` — HTML page

**Request**

```text
curl.exe -i http://localhost:3000/about
```

**Expected status:** `200 OK`

**Application response headers**

```text
Content-Type: text/html; charset=utf-8
Cache-Control: public, max-age=3600
X-Powered-By: Node.js built-in http
X-Custom-Header: Assignment-3-About
Content-Length: 326
```

**Response body**

```html
<!doctype html>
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
```

The body ends with a newline.

### 3. `GET /info` — server and request metadata

**Request**

```text
curl.exe -i http://localhost:3000/info
```

**Expected status:** `200 OK`

**Application response headers**

```text
Content-Type: application/json; charset=utf-8
Cache-Control: no-store
X-Powered-By: Node.js built-in http
X-Custom-Header: Assignment-3-Info
Content-Length: <UTF-8 response body length>
```

**Response body shape**

```json
{
  "method": "GET",
  "url": "/info",
  "headers": {
    "host": "localhost:3000",
    "user-agent": "<curl version>",
    "accept": "*/*"
  },
  "nodeVersion": "<running Node.js version>",
  "platform": "<running operating system>",
  "uptime": "<server uptime in seconds>",
  "timestamp": "<current ISO 8601 timestamp>"
}
```

The `headers`, `nodeVersion`, `platform`, `uptime`, and `timestamp` values
reflect the actual request and runtime, so they change between runs. The
`headers` object contains the request headers received by Node.js.

### 4. Unmatched route or unsupported method — 404

**Request**

```text
curl.exe -i http://localhost:3000/not-found
```

For example, `POST /about` is also unmatched:

```text
curl.exe -i -X POST http://localhost:3000/about
```

**Expected status:** `404 Not Found`

**Application response headers**

```text
Content-Type: text/plain; charset=utf-8
Cache-Control: no-store
X-Powered-By: Node.js built-in http
X-Custom-Header: Assignment-3-Not-Found
Content-Length: 50
```

**Response body**

```text
Not Found: The requested resource does not exist.
```

The body ends with a newline.
