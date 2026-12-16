'use strict';
const $=id=>document.getElementById(id);
const {resources:R,references,domains,spatial,temporal,extent}=window.ATLAS;
const E=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(url,t)=>`<a target="_blank" rel="noopener noreferrer" href="${E(url)}">${E(t)} ↗</a>`;
const dash=t=>`<button class="dash" data-tip="${E(t)}" aria-label="${E(t)}">—</button>`;
const pills=v=>`<div class="pills">${v.map(t=>`<span>${E(t)}</span>`).join('')}</div>`;
const type=t=>`<span class="type ${t}">${t}</span>`;
const labels=['Resource','GeoKG Type','Domain','Core Entities','Graph Size','Access'];
const distinct=a=>[...new Set(a)];
const groups=[
 ['domain','Domain',Object.keys(domains)],['access','Access',['Download','API','Query','Code','Paper']],
 ['spatial','Spatial Representation',spatial],['temporal','Temporal Representation',temporal],
 ['extent','Spatial Extent',extent],['kind','Resource Type',distinct(R.map(r=>r.kind))],
 ['size','Graph Size',['Entities / Nodes','Triples','Entity Types','Relation Types']]
];
const selected=new Set(), filters={};
let active='All', matches=R, current=null, lastFocus=null;
const dialog=$('dialog'), viewer=$('viewer');
const imgSrc=file=>window.IMAGES?.[file]||file;
const exact=v=>v.toLocaleString('en-US');
function compact(n){
 const power=n>=1e9?1e9:n>=1e6?1e6:n>=1e3?1e3:1;
 const v=n/power;
 return (power===1?exact(n):Number(v.toFixed(v<10?2:1))+({1000:'K',1000000:'M',1000000000:'B'}[power]));
}
function scale(r){
 const items=r.size.filter(x=>['Nodes','Entities','Triples'].includes(x.field));
 if(!items.length)return dash(r.sizeNote);
 return items.filter(m=>r.id!=='uukg'||m.field==='Triples').map(m=>{
  const region=r.id==='uukg'?' · '+m.scope.split(' ')[0]:'';
  const v=(m.qualifier||'')+compact(m.value);
  return `<span class="amount" data-tip="${E((m.qualifier||'')+exact(m.value)+' '+m.metric+' · '+m.scope)}" tabindex="0"><b translate="no">${v}</b> ${m.field.toLowerCase()}${region}</span>`;
 }).join('');
}
function access(r){
 return r.access.map(k=>link(r.links.find(v=>v.mode===k).url,k)).join(' ');
}
function fields(r,k){
 if(k==='extent')return [r.coverage.extent];
 if(k==='size')return r.size.map(m=>['Nodes','Entities'].includes(m.field)?'Entities / Nodes':m.field);
 return [].concat(r[k]);
}
function setup(){
 document.querySelectorAll('[download]').forEach(a=>{if(window.FILES)a.href=window.FILES[a.download]});
 $('stats').textContent=R.length+' resources  ·  '+Object.keys(domains).length+' domains';
 $('types').innerHTML=['All','Fact','Scene','Process'].map(k=>`<button data-type="${k}" aria-pressed="${k===active}">${k} <small>${k==='All'?R.length:R.filter(r=>r.type===k).length}</small></button>`).join('');
 $('filters').innerHTML=groups.map(([k,label,opts])=>`<fieldset><legend>${label}</legend>${opts.map(v=>`<label><input type="checkbox" name="${k}" value="${E(v)}">${E(v)}</label>`).join('')}</fieldset>`).join('')+'<p>Match any value within a group and all selected groups.</p>';
 $('bibliography').innerHTML=references.map(x=>`<li>${link(x.url,x.title)} <small>${E(x.authors)} · ${E(x.year)} · ${E(x.venue)}</small></li>`).join('');
 $('refcount').textContent=references.length;
}
function filterRows(q){
 const tokens=q.toLowerCase().trim().split(/\s+/);
 return R.filter(r=>{
  if(active!=='All'&&r.type!==active)return false;
  for(const [k,values] of Object.entries(filters)){
   if(values.size&&!fields(r,k).some(t=>values.has(t)))return false;
  }
  const s=[r.name,r.full,r.id,r.type,r.kind,r.summary,r.team,...r.domain,...r.domain.map(d=>domains[d]),...r.entities,...r.relations.flat(),...r.spatial,...r.temporal,...r.coverage.area,...r.access,r.license].join(' ').toLowerCase();
  return tokens.every(t=>s.includes(t));
 });
}
function selection(){
 $('compare').disabled=selected.size<2;
 $('compare').textContent='Compare'+(selected.size?' ('+selected.size+')':'');
 $('unselect').hidden=!selected.size;
 $('hint').textContent=selected.size?selected.size+' / 4 selected':'Select 2–4 resources to compare';
 document.querySelectorAll('[data-pick]').forEach(el=>{
  el.checked=selected.has(el.dataset.pick);
  el.disabled=!el.checked&&selected.size>=4;
  el.closest('tr').classList.toggle('chosen',el.checked);
 });
}
function render(){
 matches=filterRows($('query').value);
 const n=Object.values(filters).reduce((s,v)=>s+v.size,0);
 $('nfilter').textContent=n?'('+n+')':'';
 $('reset').hidden=!(n||active!=='All'||$('query').value);
 $('status').textContent=matches.length+' of '+R.length+' resources';
 document.querySelectorAll('[data-type]').forEach(el=>el.setAttribute('aria-pressed',String(active===el.dataset.type)));
 $('results').innerHTML=matches.length?`<table class="catalog"><thead><tr>${labels.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${matches.map(r=>`<tr data-id="${r.id}"><th scope="row"><div class="name"><input type="checkbox" aria-label="Compare ${E(r.name)}" data-pick="${r.id}"><a translate="no" href="#resource-${r.id}" title="${E(r.full)}">${E(r.name)}</a></div></th><td data-field="GeoKG Type">${type(r.type)}</td><td data-field="Domain">${r.domain.map(E).join(' · ')}</td><td data-field="Core Entities">${pills(r.entities)}</td><td data-field="Graph Size">${scale(r)}</td><td data-field="Access"><div class="access">${access(r)}</div></td></tr>`).join('')}</tbody></table>`:'<p class="empty">No resources match these filters. Try a broader search or clear the filters.</p>';
 selection();
}

