# Experiment 6: Express HTML Server with `fs`

This Express server uses Node.js `fs.readFile()` to serve three separate HTML pages. Each page has inline styling and navigation links to the other pages. Unmatched URLs return `404 Not Found`.

## Install and run

From the repository root:

```bash
cd Exp_6_Express_HTML_FS_Server
npm install
node Exp_6_server.js
```

## Browser URLs

- `http://localhost:3000/` — Home page with an Experiment 6 introduction and a link to About.
- `http://localhost:3000/about` — About page describing the Express and `fs.readFile()` implementation.
- `http://localhost:3000/contact` — Contact page with a sample email link.
- `http://localhost:3000/missing` — `404 Not Found` response for an unmatched route.

## Terminal route tests

With the server running, test the routes using curl:

```bash
curl -i http://localhost:3000/
curl -i http://localhost:3000/about
curl -i http://localhost:3000/contact
curl -i http://localhost:3000/missing
```

On Windows PowerShell, use `curl.exe --silent -i` to call curl and suppress its progress meter.

## Exact captured terminal output

The following startup log and responses were captured from the server and `curl.exe --silent -i`:

```text
Server listening at http://localhost:3000
--- GET / ---
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: text/html; charset=utf-8
Content-Length: 2279
ETag: W/"8e7-mJIhZbfYydHxvwSTuttmUGBuTig"
Date: Wed, 30 Dec 2026 04:58:02 GMT
Connection: keep-alive
Keep-Alive: timeout=5

<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Home | FSD Web Server</title>
  <style>
    :root { color-scheme: light; font-family: Arial, sans-serif; background: #f3f6fb; color: #1d2939; }
    * { box-sizing: border-box; }
    body { margin: 0; }
    header { background: #173b6c; color: #fff; }
    .bar, main, footer { width: min(900px, calc(100% - 40px)); margin: 0 auto; }
    .bar { min-height: 68px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
    .brand { color: #fff; font-size: 18px; font-weight: 700; text-decoration: none; }
    nav { display: flex; flex-wrap: wrap; gap: 20px; }
    nav a { color: #e5efff; text-decoration: none; }
    nav a:hover, nav a[aria-current="page"] { color: #fff; text-decoration: underline; text-underline-offset: 5px; }
    main { padding: 64px 0; }
    .card { padding: clamp(28px, 6vw, 56px); border-radius: 16px; background: #fff; box-shadow: 0 12px 32px #173b6c14; }
    .eyebrow { color: #2764a5; font-size: 13px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
    h1 { margin: 10px 0 16px; font-size: clamp(32px, 6vw, 48px); }
    p { max-width: 620px; color: #526174; line-height: 1.7; }
    .button { display: inline-block; margin-top: 14px; padding: 12px 18px; border-radius: 8px; background: #2764a5; color: #fff; font-weight: 700; text-decoration: none; }
    footer { padding: 0 0 28px; color: #66758a; font-size: 14px; }
  </style>
</head>
<body>
  <header>
    <div class="bar">
      <a class="brand" href="/">FSD Web Server</a>
      <nav aria-label="Main navigation">
        <a href="/" aria-current="page">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </nav>
    </div>
  </header>
  <main>
    <section class="card">
      <p class="eyebrow">Experiment 6</p>
      <h1>Welcome home</h1>
      <p>This page is served from an HTML file read by Node.js using the built-in file system module.</p>
      <a class="button" href="/about">Learn about this project</a>
    </section>
  </main>
  <footer>HTML pages served with Express and Node.js fs.</footer>
</body>
</html>

--- GET /about ---
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: text/html; charset=utf-8
Content-Length: 2141
ETag: W/"85d-0fhqzd+txp2xGwfmPSFWkepvpCk"
Date: Wed, 30 Dec 2026 04:58:02 GMT
Connection: keep-alive
Keep-Alive: timeout=5

<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>About | FSD Web Server</title>
  <style>
    :root { color-scheme: light; font-family: Arial, sans-serif; background: #f3f6fb; color: #1d2939; }
    * { box-sizing: border-box; }
    body { margin: 0; }
    header { background: #173b6c; color: #fff; }
    .bar, main, footer { width: min(900px, calc(100% - 40px)); margin: 0 auto; }
    .bar { min-height: 68px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
    .brand { color: #fff; font-size: 18px; font-weight: 700; text-decoration: none; }
    nav { display: flex; flex-wrap: wrap; gap: 20px; }
    nav a { color: #e5efff; text-decoration: none; }
    nav a:hover, nav a[aria-current="page"] { color: #fff; text-decoration: underline; text-underline-offset: 5px; }
    main { padding: 64px 0; }
    .card { padding: clamp(28px, 6vw, 56px); border-radius: 16px; background: #fff; box-shadow: 0 12px 32px #173b6c14; }
    .eyebrow { color: #2764a5; font-size: 13px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
    h1 { margin: 10px 0 16px; font-size: clamp(32px, 6vw, 48px); }
    p { max-width: 620px; color: #526174; line-height: 1.7; }
    footer { padding: 0 0 28px; color: #66758a; font-size: 14px; }
  </style>
</head>
<body>
  <header>
    <div class="bar">
      <a class="brand" href="/">FSD Web Server</a>
      <nav aria-label="Main navigation">
        <a href="/">Home</a>
        <a href="/about" aria-current="page">About</a>
        <a href="/contact">Contact</a>
      </nav>
    </div>
  </header>
  <main>
    <section class="card">
      <p class="eyebrow">About</p>
      <h1>Small pages, simple server</h1>
      <p>This experiment uses Express routes and Node.js fs.readFile() to serve separate HTML files for each page.</p>
      <p>Use the navigation to visit the home page or find the contact page.</p>
    </section>
  </main>
  <footer>HTML pages served with Express and Node.js fs.</footer>
</body>
</html>

--- GET /contact ---
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: text/html; charset=utf-8
Content-Length: 2219
ETag: W/"8ab-Px7BZBGfcZtmoCT5bOR99MfTqKc"
Date: Wed, 30 Dec 2026 04:58:02 GMT
Connection: keep-alive
Keep-Alive: timeout=5

<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Contact | FSD Web Server</title>
  <style>
    :root { color-scheme: light; font-family: Arial, sans-serif; background: #f3f6fb; color: #1d2939; }
    * { box-sizing: border-box; }
    body { margin: 0; }
    header { background: #173b6c; color: #fff; }
    .bar, main, footer { width: min(900px, calc(100% - 40px)); margin: 0 auto; }
    .bar { min-height: 68px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
    .brand { color: #fff; font-size: 18px; font-weight: 700; text-decoration: none; }
    nav { display: flex; flex-wrap: wrap; gap: 20px; }
    nav a { color: #e5efff; text-decoration: none; }
    nav a:hover, nav a[aria-current="page"] { color: #fff; text-decoration: underline; text-underline-offset: 5px; }
    main { padding: 64px 0; }
    .card { padding: clamp(28px, 6vw, 56px); border-radius: 16px; background: #fff; box-shadow: 0 12px 32px #173b6c14; }
    .eyebrow { color: #2764a5; font-size: 13px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
    h1 { margin: 10px 0 16px; font-size: clamp(32px, 6vw, 48px); }
    p { max-width: 620px; color: #526174; line-height: 1.7; }
    a.email { color: #2764a5; font-weight: 700; }
    footer { padding: 0 0 28px; color: #66758a; font-size: 14px; }
  </style>
</head>
<body>
  <header>
    <div class="bar">
      <a class="brand" href="/">FSD Web Server</a>
      <nav aria-label="Main navigation">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact" aria-current="page">Contact</a>
      </nav>
    </div>
  </header>
  <main>
    <section class="card">
      <p class="eyebrow">Contact</p>
      <h1>Get in touch</h1>
      <p>Questions about this experiment? Send a message to <a class="email" href="mailto:hello@example.com">hello@example.com</a>.</p>
      <p>Visit the <a href="/about">about page</a> to learn how the server delivers these files.</p>
    </section>
  </main>
  <footer>HTML pages served with Express and Node.js fs.</footer>
</body>
</html>

--- GET /missing (404) ---
HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: text/plain; charset=utf-8
Content-Length: 13
ETag: W/"d-W2UDc1HK6w5aSNlj1/+ojQJx1UY"
Date: Wed, 30 Dec 2026 04:58:02 GMT
Connection: keep-alive
Keep-Alive: timeout=5

404 Not Found
