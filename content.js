(() => {
  'use strict';
  if (document.getElementById('orp-local-preview')) return;
  // These containers were inspected in the disposable live project on 17 Dec 2026.
  const ENTRY = '.review-panel-entry-comment';
  const BODY = '.review-panel-comment-body';
  const HEADER = '.review-panel-entry-header';
  const host = document.createElement('div');
  host.id = 'orp-local-preview';
  host.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483646';
  const root = host.attachShadow({ mode: 'closed' });
  root.innerHTML = `<style>
    :host{font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#20392e;color-scheme:light}
    *{box-sizing:border-box}section{width:390px;max-width:calc(100vw - 32px);background:#f7f9f7;border:1px solid #d4dfd7;border-radius:18px;box-shadow:0 16px 60px #10291d30;overflow:hidden}
    header{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;background:#173f30;color:#fff}h2{font-size:19px;letter-spacing:-.5px;margin:0;font-weight:650}header small{display:block;color:#b8d5c6;font-size:11px;margin-top:2px;letter-spacing:.3px}
    main{padding:16px;max-height:70vh;overflow:auto}p{margin:10px 0;font-size:12px;color:#64756b}label{display:block;font-size:11px;font-weight:650;letter-spacing:.25px;color:#53695b}input,select,button{font:inherit;border:1px solid #d5e0d8;border-radius:9px;color:#20392e;background:#fff;padding:9px 11px;min-height:36px}
    input,select{width:100%;margin:5px 0 0}input{font-size:14px;padding:11px 12px}select{font-size:12px}button{cursor:pointer;font-weight:550;transition:background .15s,border-color .15s}button:hover{background:#edf4ee;border-color:#a6c2af}button:disabled{opacity:.4;cursor:default}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #5d9fce;outline-offset:2px}
    header button{background:#ffffff12;color:#fff;border-color:#ffffff30;font-size:12px;padding:5px 12px}header button:hover{background:#ffffff25}
    .privacy{display:flex;align-items:center;gap:6px;font-size:11px;color:#65816e;margin:0 0 13px}.dot{width:6px;height:6px;border-radius:50%;background:#389762}.filters{display:grid;grid-template-columns:1.2fr 1fr;gap:10px;margin-top:12px}
    .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:16px 0 10px}.stat{background:#fff;border:1px solid #e0e7e1;border-radius:11px;padding:10px 12px}.stat strong{display:block;font-size:23px;font-weight:650;letter-spacing:-.7px;line-height:1.2}.stat span{font-size:10px;color:#758278}.stat.open strong{color:#22804d}.bar{display:flex;align-items:center;gap:6px;border-top:1px solid #dfe7e0;padding-top:12px}.bar button{font-size:11px;min-height:30px;padding:5px 10px}#counts{flex:1;margin:0;font-size:11px;color:#667c6c}
    ul{list-style:none;padding:0;margin:12px 0 0;display:grid;gap:10px}li{background:#fff;border:1px solid #dde7df;border-radius:12px;overflow:hidden}li small{display:flex;justify-content:space-between;gap:8px;font-size:10px;color:#6c7b70;padding:12px 13px 0}.badge{background:#eaf5ed;color:#287544;border-radius:4px;padding:1px 5px;font-size:9px;text-transform:uppercase;letter-spacing:.4px}.thread{display:block;width:100%;border:0;border-radius:0;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;padding:8px 13px 12px;font-weight:450;font-size:13px;line-height:1.55}.actions{display:flex;gap:6px;padding:0 12px 12px}.actions button{font-size:11px;min-height:30px;padding:4px 10px}.actions .resolve{background:#edf6ef;color:#247343;border-color:#d3e8d9}#notice:empty{display:none}#notice{padding:10px 12px;background:#edf2ec;border-radius:8px;font-size:11px}.scope{font-size:10px;line-height:1.5;margin:12px 0 0;color:#7a877e}[hidden]{display:none!important}
  </style><section aria-label="Overleaf Review Plus"><header><div><h2>Review Plus</h2><small>YOUR DISCUSSIONS, IN FOCUS · v0.3.0 BETA</small></div><button id="toggle" aria-expanded="true">Minimize</button></header><main>
  <div class="privacy"><span class="dot"></span>On-device processing · No saved copies</div>
  <label>FIND A DISCUSSION<input id="search" type="search" placeholder="Search comments and replies…"></label>
  <div class="filters"><label>PARTICIPANT<select id="author"><option value="">All authors</option></select></label><label>STATUS<select id="status"><option value="">All statuses</option><option value="open">Unresolved</option><option value="resolved">Resolved</option><option value="unknown">Unknown</option></select></label></div>
  <div class="stats"><div class="stat"><strong id="total">0</strong><span>LOADED</span></div><div class="stat open"><strong id="open">0</strong><span>UNRESOLVED</span></div><div class="stat"><strong id="resolved">0</strong><span>RESOLVED</span></div></div>
  <div class="bar"><p id="counts" role="status" aria-live="polite"></p><button id="refresh" title="Refresh loaded discussions">Refresh</button><button id="previous" aria-label="Previous discussion">←</button><button id="next" aria-label="Next discussion">→</button></div>
  <p id="notice" role="status"></p><ul id="list"></ul>
  <p class="scope">Loaded discussions only. Open Overleaf’s Resolved comments to include closed discussions. Each Resolve or Reopen action requires your confirmation. Independent beta; not affiliated with Overleaf.</p>
  </main></section>`;
  document.body.append(host);
  const $ = id => root.getElementById(id);
  let rows = [], matches = [], selected = -1, signature = '', timer;
  const clean = s => s.replace(/\s+/g, ' ').trim();
  const actionsEnabled = ['www.overleaf.com', 'overleaf.com'].includes(location.hostname) && /^\/project\/[a-f0-9]{24}\/?$/i.test(location.pathname);
  const projectAtLoad = location.pathname;
  const pending = new WeakSet();
  function controlName(button) {
    const labelled = (button.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean).map(id => document.getElementById(id)?.textContent || '').join(' ');
    // Live DOM: aria-hidden icon 'check' directly precedes the visually-hidden label.
    // textContent alone returns 'checkResolve comment', which is not its accessible name.
    const copy = button.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"],svg').forEach(node => node.remove());
    return clean(labelled || button.getAttribute('aria-label') || button.getAttribute('title') || copy.textContent);
  }
  function authorFrom(header) {
    if (!header) return 'Unknown author';
    const walker = document.createTreeWalker(header, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      if (n.parentElement.closest('button,svg,[aria-hidden="true"]')) continue;
      const text = clean(n.textContent);
      if (text) return text;
    }
    return 'Unknown author';
  }
  function read() {
    const active = [...document.querySelectorAll(ENTRY)].filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden').map(el => {
      const bodies = [...el.querySelectorAll(BODY)].map(n => clean(n.textContent)).filter(Boolean);
      const authors = [...new Set([...el.querySelectorAll(HEADER)].map(authorFrom))];
      const open = [...el.querySelectorAll('button,[role="button"]')].filter(b => !b.matches(ENTRY)).some(b => /\bResolve comment\b/i.test(controlName(b)));
      return { el, text: bodies.join('\n\n'), authors: authors.length ? authors : ['Unknown author'], status: open ? 'open' : 'unknown' };
    }).filter(row => row.text);
    const resolved = [...document.querySelectorAll('#popover-resolved-threads .review-panel-resolved-comment')].filter(el => el.getClientRects().length).map(el => {
      const content = el.querySelector('.review-panel-entry-content');
      const bodies = [...el.querySelectorAll(BODY)].map(n=>clean(n.textContent));
      const authors = [...new Set([...el.querySelectorAll(HEADER)].map(authorFrom))];
      const reopen = [...el.querySelectorAll('button')].filter(b=>controlName(b)==='Re-open');
      return {el, text:bodies.join('\n\n') || clean(content?.textContent || ''), authors:authors.length?authors:['Unknown author'],status:reopen.length===1?'resolved':'unknown'};
    }).filter(row=>row.text);
    return [...active,...resolved];
  }
  function scan(force = false) {
    rows = read();
    const next = JSON.stringify(rows.map(({text,authors,status}) => ({text,authors,status})));
    if (!force && signature === next) return;
    signature = next;
    const previous = $('author').value;
    $('author').replaceChildren(new Option('All authors', ''));
    [...new Set(rows.flatMap(r => r.authors))].sort().forEach(a => $('author').add(new Option(a, a)));
    if ([...$('author').options].some(o => o.value === previous)) $('author').value = previous;
    render();
  }
  function navigate(row) {
    if (!row.el.isConnected) { scan(true); $('notice').textContent = 'The discussion changed. Choose it again.'; return; }
    if (row.status === 'resolved') { row.el.scrollIntoView({block:'nearest'}); row.el.animate([{outline:'3px solid #098842'},{outline:'3px solid transparent'}],{duration:1800}); $('notice').textContent='Located the original resolved discussion.'; return; }
    // Only activate the inspected outer discussion container, on a user's navigation action.
    // Native resolve/reply/menu buttons are never clicked.
    if (!row.el.matches(ENTRY) || row.el.getAttribute('role') !== 'button') {
      $('notice').textContent = 'Overleaf’s discussion structure changed. Navigation stopped.';
      return;
    }
    row.el.click();
    row.el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
    row.el.focus({preventScroll:true});
    row.el.animate([{outline:'4px solid #098842',outlineOffset:'3px'},{outline:'4px solid transparent',outlineOffset:'3px'}],{duration:1800});
    $('notice').textContent = `Selected discussion ${selected+1} of ${matches.length}: ${row.text.slice(0,65)}`;
  }
  function resolveControls(row) {
    return [...row.el.querySelectorAll('.review-panel-entry-actions button')].filter(b => controlName(b) === 'Resolve comment' && !b.disabled && b.getClientRects().length && getComputedStyle(b).visibility !== 'hidden');
  }
  function resolveThread(row, event) {
    if (!event.isTrusted || !actionsEnabled || location.pathname !== projectAtLoad || pending.has(row.el)) return;
    const fresh = read().find(r => r.el === row.el);
    if (!fresh || fresh.text !== row.text || fresh.status !== 'open' || resolveControls(fresh).length !== 1) {
      $('notice').textContent = 'The discussion changed or its Resolve control is unavailable. Refresh and select it again.';
      return;
    }
    if (!window.confirm(`Resolve this discussion in Overleaf?\n\n${row.authors.join(', ')}\n${row.text.slice(0,500)}\n\nThis affects the shared Overleaf discussion.`)) return;
    const current = read().find(r => r.el === row.el);
    const controls = current ? resolveControls(current) : [];
    if (location.pathname !== projectAtLoad || !current || current.text !== row.text || current.status !== 'open' || controls.length !== 1) {
      $('notice').textContent = 'The discussion changed during confirmation. Nothing was sent.';
      return;
    }
    pending.add(row.el);
    controls[0].click();
    $('notice').textContent = 'Activated Overleaf’s Resolve control. Checking its displayed state…';
    setTimeout(() => {
      pending.delete(row.el);
      scan(true);
      const stillOpen = read().some(r => r.el === row.el && r.status === 'open');
      $('notice').textContent = stillOpen ? 'Overleaf still shows this discussion as unresolved. No automatic retry was made.' : 'The discussion is no longer displayed as unresolved. Verify it in Overleaf’s Resolved comments.';
    },1500);
  }
  function reopenThread(row,event) {
    if(!event.isTrusted || !actionsEnabled || location.pathname !== projectAtLoad || pending.has(row.el)) return;
    const get=()=>read().find(r=>r.el===row.el && r.text===row.text && r.status==='resolved');
    const controls=()=>[...row.el.querySelectorAll('.review-panel-resolved-comment-buttons button')].filter(b=>controlName(b)==='Re-open' && !b.disabled && b.getClientRects().length && getComputedStyle(b).visibility !== 'hidden');
    if(!get() || controls().length!==1){$('notice').textContent='Resolved discussion changed. Refresh and select it again.';return;}
    if(!window.confirm(`Reopen this discussion in Overleaf?\n\n${row.text.slice(0,500)}`))return;
    if(location.pathname !== projectAtLoad || !get() || controls().length!==1){$('notice').textContent='Discussion changed. Nothing was sent.';return;}
    pending.add(row.el);controls()[0].click();
    $('notice').textContent='Activated Overleaf’s Re-open control. Check the native discussion.';
    setTimeout(()=>{pending.delete(row.el);scan(true);},1500);
  }
  function render() {
    const query = clean($('search').value).toLocaleLowerCase();
    matches = rows.filter(r => (!query || (r.text+' '+r.authors.join(' ')).toLocaleLowerCase().includes(query)) && (!$('author').value || r.authors.includes($('author').value)) && (!$('status').value || r.status === $('status').value));
    selected = -1;
    $('total').textContent=rows.length; $('open').textContent=rows.filter(r=>r.status==='open').length; $('resolved').textContent=rows.filter(r=>r.status==='resolved').length;
    $('counts').textContent = `${matches.length} shown · ${rows.filter(r=>r.status==='unknown').length} unknown`;
    $('list').replaceChildren();
    $('notice').textContent = rows.length ? '' : 'No loaded comments detected. Open Review and a file with comments. If comments are visible, this adapter may need updating.';
    if (rows.length && !matches.length) $('notice').textContent = 'No discussions match these filters. Try All statuses, All authors, and an empty search. Unknown status does not mean resolved.';
    matches.forEach((row, index) => {
      const li = document.createElement('li'), meta = document.createElement('small'), button = document.createElement('button');
      meta.textContent = row.authors.join(', '); const badge=document.createElement('span');badge.className='badge';badge.textContent=row.status==='open'?'Unresolved':row.status==='resolved'?'Resolved':'Unknown';meta.append(badge);
      button.className='thread';
      button.textContent = row.text;
      button.title = 'Focus original discussion';
      button.addEventListener('click', () => {selected = index; navigate(row);});
      li.append(meta,button);
      const actions=document.createElement('div');actions.className='actions';
      if(row.status==='open'){ const reply=document.createElement('button');reply.textContent='Reply ↗';reply.addEventListener('click',()=>{selected=index;navigate(row); const inputs=[...row.el.querySelectorAll('.review-panel-comment-input')].map(n=>n.shadowRoot?.querySelector('[role="textbox"][aria-label="Reply"]')).filter(Boolean);if(inputs.length===1){inputs[0].focus();$('notice').textContent='Reply in Overleaf’s original editor. Submit there when ready.';}else{$('notice').textContent='Reply editor unavailable. Use the original Overleaf discussion.';}});actions.append(reply);}
      if (actionsEnabled && row.status === 'open') {
        const resolve = document.createElement('button');
        resolve.textContent = 'Resolve…';resolve.className='resolve';
        resolve.disabled = pending.has(row.el);
        resolve.addEventListener('click',event=>resolveThread(row,event));
        actions.append(resolve);
      }
      if(actionsEnabled && row.status==='resolved'){const reopen=document.createElement('button');reopen.textContent='Reopen…';reopen.addEventListener('click',event=>reopenThread(row,event));actions.append(reopen);}
      li.append(actions); $('list').append(li);
    });
    $('previous').disabled = $('next').disabled = !matches.length;
  }
  ['search','author','status'].forEach(id => $(id).addEventListener(id === 'search' ? 'input' : 'change', render));
  $('refresh').addEventListener('click',()=>scan(true));
  for (const [id,delta] of [['previous',-1],['next',1]]) $(id).addEventListener('click',()=>{if(matches.length){selected = selected < 0 ? (delta > 0 ? 0 : matches.length-1) : (selected+delta+matches.length)%matches.length; navigate(matches[selected]);}});
  $('toggle').addEventListener('click',()=>{const main=root.querySelector('main');main.hidden=!main.hidden;$('toggle').textContent=main.hidden?'Open':'Minimize';$('toggle').setAttribute('aria-expanded',String(!main.hidden));});
  new MutationObserver(() => {clearTimeout(timer);timer=setTimeout(()=>scan(),250);}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','style','aria-label','title']});
  scan(true);
})();