function sizes(r,side){
 const columns=['Entities / Nodes','Triples','Entity Types','Relation Types'];
 const cards=columns.map(col=>{
  const rows=r.size.filter(x=>col==='Entities / Nodes'?['Entities','Nodes'].includes(x.field):x.field===col);
  const label=col===columns[0]&&rows.length?rows[0].field:col;
  const missing=col==='Triples'&&r.subsetTriples.length?'The source counts components or samples separately. See the values below.':col==='Triples'&&['ship-collision-accident-knowledge-graph','geospatial-data-retrieval-knowledge-graph'].includes(r.id)?'The source counts edges. A graph-wide triple count is unavailable.':r.sizeNote||('The reviewed source does not give a comparable '+col.toLowerCase()+' count for this graph.');
  const counts=rows.map(m=>`<div class="statValue"><b translate="no">${E(m.qualifier)}${exact(m.value)}</b><small>${E(m.scope)} · ${link(m.url,m.locator)}</small></div>`).join('');
  return `<div class="stat ${col==='Triples'?'tripleCount':''}"><span>${label}</span>${counts||dash(missing)}</div>`;
 }).join('');
 const extra=r.subsetTriples.length?`<div class="subset"><strong>Triples by component or sample</strong>${r.subsetTriples.map(m=>`<div><b translate="no">${E(m.qualifier)}${exact(m.value)}</b> · ${E(m.scope)} · ${link(m.url,m.locator)}</div>`).join('')}</div>`:'';
 return `<div class="statsGrid">${cards}</div>${extra}`;
}
function dateSpan(t){
 if(t.period)return t.period;
 const dates=!t.start?'Through '+t.end:!t.end?'From '+t.start:t.start===t.end?t.start:t.start+' – '+t.end;
 return (t.area?t.area+' · ':'')+dates;
}
function coverage(r){
 const c=r.coverage;
 return `<div class="coverage"><div><small>Spatial Extent</small>${c.extent||dash('The source does not establish one spatial extent across collections.')}</div><div><small>Geographic Area</small>${c.area.map(E).join(', ')||dash('Area varies by dataset or collection.')}</div><div><small>Temporal Extent</small>${c.time.map(x=>E(dateSpan(x))).join('<br>')||dash('The reviewed source gives no common date range or named period. A publication date alone cannot establish coverage.')}</div></div><p class="note">${E(c.note)}</p>`;
}
function relations(r,side){
 if(!r.relations.length)return dash('The publisher preview does not expose verifiable subject–predicate–object triples.');
 const rows=r.relations.map(tr=>tr.map(s=>E(s.replace(/^@/,''))));
 if(side)return rows.map(tr=>`<div class="triple">${tr[0]} <em>→ ${tr[1]} →</em> ${tr[2]}</div>`).join('');
 return `<table class="relations"><thead><tr><th>Subject</th><th>Predicate</th><th>Object</th></tr></thead><tbody>${rows.map(tr=>'<tr>'+tr.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table><small>${r.relationKind} · ${link(r.sources[1].url,r.sources[1].title)}</small>`;
}

