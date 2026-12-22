// Password page for the whole site. Runs on Vercel before any file is served.
// The password lives in the SITE_PASSWORD environment variable.
// If the variable is missing, the site stays locked.
// To launch: delete this file, and update public/robots.txt and the noindex tag.
const COOKIE = 'gate';

async function token(password) {
  const data = new TextEncoder().encode('rafeisrael:' + password);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const page = (wrong) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Private</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#b9fdcd;color:#0d0d0d;font:18px Arial,sans-serif}
form{display:grid;gap:12px;width:min(280px,80vw)}input,button{font:inherit;padding:12px;border:3px solid #0d0d0d;border-radius:0}
input{background:#fff}button{background:#0d0d0d;color:#fff;cursor:pointer}p{margin:0}</style></head>
<body><form method="post"><label for="p">Password</label><input id="p" name="password" type="password" autocomplete="current-password" autofocus>
<button>Enter</button>${wrong ? '<p role="alert">That password didn\'t work.</p>' : ''}</form></body></html>`;

const locked = (wrong) =>
  new Response(page(wrong), {
    status: 401,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
  });

export default async function middleware(request) {
  const password = process.env.SITE_PASSWORD;
  if (!password) return locked(false);
  const good = await token(password);

  if (request.method === 'POST') {
    const form = await request.formData().catch(() => null);
    if (!form || form.get('password') !== password) return locked(true);
    return new Response(null, {
      status: 303,
      headers: {
        location: new URL(request.url).pathname,
        'cache-control': 'no-store',
        'set-cookie': `${COOKIE}=${good}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`,
      },
    });
  }

  const cookies = (request.headers.get('cookie') || '').split(/;\s*/);
  if (cookies.includes(`${COOKIE}=${good}`)) return; // let the request through
  return locked(false);
}
