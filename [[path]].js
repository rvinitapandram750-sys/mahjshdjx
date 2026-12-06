export async function onRequest(context) {
  const url = new URL(context.request.url);
  const target = new URL('https://mawan-app.firebaseapp.com' + url.pathname + url.search);
  const headers = new Headers(context.request.headers);
  headers.set('Host', 'mawan-app.firebaseapp.com');
  const init = {
    method: context.request.method,
    headers,
    redirect: 'manual'
  };
  if (context.request.method !== 'GET' && context.request.method !== 'HEAD') {
    init.body = await context.request.arrayBuffer();
  }
  return fetch(target.toString(), init);
}