function representation(r,dim){
 const {count,observations}=r.representation[dim];
 const msg=dim==='spatial'?'No spatial type verified in the reviewed model. A study area alone does not identify a geometry.':'No time representation verified in the reviewed model. Data collection dates appear under Coverage.';
 const badge=count?`<strong class="typeNum">${count} ${count===1?'type':'types'}</strong>`:dash(msg);
 const values=observations.map(m=>`<div class="evidenceItem"><span>${E(m.label)}</span><a href="${E(m.url)}" target="_blank" rel="noopener" title="${E(m.source)}"><b translate="no">${E(m.value)}</b> ↗</a></div>`).join('');
 return `<div class="repr"><div class="reprTop">${badge}${count?pills(r[dim]):''}</div>${values}</div>`;
}
const sections=[
 ['Basic Information',[
  ['Resource Name',r=>`<strong translate="no">${E(r.full)}</strong>`],
  ['Resource Type',r=>r.kind==='Research works'?'Research work':'Data product / platform'],
  ['GeoKG Type',r=>type(r.type)],['Domain',r=>pills(r.domain)],
  ['Spatial Representation',r=>representation(r,'spatial')],
  ['Temporal Representation',r=>representation(r,'temporal')]]],
 ['Scale & Coverage',[['Graph Size',sizes],['Coverage',coverage]]],
 ['Knowledge Representation',[
  ['Core Entities',r=>pills(r.entities)],
  ['Core Relations',(r,side)=>r.relations.length?'<details class="examples"><summary>Relation examples</summary>'+relations(r,side)+'</details>':relations(r,side)]]],
 ['Access & Reference',[
  ['Availability',(r,side)=>side?access(r):r.links.map(v=>`<div class="source"><b>${v.mode}</b> ${link(v.url,v.title)}</div>`).join('')],
  ['Source & License',(r,side)=>`<div class="license">${r.license?E(r.license):dash('The reviewed sources do not establish a license for this resource. Check the provider before reuse.')}${!side&&r.licenseNote?'<small>'+E(r.licenseNote)+'</small>':''}</div>${(side?r.sources.slice(0,1):r.sources).map(s=>'<div class="citation">'+link(s.url,s.title)+'</div>').join('')}`]]]
];

