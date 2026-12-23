'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const dir=__dirname;
const source=fs.readFileSync(path.join(dir,'content.js'),'utf8'),manifest=JSON.parse(fs.readFileSync(path.join(dir,'manifest.json'),'utf8'));
assert.equal(manifest.manifest_version,3);assert.equal(manifest.version,'0.3.2');assert.ok(manifest.name.endsWith('BETA'));assert.ok(manifest.description.length<=132);
assert.deepEqual(manifest.content_scripts[0].matches,['https://www.overleaf.com/project/*','https://overleaf.com/project/*']);
assert.ok(!manifest.permissions&&!manifest.host_permissions&&!manifest.externally_connectable&&!manifest.web_accessible_resources);
assert.deepEqual(manifest.background,{service_worker:'background.js'});assert.equal(manifest.action.default_title,'Open or close Review Plus');
new vm.Script(fs.readFileSync(path.join(dir,'background.js'),'utf8'));
for(const f of [manifest.background.service_worker,...Object.values(manifest.icons),...manifest.content_scripts.flatMap(x=>x.js)])assert.ok(fs.existsSync(path.join(dir,f)),f);
assert.ok(!/\b(fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|localStorage|sessionStorage|indexedDB|eval)\b/.test(source));
assert.ok(!/chrome\.(storage|cookies|history|tabs)|https?:\/\//.test(source));
assert.ok(!source.includes('6b2369065f850f8dffd8f6f8'));
new vm.Script(source);
const fn=source.slice(source.indexOf('  function resolveThread('),source.indexOf('  function render('));
function attempt(action,opts={}){
 let clicks=0,confirms=0,reads=0;const location={pathname:'/project/test'};
 const native={disabled:!!opts.disabled,getClientRects:()=>opts.hidden?[]:[{}],click:()=>clicks++};
 const el={querySelectorAll:()=>opts.ambiguous?[native,native]:[native]};
 const row={el,text:'Dummy discussion',authors:['Tester'],status:action==='resolve'?'open':'resolved'};
 const pending=new WeakSet();if(opts.pending)pending.add(el);
 const context={location,projectAtLoad:'/project/test',actionsEnabled:opts.enabled!==false,pending,
  read:()=>{reads++;return opts.stale?[]:[{...row,text:opts.changed&&reads>1?'Changed':row.text}];},
  controlName:()=> 'Re-open',getComputedStyle:()=>({visibility:'visible'}),
  resolveControls:()=>opts.ambiguous||opts.disabled||opts.hidden?[]:[native],
  window:{confirm:()=>{confirms++;if(opts.routeChange)location.pathname='/project/other';return opts.confirm!==false;}},
  $:()=>({textContent:''}),setTimeout:()=>{},scan:()=>{}};
 if(opts.wrongRoute)location.pathname='/project/other';
 vm.createContext(context);vm.runInContext(fn+';globalThis.run='+ (action==='resolve'?'resolveThread':'reopenThread'),context);
 context.run(row,{isTrusted:opts.trusted!==false});
 if(opts.repeat)context.run(row,{isTrusted:true});
 return {clicks,confirms};
}
let cases=0;
for(const action of ['resolve','reopen']){
 for(const opts of [{trusted:false},{enabled:false},{pending:true},{wrongRoute:true},{stale:true},{ambiguous:true},{disabled:true},{hidden:true}]){assert.equal(attempt(action,opts).clicks,0);cases++;}
 for(const opts of [{confirm:false},{changed:true},{routeChange:true}]){assert.deepEqual(attempt(action,opts),{clicks:0,confirms:1});cases++;}
 assert.deepEqual(attempt(action),{clicks:1,confirms:1});cases++;
 assert.deepEqual(attempt(action,{repeat:true}),{clicks:1,confirms:1});cases++;
}
console.log(`Manifest, packaged paths, network/storage absence, syntax, and ${cases} Resolve/Reopen guard cases passed.`);
