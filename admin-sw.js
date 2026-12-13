// Never store credentials, API responses, or order data.
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.mode!=='navigate'||new URL(req.url).pathname!=='/admin')return;
 event.respondWith(fetch(req,{cache:'no-store'}).catch(()=>new Response(
 '<meta name="viewport" content="width=device-width,initial-scale=1"><title>Srilatha Admin</title><main style="padding:2rem;font:18px system-ui;color:#6c1247"><h1>Srilatha Admin</h1>Connect to the internet to manage the shop.<p><a href="/admin">Try again</a></p></main>',
 {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});