const graphicLabels={schema:'Original schema',overview:'Schema overview','schema-table':'Schema table',conceptual:'Conceptual model',instance:'Instance graph',example:'Instance overview'};
const graphicHeading=f=>({conceptual:'Conceptual model',instance:'Instance graph',example:'Instance graph','schema-table':'Schema table'}[f.role]||'Schema');
function graphics(r){
 if(!r.figures.length)return `<section class="visual"><h3>Schema</h3><div class="missingFig">The publisher preview does not show a verifiable schema diagram. ${link(r.sources[1].url,'View source')}</div></section>`;
 const main=r.figures[0];
 const titles=r.figures.map(f=>graphicLabels[f.role]);
 const heading=graphicHeading(main);
 const switches=r.figures.length>1?`<div class="figTabs" role="group" aria-label="Available figures">${r.figures.map((f,i)=>`<button type="button" data-graphic="${i}" aria-pressed="${i===0}">${titles[i]}</button>`).join('')}</div>`:'';
 const drawings=r.figures.map((f,i)=>`<figure data-art="${i}" ${i?'hidden':''}><button type="button" class="zoom" translate="no" data-zoom="${i}" aria-label="Enlarge ${E(f.title)}"><img src="${imgSrc(f.file)}" alt="${E(f.title)}"><span>Enlarge ↗</span></button><figcaption><strong>${titles[i]}</strong> · ${link(f.source,f.title)}<small>${E(f.credit)} ${f.license?link(f.licenseUrl||'https://creativecommons.org/licenses/by/4.0/',f.license):E(f.rights)}</small></figcaption></figure>`).join('');
 return `<section class="visual"><h3>${heading}</h3>${switches}${drawings}</section>`;
}
function details(r){
 const blocks=sections.map(([title,items])=>`<section><h3>${E(title)}</h3><dl>${items.map(([name,f])=>`<div class="${name==='Graph Size'?'sizeField':''}"><dt>${name}</dt><dd>${f(r,false)}</dd></div>`).join('')}</dl></section>`);
 return `<h2 id="dialogTitle" translate="no">${E(r.name)}</h2><p class="summary">${E(r.summary)}</p><div class="profileTop">${blocks[0]}${graphics(r)}</div>${blocks.slice(1).join('')}<details><summary>Research notes</summary><dl><div><dt>Team</dt><dd>${E(r.team)}</dd></div><div><dt>Version</dt><dd>${E(r.release)}</dd></div>${Object.entries(r.more).map(([k,v])=>`<div><dt>${E(k)}</dt><dd>${E(v)}</dd></div>`).join('')}</dl></details>`;
}
function comparison(){
 const rows=[...selected].map(k=>R.find(r=>r.id===k));
 return `<h2 id="dialogTitle">Compare resources</h2><div class="scroll"><table class="side"><thead><tr><th>Field</th>${rows.map(r=>`<th scope="col"><a href="#resource-${r.id}" translate="no">${E(r.name)} →</a></th>`).join('')}</tr></thead><tbody>${sections.map(([title,items])=>`<tr><th colspan="${rows.length+1}" class="group">${E(title)}</th></tr>`+items.map(([label,f])=>`<tr><th scope="row">${label}</th>${rows.map(r=>'<td>'+f(r,true)+'</td>').join('')}</tr>`).join('')).join('')}</tbody></table></div>`;
}
function guide(){
 return `<h2 id="dialogTitle">Field guide</h2>
 <p>Open a resource to inspect its sources. Select two to four rows to compare all twelve fields. Hover over a dash or tap it to see why a value is missing.</p>
 <h3>GeoKG Type</h3><p>${type('Fact')} Places, entities and attributes. &nbsp; ${type('Scene')} Objects in a shared context. &nbsp; ${type('Process')} Events, changes and causal sequences.</p>
 <h3>Graph Size</h3><p>Counts refer to a named graph snapshot or a shared schema. The catalogue rounds large numbers. Open a record for exact values and qualifiers. K, M and B mean thousand, million and billion. The symbol ≈ indicates an estimate and &gt; a lower bound. A dash leaves the value unknown.</p>
 <p>The Triples field counts statements in the reported graph. Component and sample counts appear separately and do not contribute to graph totals. The catalogue preserves the authors’ use of entities or nodes. Edge counts are never converted into triples.</p>
 <h3>Knowledge Representation</h3><p>Type counts show how many of the eight spatial or seven temporal categories the reviewed evidence supports. Counts refer to the schema. Measurements, case examples and release-specific values have separate labels. Select a linked value to see its source. A dash means the type could not be verified. Dates of input collection appear in Coverage. Core relations include original predicates and short descriptions of published links. Expand Relation examples to see individual triples. </p>
 <dl>${[...spatial,...temporal].map((v,i)=>`<div><dt>${v}</dt><dd>${['Names, addresses and administrative codes','Point coordinates','Linear geometry','Area geometry','Index cells and regular grids','Containment, intersection or adjacency','Relative position, bearing or distance','Connectivity and paths','Dates and instants','Start and end times or validity','Order, duration or overlap','Measurements or observations over time','Historical versions or states','Changes between states','Named historical or geological periods'][i]}</dd></div>`).join('')}</dl>
 <h3>Domain</h3><p>Short names map to the subject fields used in the empirical evidence catalogue. Search accepts either label.</p><dl>${Object.entries(domains).map(([k,v])=>`<div><dt>${k}</dt><dd>${E(v)}</dd></div>`).join('')}</dl>
 <h3>Access</h3><p>Download links include documented access instructions. API and Query cover services and query endpoints. Code links to project repositories. Paper indicates that the catalogue only identifies a publication. Check the terms for the specific dataset and version. Diagram licenses are separate.</p>`;
}

