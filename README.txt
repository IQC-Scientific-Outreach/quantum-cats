Quantum Cats - HTML version

To play on this computer: extract the whole zip (don't open index.html from inside
the zip preview), then double-click index.html in the extracted folder.

To put it online: upload the whole folder to any web server. Serve it over HTTPS
only (redirect http:// to https://).

Recommended response headers for the web server (the game makes no outside
requests and needs nothing beyond these):

  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src data:; img-src 'self' data:; media-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Strict-Transport-Security: max-age=31536000

Notes:
- frame-ancestors 'self' stops other sites from embedding the game in a frame.
  If the game should be embedded on another site (e.g. a uwaterloo.ca page),
  list that site instead: frame-ancestors 'self' https://uwaterloo.ca
- Older browsers ignore frame-ancestors; for them, also send
  X-Frame-Options: SAMEORIGIN (only if the game isn't embedded on another site).
- Only send Strict-Transport-Security once HTTPS works for the whole host name.
- Don't put the policy in a <meta> tag instead: a meta tag can't set
  frame-ancestors, and it can break the game when opened from a local folder.
- After setting headers, load the game and check the browser console for
  "Content Security Policy" errors.

Keyboard: Space to aim, arrows to adjust angle/power, Space to launch, C to rotate
the waiting cats, Esc for options.

Accessibility: see ACCESSIBILITY.md (WCAG 2.0 AA / AODA record and test checklist).

Bugs, errors, or accessibility issues? Email iqc-outreach@uwaterloo.ca
