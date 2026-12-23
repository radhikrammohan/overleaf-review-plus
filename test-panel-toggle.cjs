'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const dir=__dirname;
const source=fs.readFileSync(path.join(dir,'content.js'),'utf8');
const lifecycle=source.slice(source.indexOf('  const observer = new MutationObserver'),source.lastIndexOf('})();'));
let handler,close,scans=0,observes=0,disconnects=0,clears=0,searchFocus=0;
const host={hidden:true},originalFocus={isConnected:true,focus:()=>{}};
const context={host,document:{body:{},activeElement:originalFocus},timer:1,
 MutationObserver:class{observe(){observes++;}disconnect(){disconnects++;}},clearTimeout:()=>clears++,setTimeout:()=>1,
 scan:()=>scans++,$:id=>id==='toggle'?{addEventListener:(_,fn)=>close=fn}:{focus:()=>searchFocus++},
 chrome:{runtime:{id:'own-extension',onMessage:{addListener:fn=>handler=fn}}}};
vm.createContext(context);vm.runInContext(lifecycle,context);
assert.equal(host.hidden,true);assert.equal(scans,0);assert.equal(observes,0);
handler({type:'review-plus:toggle'},{id:'other-extension'},()=>{});assert.equal(host.hidden,true);
handler({type:'unrelated'},{id:'own-extension'},()=>{});assert.equal(host.hidden,true);
let response;
handler({type:'review-plus:toggle'},{id:'own-extension'},r=>response=r);
assert.equal(response.open,true);assert.equal(host.hidden,false);assert.equal(scans,1);assert.equal(observes,1);assert.equal(searchFocus,1);
close();assert.equal(host.hidden,true);assert.equal(disconnects,1);assert.equal(clears,1);
handler({type:'review-plus:toggle'},{id:'own-extension'},r=>response=r);assert.equal(response.open,true);assert.equal(scans,2);
handler({type:'review-plus:toggle'},{id:'own-extension'},r=>response=r);assert.equal(response.open,false);assert.equal(disconnects,2);
// Service worker must target only the clicked tab/main frame and never relay review content.
(async()=>{
 let click,sends=[],titles=[],reject=false;
 const worker={chrome:{action:{onClicked:{addListener:fn=>click=fn},setTitle:async t=>titles.push(t)},tabs:{sendMessage:async(...args)=>{sends.push(args);if(reject)throw Error('No receiving content script');return {open:true};}}}};
 vm.createContext(worker);vm.runInContext(fs.readFileSync(path.join(dir,'background.js'),'utf8'),worker);
 await click({});assert.equal(sends.length,0);
 await click({id:42});assert.equal(sends[0][0],42);assert.equal(sends[0][1].type,'review-plus:toggle');assert.equal(sends[0][2].frameId,0);assert.equal(titles[0].title,'Close Review Plus');
 reject=true;await click({id:99});assert.match(titles[1].title,/Open or refresh/);
 console.log('Panel starts closed; open/close/reopen, observer suspension, sender validation, clicked-tab routing, and unavailable-page handling passed.');
})().catch(e=>{console.error(e);process.exitCode=1;});
