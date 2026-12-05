(function tests(){
 const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
 const {JSDOM,VirtualConsole}=require('jsdom');
 const dist=path.resolve(__dirname,'..','dist'),html=fs.readFileSync(path.join(dist,'index.html'),'utf8');
 const scripts=Array.from(html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)).map(x=>x[1]);
 assert.equal(scripts.length,1);assert.match(scripts[0],/^\/assets\/[^/]+\.js$/);
 const bundle=fs.readFileSync(path.join(dist,scripts[0].slice(1)),'utf8');
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 async function until(fn,desc){const t=Date.now();while(Date.now()-t<5000){let v;try{v=fn()}catch{}if(v)return v;await pause(30)}throw Error('Timeout: '+desc)}
 test('offline educational prototype, compiled bundle',async t=>{
  const errors=[],network=[];
  const vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(String(e.message)));vc.on('error',e=>errors.push(String(e)));
  const dom=new JSDOM(html,{url:'http://127.0.0.1:4173/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});
  const w=dom.window,d=w.document;w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;
  w.fetch=()=>{network.push('fetch');return Promise.reject(Error('Network disabled'))};
  w.XMLHttpRequest.prototype.open=()=>{network.push('xhr');throw Error('Network disabled')};
  t.after(()=>dom.window.close());
  function has(s){return d.body.textContent.includes(s)}
  function btn(s){return Array.from(d.querySelectorAll('button')).find(b=>b.textContent.trim()===s)}
  async function click(s){(await until(()=>btn(s),s)).click();await pause(50)}
  async function link(s){(await until(()=>Array.from(d.querySelectorAll('a')).find(a=>a.textContent.trim()===s),s)).click();await pause(50)}
  async function fill(s,v){const i=await until(()=>d.querySelector(s),s);Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set.call(i,v);i.dispatchEvent(new w.Event('input',{bubbles:true}));i.dispatchEvent(new w.Event('change',{bubbles:true}));await pause(30)}
  async function add(name){await click('Nuevo Proyecto');await fill('input[placeholder="Nombre Proyecto"]',name);d.querySelector('input[value="Agregar Proyecto"]').click();await until(()=>btn(name),'new project')}
  w.eval(bundle);
  await t.test('login screen retains placeholder and never accepts credentials',async()=>{await until(()=>has('Iniciar Sesión'),'login');assert.match(d.body.textContent,/No hay autenticación ni registro real/);assert.ok(d.querySelector('#password').disabled);assert.ok(d.querySelector('input[type=submit]').disabled)});
  await t.test('registration placeholder is disabled and explicit',async()=>{await link('Obtener Cuenta');await until(()=>has('Obtener una Cuenta'),'register');assert.ok(d.querySelector('#confirmar').disabled);assert.ok(d.querySelector('input[type=submit]').disabled);assert.equal(w.location.pathname,'/nueva-cuenta')});
  await t.test('demo entry and original four seeded projects',async()=>{await link('Abrir demostración');await until(()=>btn('Tienda Virtual'),'seed');assert.equal(w.location.pathname,'/proyectos');for(const name of ['Tienda Virtual','Intranet','Diseño de Sitio Web','Mern'])assert.ok(btn(name));assert.ok(has('Selecciona un Proyecto'))});
  await t.test('fixture task filter follows selected project',async()=>{await click('Tienda Virtual');assert.ok(has('Proyecto: Tienda Virtual'));assert.equal(d.querySelectorAll('ul.listado-tareas li.tarea').length,3);assert.ok(has('Elegir Plataforma'));assert.ok(has('Elegir Colores'));await click('Intranet');assert.equal(d.querySelectorAll('ul.listado-tareas li.tarea').length,3);assert.ok(has('Elegir Plataforma de Pago'));assert.ok(!d.querySelector('ul.listado-tareas').textContent.includes('Elegir Hosting'))});
  await t.test('unfinished task operations remain disabled',()=>{assert.match(d.body.textContent,/tareas de ejemplo son de solo lectura/);assert.ok(d.querySelector('input[value="Agregar Tarea"]').disabled);for(const b of d.querySelectorAll('ul.listado-tareas button'))assert.equal(b.disabled,true)});
  await t.test('create project in memory and select it',async()=>{await add('Proyecto sintético');await click('Proyecto sintético');assert.ok(has('Proyecto: Proyecto sintético'));assert.ok(has('No hay tareas'))});
  await t.test('delete selected project without affecting others',async()=>{await click('Eliminar Proyecto ×');await until(()=>!btn('Proyecto sintético'),'removed');assert.ok(btn('Intranet'));assert.ok(has('Selecciona un Proyecto'))});
  await t.test('navigation does not reset local project state',async()=>{await add('Proyecto local persistente');await link('Salir de la demo');await until(()=>has('Iniciar Sesión'),'return');await link('Abrir demostración');await until(()=>btn('Proyecto local persistente'),'same session')});
  await t.test('no external requests, no stored credentials or runtime errors',()=>{assert.deepEqual(network,[]);assert.equal(w.localStorage.length,0);assert.equal(w.sessionStorage.length,0);assert.deepEqual(errors,[]);assert.ok(!/https?:\/\/(?:fonts\.googleapis|cdnjs\.cloudflare)/.test(html))});
 });
})();
