'use strict';
const $=id=>document.getElementById(id);
const {resources:R,references,domains,spatial,temporal,extent}=window.ATLAS;
const E=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(url,t)=>`<a target="_blank" rel="noopener noreferrer" href="${E(url)}">${E(t)} ↗</a>`;
const dash=t=>`<button class="dash" data-tip="${E(t)}" aria-label="${E(t)}">—</button>`;
const pills=v=>`<div class="pills">${v.map(t=>`<span>${E(t)}</span>`).join('')}</div>`;
const type=t=>`<span class="type ${t}">${t}</span>`;
const labels=['Resource','GeoKG Type','Primary Domain','Knowledge Content','Coverage','Access Evidence'];
const distinct=a=>[...new Set(a)];
const groups=[
 ['domain','Primary Domain',Object.keys(domains)],['accessEvidence','Access Evidence',["Graph files listed","Data record","Service documented","Study description"]],
 ['spatial','Spatial Representation',spatial],['temporal','Temporal Representation',temporal],

 ['size','Graph Size · all scopes',['Entities / Nodes','Triples','Entity Types','Relation Types']]
];
const selected=new Set(), filters={};
let active='All', matches=R, current=null, lastFocus=null;
const dialog=$('dialog'), viewer=$('viewer');
const imgSrc=file=>window.IMAGES?.[file]||file;
const exact=v=>v.toLocaleString('en-US');
function fields(r,k){
 if(k==='extent')return [r.coverage.extent];
 if(k==='size')return r.size.concat(r.scopedCounts).map(m=>['Nodes','Entities'].includes(m.field)?'Entities / Nodes':m.field);
 return [].concat(r[k]);
}
function setup(){ $("matrix").innerHTML=matrix();
 document.querySelectorAll('[download]').forEach(a=>{if(window.FILES)a.href=window.FILES[a.download]});
 $('stats').textContent=R.length+' resources  ·  '+Object.keys(domains).length+' domains';
 $('types').innerHTML=['All','Fact','Scene','Process'].map(k=>`<button data-type="${k}" aria-pressed="${k===active}">${k} <small>${k==='All'?R.length:R.filter(r=>r.type===k).length}</small></button>`).join('');
 $('filters').innerHTML=groups.map(([k,label,opts])=>`<fieldset><legend>${label}</legend>${opts.map(v=>`<label><input type="checkbox" name="${k}" value="${E(v)}">${E(v)}</label>`).join('')}</fieldset>`).join('')+'<p>Match any value within a group and all selected groups.</p>';
 $('bibliography').innerHTML=references.map(x=>`<li>${link(x.url,x.title)} <small>${[x.authors,x.year,x.venue,x.link_label==='Find publication'?'Search link':''].filter(Boolean).map(E).join(' · ')}</small></li>`).join('');
 $('refcount').textContent=references.length;
}
function filterRows(q){
 const tokens=q.toLowerCase().trim().split(/\s+/);
 return R.filter(r=>{
  if(active!=='All'&&r.type!==active)return false;
  for(const [k,values] of Object.entries(filters)){
   if(values.size&&!fields(r,k).some(t=>values.has(t)))return false;
  }
  const s=[r.name,r.full,r.id,r.type,r.accessEvidence,r.region,...r.predicates,...r.examples,r.summary,r.team,...r.domain,...r.domain.map(d=>domains[d]),...r.entities,...r.relations.flat(),...r.spatial,...r.temporal,r.coverage.extent,...r.coverage.area,...r.coverage.time.map(dateSpan),...r.access,r.license].join(' ').toLowerCase();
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
  el.closest('[data-id]').classList.toggle('chosen',el.checked);
 });
}
function matrix(){
 const row=(label,rows)=>'<tr><th>'+E(label)+'</th>'+['Fact','Scene','Process'].map(t=>'<td>'+rows.filter(r=>r.type===t).length+'</td>').join('')+'<td>'+rows.length+'</td></tr>';
 return '<details class="cross"><summary>Primary Domain × GeoKG Type · '+R.length+' resources</summary><div class="wide"><table><thead><tr><th>Primary Domain</th><th>Fact</th><th>Scene</th><th>Process</th><th>Total</th></tr></thead><tbody>'+Object.keys(domains).map(k=>row(k,R.filter(r=>r.domain[0]===k))).join('')+'</tbody><tfoot>'+row('Total',R)+'</tfoot></table></div></details>'
}
function listing(){
 return '<div class="wide"><table class="listing"><thead><tr>'+labels.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+matches.map(r=>'<tr data-id="'+r.id+'"><th scope="row"><input type="checkbox" data-pick="'+r.id+'" aria-label="Compare '+E(r.name)+'"> <a href="#resource-'+r.id+'">'+E(r.name)+'</a></th><td>'+type(r.type)+'</td><td>'+E(r.domain[0])+'</td><td>'+E(r.entities.join(', '))+(r.examples.length?'<small>['+E(r.relationKind.split(' ')[0])+'] '+r.examples.map(E).join('<br>')+'</small>':'')+'</td><td>'+E(r.region)+(r.headline?'<small translate="no">'+E(r.headline)+'</small>':'')+'</td><td>'+link(r.links[0].url,r.accessEvidence)+'</td></tr>').join('')+'</tbody></table></div>'
}
function render(){
 matches=filterRows($('query').value);
 const n=Object.values(filters).reduce((s,v)=>s+v.size,0);
 $('nfilter').textContent=n?'('+n+')':'';
 $('reset').hidden=!(n||active!=='All'||$('query').value);
 $('status').textContent=matches.length+' of '+R.length+' resources';
 document.querySelectorAll('[data-type]').forEach(el=>el.setAttribute('aria-pressed',String(active===el.dataset.type)));
 $('results').innerHTML=matches.length?listing():'<p class="empty">No resources match these filters.</p>';
 selection();
}
function dateSpan(t){
 if(t.period)return t.period;
 const dates=!t.start?'Through '+t.end:!t.end?'From '+t.start:t.start===t.end?t.start:t.start+' – '+t.end;
 return (t.area?t.area+' · ':'')+dates;
}
function relations(r,side){
 if(!r.relations.length)return dash('No verified relation example.');
 const rows=r.relations.map(tr=>tr.map(s=>E(s.replace(/^@/,''))));
 if(side)return rows.map(tr=>`<div class="triple">${tr[0]} <em>→ ${tr[1]} →</em> ${tr[2]}</div>`).join('');
 return `<table class="relations"><thead><tr><th>Subject</th><th>Predicate</th><th>Object</th></tr></thead><tbody>${rows.map(tr=>'<tr>'+tr.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table><small>${r.relationKind} · ${link(r.exampleSource.url,r.exampleSource.title)}</small>`;
}

