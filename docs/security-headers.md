# Browser protections on D10

The production build inserts a Content Security Policy into each HTML document.
The checkout return page also suppresses the referrer to avoid forwarding the order URL.
The code runs in `npm run build`, so test the built pages rather than the Vite dev server.
Run the build again whenever the inline payment return script changes. Modifying that
script after the build would invalidate its CSP hash.

## Additional HTTP headers

GitHub Pages does not support custom response headers. If a reverse proxy or CDN
is configured for the store, set the following response headers there on HTML
responses, including errors. This is an example for the hosting operator.

```http
Content-Security-Policy: frame-ancestors 'none'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

The HTTP CSP complements the document policy. Leave GitHub Pages' HTTPS and HSTS
in place. Verify that checkout returns to `/thanks/` as a top-level navigation
before enabling the framing restrictions. If a payment provider requires
embedding that page, scope the exception to the exact page and verified parent
origins in `frame-ancestors`, and omit `X-Frame-Options` for that page.

Check the live headers on both the home page and a missing path. The missing
path should return HTTP 404 and show the Hebrew recovery page. Check the browser
console for policy violations during product demos, analytics consent and the
checkout return flow in a test environment. Do not send test purchases to live pixels.