function hideTip(){ $('tip').hidden=true; }
function tip(el){
 const node=$('tip');(dialog.open?dialog:document.body).append(node);
 node.textContent=el.dataset.tip;node.hidden=false;
 const p=el.getBoundingClientRect(),margin=12;
 node.style.left=Math.max(margin,Math.min(p.left,innerWidth-node.offsetWidth-margin))+'px';
 node.style.top=(p.bottom+node.offsetHeight+margin<innerHeight?p.bottom+6:Math.max(margin,p.top-node.offsetHeight-6))+'px';
}
function route(){
 hideTip();
 const page=location.hash.slice(1);
 current=R.find(r=>page==='resource-'+r.id);
 const side=page==='compare'&&selected.size>=2;
 if(!current&&!side&&page!=='guide'){
  if(dialog.open){dialog.close();document.body.classList.remove('locked');lastFocus?.focus({preventScroll:true})}
  if(page==='references')$('refs').open=true;
  return;
 }
 if(!dialog.open)lastFocus=document.activeElement;
 const idx=matches.indexOf(current);
 $('prev').hidden=$('next').hidden=idx<0||matches.length<2;
 $('crumb').textContent=current?(idx>=0?'Resource '+(idx+1)+' / '+matches.length:'Resource'):'GeoKG Resource Atlas';
 dialog.classList.toggle('wide',side);dialog.classList.toggle('profile',Boolean(current));
 $('content').innerHTML=current?details(current):side?comparison():guide();
 document.body.classList.add('locked');
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 $('close').focus({preventScroll:true});
}
function leave(){
 history.replaceState(null,'',location.href.split('#')[0]+'#catalogue');route();
}
function step(n){
 const r=matches[(matches.indexOf(current)+n+matches.length)%matches.length];
 history.replaceState(null,'','#resource-'+r.id);route();
}
$('prev').onclick=()=>step(-1);
$('next').onclick=()=>step(1);
$('close').onclick=leave;
dialog.oncancel=e=>{e.preventDefault();leave()};
dialog.onclick=e=>{if(e.target===dialog){const p=dialog.getBoundingClientRect();if(e.clientX<p.left||e.clientX>p.right||e.clientY<p.top||e.clientY>p.bottom)leave()}};