function representation(r,dim){
 const {count,observations,note}=r.representation[dim];
 const msg=dim==='spatial'?({'ecolink':'The reviewed ecological associations do not specify a location or geometry field.','glean-dynamic-event-knowledge-graphs':'Country partitions identify the datasets. The event graph has no verified spatial encoding in the reviewed schema.','landslide-susceptibility-knowledge-graph':'Yunnan is the validation area. The available preview does not specify the geometry used in the graph.'}[r.id]||'No spatial type verified in the reviewed model.'):'No time representation verified in the reviewed model. ';
 const badge=count?`<strong class="typeNum">${count} ${count===1?'type':'types'}</strong>`:dash(note||msg);
 const values=observations.map(m=>`<div class="evidenceItem"><span>${E(m.label)}</span><a href="${E(m.url)}" target="_blank" rel="noopener" title="${E(m.source)}"><b translate="no">${E(m.value)}</b> ↗</a></div>`).join('');
 return `<div class="repr"><div class="reprTop">${badge}${count?pills(r[dim]):''}</div>${values}<small>${E([r.representation[dim].level,note].filter(Boolean).join(" · "))}</small></div>`;
}
function sizes(r){
 const ms=[...r.size,...r.scopedCounts];
 const row=m=>'<div class="measure"><b translate="no">'+E(m.qualifier)+exact(m.value)+' '+E(m.metric)+'</b><small>'+E(m.basis)+' · '+E(m.scope)+' · '+link(m.url,m.locator)+'</small></div>';
 const main=ms.filter(m=>['Graph','Graph snapshot','Partition'].includes(m.basis)&&['Triples','Nodes','Entities','RDF triples','Graph triples','Concept nodes'].includes(m.metric));
 const other=ms.filter(m=>!main.includes(m));
 return (main.map(row).join('')||'No verified graph total')+(other.length?'<details><summary>Counts and sources ('+other.length+')</summary>'+other.map(row).join('')+'</details>':'')+(r.sizeNote?'<small>'+E(r.sizeNote)+'</small>':'');
}
const typeMeaning={Fact:'Stable or snapshot geographic entities, attributes and relations.',Scene:'Entities, observations and activities linked within a geographic context.',Process:'Geographic change through triggers, state transitions, propagation or causal mechanisms.'};
const sections=[
 ['Overview', [['Summary',r=>E(r.summary)],['GeoKG Type',r=>type(r.type)+'<small>'+E(typeMeaning[r.type])+'</small>'],['Primary Domain',r=>E(r.domain[0])],['Graph Model',r=>E(r.model)],['Access Evidence',r=>link(r.links[0].url,r.accessEvidence)]]],
 ['Knowledge Structure',[['Core Entities',r=>pills(r.entities.slice(0,3))],['Core Relations',r=>r.examples.length?pills(r.predicates.slice(0,3))+'<details class="examples"><summary>'+E(r.relationKind)+' · '+r.relations.length+' '+(r.relations.length===1?'relation':'relations')+'</summary>'+relations(r,true)+'<small>'+link(r.exampleSource.url,r.exampleSource.title)+'</small></details>':'<span>Unverified</span><small>'+E(r.missingRelation)+'</small>'],['Spatial Representation',r=>representation(r,'spatial')],['Temporal Representation',r=>representation(r,'temporal')]]],
 ['Coverage & Graph Size',[['Spatial Coverage',r=>E(r.coverage.area.join(', ')||r.region)],['Temporal Coverage',r=>E(r.coverage.time.map(dateSpan).join(' / ')||r.coverage.note||'Unverified')],['Graph Size',sizes]]],
 ['Data & Sources',[['Input Data',r=>E(r.more['Data sources']||'Unverified')],['Version / Snapshot',r=>E(r.release||'Not specified')],['Access & License',r=>r.links.map(v=>link(v.url,v.mode)).join(' · ')+'<br>'+E(r.license||'License unverified')+(r.licenseNote&&r.license?'<small>'+E(r.licenseNote)+'</small>':'')],['Primary Source',r=>link(r.sources[0].url,r.sources[0].title)+(r.sources.length>1?'<details><summary>Supporting sources</summary>'+r.sources.slice(1).map(s=>link(s.url,s.title)).join('<br>')+'</details>':'')],['Figure Source',r=>r.figures.map(f=>link(f.source,f.title)).join('<br>')||'No verified illustration']]]
];
const graphicLabels={schema:'Original schema',overview:'Atlas overview','schema-table':'Schema table',conceptual:'Conceptual model',instance:'Instance graph',example:'Instance overview'};
const graphicHeading=f=>({overview:'Schema overview · Atlas diagram',conceptual:'Conceptual model',instance:'Instance graph',example:'Instance graph','schema-table':'Schema table'}[f.role]||'Schema');
function graphics(r){
 if(!r.figures.length)return `<section class="visual"><h3>Illustration</h3><div class="missingFig">No verified illustration in this profile. ${link(r.sources[0].url,'View source')}</div></section>`;
 const main=r.figures[0];
 const titles=r.figures.map(f=>graphicLabels[f.role]||E(f.role));
 const heading='Illustration';
 const switches=r.figures.length>1?`<div class="figTabs" role="group" aria-label="Available figures">${r.figures.map((f,i)=>`<button type="button" data-graphic="${i}" aria-pressed="${i===0}">${titles[i]}</button>`).join('')}</div>`:'';
 const drawings=r.figures.map((f,i)=>`<figure data-art="${i}" ${i?'hidden':''}><button type="button" class="zoom" translate="no" data-zoom="${i}" aria-label="Enlarge ${E(f.title)}"><img src="${imgSrc(f.file)}" alt="${E(f.title)}"><span>Enlarge ↗</span></button><figcaption><strong>${titles[i]}</strong> · ${link(f.source,f.title)}<small>${E(f.credit)} ${f.license?link(f.licenseUrl||'https://creativecommons.org/licenses/by/4.0/',f.license):E(f.rights)}</small></figcaption></figure>`).join('');
 return `<section class="visual"><h3>${heading}</h3>${switches}${drawings}</section>`;
}
function details(r){
 const blocks=sections.map(([title,items])=>`<section><h3>${E(title)}</h3><dl>${items.map(([name,f])=>`<div class="${name==='Graph Size'?'sizeField':''}"><dt>${name}</dt><dd>${f(r,false)}</dd></div>`).join('')}</dl></section>`);
 return `<h2 id="dialogTitle" translate="no">${E(r.name)}</h2><div class="profileTop">${blocks[0]}${graphics(r)}</div>${blocks.slice(1).join('')}<details ${Object.keys(r.more).length<2?"hidden":""}><summary>Research notes</summary><dl>${Object.entries(r.more).filter(([k])=>k!=="Data sources").map(([k,v])=>`<div><dt>${E(k)}</dt><dd>${E(v)}</dd></div>`).join('')}</dl></details>`;
}
function comparison(){
 const rows=[...selected].map(k=>R.find(r=>r.id===k));
 return `<h2 id="dialogTitle">Compare resources</h2><div class="scroll"><table class="side"><thead><tr><th>Field</th>${rows.map(r=>`<th scope="col"><a href="#resource-${r.id}" translate="no">${E(r.name)} →</a></th>`).join('')}</tr></thead><tbody>${sections.map(([title,items])=>`<tr><th colspan="${rows.length+1}" class="group">${E(title)}</th></tr>`+items.map(([label,f])=>`<tr><th scope="row">${label}</th>${rows.map(r=>'<td>'+f(r,true)+'</td>').join('')}</tr>`).join('')).join('')}</tbody></table></div>`;
}
function guide(){
 return `<h2 id="dialogTitle">Field guide</h2>
 <h3>GeoKG Type</h3><p>${type('Fact')} Stable geographic facts and snapshot relations. &nbsp; ${type('Scene')} Entities and observations in a shared context. &nbsp; ${type('Process')} Triggers, transitions, propagation and causal mechanisms.</p>
 <h3>Graph Size</h3><p>Triples take priority over entities or nodes. K, M and B indicate thousands, millions and billions. ≈ marks estimates and &gt; lower bounds. Coverage shows the region alone when no total is verified. UUKG reports separate city graphs in coverage order. See each profile for exact counts and scopes.</p>
 <h3>Access Evidence</h3><p>Graph files listed indicates named graph files. Data record identifies a repository or dataset record. Service documented identifies a query interface, browser or API. Study description points to a paper.</p>
 <h3>Representation</h3><p>Instance identifies a documented example. Schema describes a relation between types. Summary restates a figure or table using readable labels. NR means not reported, UV means unverified and NA means not applicable.</p>
 <dl>${[...spatial,...temporal].map((v,i)=>`<div><dt>${v}</dt><dd>${['Names, addresses and administrative codes','Point coordinates','Linear geometry','Area geometry','Index cells and regular grids','Containment, intersection or adjacency','Relative position, bearing or distance','Connectivity and paths','Geometric representation','Dates and instants','Start and end times or validity','Order, duration or overlap','Measurements or observations over time','Historical versions or states','Changes between states','Named historical or geological periods'][i]}</dd></div>`).join('')}</dl>
 <h3>Primary Domain</h3><p>The main subject of each resource determines its single domain. Each resource counts once in the matrix.</p>`;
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
 if(viewer.open)viewer.close();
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
 $('viewerTitle').textContent=current.name+' · '+(graphicLabels[f.role]||f.role);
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
 const box=img.closest('figure');
 if(!box||!$('content').contains(box))return;
 const f=current?.figures[Number(box.dataset.art)];
 if(!f)return;
 if(!img.dataset.retry&&window.IMAGES?.[f.file]?.startsWith('data:image/')){
  img.dataset.retry='1';
  const [meta,encoded]=window.IMAGES[f.file].split(',');
  const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
  const url=URL.createObjectURL(new Blob([bytes],{type:meta.slice(5,-7)}));
  window.IMAGES[f.file]=url;img.src=url;return;
 }
 if(img.dataset.retry!=='2'&&window.IMAGES&&!window.FILES){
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