const pane=$('large');
let factor=1,fitMode=true,drag=null;
function scaleImage(n,anchor){
 const img=pane.querySelector('img');
 if(!img?.naturalWidth)return;
 const x=anchor?.x??pane.clientWidth/2,y=anchor?.y??pane.clientHeight/2;
 const ox=(pane.scrollLeft+x-Math.max(0,(pane.clientWidth-img.width)/2))/(img.width||1);
 const oy=(pane.scrollTop+y-Math.max(0,(pane.clientHeight-img.height)/2))/(img.height||1);
 const auto=Math.min(pane.clientWidth/img.naturalWidth,pane.clientHeight/img.naturalHeight);
 fitMode=n==='fit';
 factor=fitMode?auto:Math.min(Math.max(6,auto*2),Math.max(Math.min(.1,auto),n));
 img.style.width=Math.max(1,Math.floor(img.naturalWidth*factor))+'px';
 $('ratio').textContent=Math.round(100*factor)+'%';
 pane.scrollLeft=fitMode?0:ox*img.width-x;
 pane.scrollTop=fitMode?0:oy*img.height-y;
 img.style.cursor=img.width>pane.clientWidth||img.height>pane.clientHeight?'grab':'zoom-in';
}
function showPicture(f){
 const img=document.createElement('img');
 img.alt=f.title;img.draggable=false;img.translate=false;
 pane.replaceChildren(img);
 $('viewerTitle').textContent=current.name+' · '+graphicLabels[f.role];
 $('saveFig').href=imgSrc(f.file);
 $('saveFig').download=f.file.split('/').pop();
 if(!viewer.open)viewer.showModal();
 img.onload=()=>{if(viewer.open&&pane.contains(img))scaleImage('fit')};
 img.onerror=()=>{pane.innerHTML='<p class="loadError">Image unavailable. '+link(f.source,'Open source')+'</p>'};
 img.src=imgSrc(f.file);
}
$('dismiss').onclick=()=>viewer.close();
viewer.onclose=()=>{if(!viewer.open){pane.replaceChildren();drag=null}};
$('fit').onclick=()=>scaleImage('fit');
$('pixel').onclick=()=>scaleImage(1);
$('smaller').onclick=()=>scaleImage(factor/1.4);
$('bigger').onclick=()=>scaleImage(factor*1.4);
viewer.onkeydown=e=>{
 if(['+','=','-','0'].includes(e.key)){
  e.preventDefault();scaleImage(e.key==='0'?'fit':factor*(e.key==='-'?1/1.4:1.4));
 }
};
pane.onwheel=e=>{
 if(e.ctrlKey)return;
 e.preventDefault();const b=pane.getBoundingClientRect();
 scaleImage(factor*(e.deltaY<0?1.16:1/1.16),{x:e.clientX-b.left,y:e.clientY-b.top});
};
pane.onpointerdown=e=>{
 if(e.pointerType==='touch'||e.button!==0||e.target.tagName!=='IMG')return;
 drag={x:e.clientX,y:e.clientY,sx:pane.scrollLeft,sy:pane.scrollTop};
 pane.setPointerCapture(e.pointerId);
};
pane.onpointermove=e=>{
 if(!drag)return;
 pane.scrollLeft=drag.sx+drag.x-e.clientX;pane.scrollTop=drag.sy+drag.y-e.clientY;
};
pane.onpointerup=e=>{
 if(!drag)return;
 if(Math.hypot(drag.x-e.clientX,drag.y-e.clientY)<4){
  const b=pane.getBoundingClientRect();
  scaleImage(fitMode?Math.max(1,2*factor):'fit',{x:e.clientX-b.left,y:e.clientY-b.top});
 }
 drag=null;
};
pane.onpointercancel=()=>drag=null;
window.addEventListener('resize',()=>{if(viewer.open&&fitMode)scaleImage('fit')});
document.addEventListener('error',e=>{
 const img=e.target;
 if(img.tagName!=='IMG'||!img.closest('.visual'))return;
 const box=img.closest('figure'),f=current?.figures[Number(box.dataset.art)];
 if(!f)return;
 if(!img.dataset.retry&&window.IMAGES?.[f.file]){
  img.dataset.retry='1';
  const [meta,encoded]=window.IMAGES[f.file].split(',');
  const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
  const url=URL.createObjectURL(new Blob([bytes],{type:meta.slice(5,-7)}));
  window.IMAGES[f.file]=url;img.src=url;return;
 }
 if(img.dataset.retry!=='2'&&window.IMAGES){
  img.dataset.retry='2';img.src=f.file;return;
 }
 const alt=current.figures.findIndex((v,i)=>i!==Number(box.dataset.art)&&!$('content').querySelector('[data-art="'+i+'"] .loadError'));
 box.querySelector('.zoom').outerHTML='<p class="loadError">Image unavailable. '+link(f.source,'See original source')+'</p>';
 if(!box.hidden&&alt>=0)$('content').querySelector('[data-graphic="'+alt+'"]')?.click();
},true);
$('guide').onclick=()=>location.hash='#guide';
$('compare').onclick=()=>location.hash='#compare';
$('unselect').onclick=()=>{selected.clear();selection()};
$('filterBtn').onclick=()=>{
 $('filters').hidden=!$('filters').hidden;
 $('filterBtn').setAttribute('aria-expanded',String(!$('filters').hidden));
};
$('types').onclick=e=>{const btn=e.target.closest('[data-type]');if(btn){active=btn.dataset.type;render()}};
$('query').oninput=render;
$('filters').onchange=e=>{
 const f=e.target, values=filters[f.name]??=new Set();
 if(f.checked)values.add(f.value);else values.delete(f.value);
 render();
};
$('results').onchange=e=>{
 const el=e.target,k=el.dataset.pick;if(!k)return;
 if(el.checked&&selected.size<4)selected.add(k);else selected.delete(k);
 selection();
};
$('reset').onclick=()=>{
 active='All';$('query').value='';
 for(const v of Object.values(filters))v.clear();
 document.querySelectorAll('#filters input').forEach(x=>x.checked=false);render();
};
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-tip]');
 if(el){tip(el);return}hideTip();
 const row=e.target.closest('[data-id]');
 if(row&&!e.target.closest('a,button,input')&&!window.getSelection().toString())location.hash='#resource-'+row.dataset.id;
 const tab=e.target.closest('[data-graphic]');
 if(tab){
  const panel=tab.closest('.visual');
  panel.querySelector('h3').textContent=graphicHeading(current.figures[tab.dataset.graphic]);
  panel.querySelectorAll('[data-graphic]').forEach(x=>x.setAttribute('aria-pressed',String(x===tab)));
  panel.querySelectorAll('[data-art]').forEach(x=>x.hidden=x.dataset.art!==tab.dataset.graphic);
 }
 const zoom=e.target.closest('[data-zoom]');
 if(zoom&&current){
  const f=current.figures[zoom.dataset.zoom];
  showPicture(f);
 }
});
for(const event of ['mouseover','focusin'])document.addEventListener(event,e=>{const v=e.target.closest('[data-tip]');if(v)tip(v)});
for(const event of ['mouseout','focusout'])document.addEventListener(event,e=>{if(e.target.closest('[data-tip]'))hideTip()});
document.addEventListener('scroll',hideTip,true);
window.addEventListener('resize',hideTip);
window.addEventListener('hashchange',route);
setup();render();route();
