'use strict';
const $=id=>document.getElementById(id), dlg=document.querySelector('dialog');
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const byId=id=>studies.find(s=>s.id===Number(id));
const sections=['Geographic question answering','Automated spatial analysis','Geospatial recommendation','Spatiotemporal forecasting','Decision support'];
const scale=['Not evaluated','Qualitative evidence','Quantitative comparison','Controlled attribution','Robust validation'];
function map(){
 let art='';
 for(let [x,y,n] of [[385,45,25],[170,196,15],[570,250,17]]){
  for(let j=1;j<=n;j++){
   let p=[];
   for(let k=0;k<130;k++){
    let a=2*Math.PI*k/130,r=(j*7+4)*(1+.17*Math.sin(3*a+j*.045)+.08*Math.cos(5*a)+.04*Math.sin(7*a+.09*j));
    p.push([(x+r*(Math.cos(a)-.47*Math.sin(a))*1.22).toFixed(1),(y+r*Math.sin(a)*.75).toFixed(1)].join(','));
   }
   art+='<path d="M'+p.join('L')+'Z" stroke="#799985" stroke-opacity="'+(j%5?'.24':'.45')+'" stroke-width=".85" fill="none"/>';
  }
 }
 let pts=[[122,94],[222,57],[301,125],[408,57],[469,111],[373,177],[222,158]];
 art+='<path d="M122 94L222 57L301 125L408 57L469 111L373 177L301 125L222 158L122 94M222 57V158M408 57L373 177" fill="none" stroke="#346653" stroke-opacity=".65" stroke-width="1.35"/>';
 pts.forEach(([x,y],i)=>{art+='<circle cx="'+x+'" cy="'+y+'" r="'+(i===2?8:5)+'" fill="'+(i===2?'#d99a3c':'#31604d')+'" stroke="#f3f7ec" stroke-width="2.5"/>'});
 $('map').innerHTML=art;
}
map();
const {directions,sources,criteria,groups,status}=config;
const color={U:'up',D:'down',X:'mix','?':'unclear','-':'none'};
const icon={U:'↑',D:'↓',X:'↕','?':'?','-':'–'};
const rules=[
'The study provides context but does not test an explicit GeoKG intervention. An unreviewed paper receives no grade.',
'A graph is used and examples show what the system can do. No relevant quantitative contrast tests the enhancement. Counts for the graph system alone do not establish a gain.',
'A quantitative contrast changes graph use, graph-derived information or a graph-based method. Other changes could explain the result.',
'The comparison removes or replaces the graph under matched conditions so that its contribution can be distinguished from other changes.',
'The controlled graph comparison also has statistical analysis, cross-dataset validation or geographic replication. The effect may be weak, negative or model-dependent.'];
const grade=g=>'<span class="g g'+g+'">E'+g+'</span>';
const labelEffect=c=>'<span class="effect '+color[c]+'">'+icon[c]+' '+directions[c]+'</span>';
const orient=s=>'<span class="orient '+s.orientation+'">'+s.orientation+'-oriented</span>';
const trigger=(id,k,t)=>'<button data-open="'+id+'" data-panel="'+(k||0)+'">'+t+'</button>';
const docLink=r=>'<a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+(r.url.includes('scholar.google')?'Find publication':'Open publication')+' ↗</a>';
const unique=[];
for(const r of papers){
 const q=unique.find(x=>x.title===r.title);
 if(!q)unique.push({...r,sections:[r.section]});else q.sections.push(r.section);
}
function show(label,html){
 $('dlabel').textContent=label;$('details').innerHTML=html;
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;$('close').focus({preventScroll:true});
}
$('close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}};
let chosen='';
function choices(el,values){for(const x of [...new Set(values)].sort())$(el).add(new Option(x,x))}
for(const id of ['orientation','catOrient'])for(const v of ['Fact','Scene','Process'])$(id).add(new Option(v+'-oriented',v));
choices('domain',studies.map(s=>s.domain));
choices('catField',unique.map(s=>s.field));
function matrix(){
 let q=$('query').value.trim().toLowerCase();
 let list=studies.filter(s=>{let r=papers[s.id-1];return (!chosen||s.grade===+chosen)&&(!$('orientation').value||s.orientation===$('orientation').value)&&(!$('domain').value||s.domain===$('domain').value)&&[r.title,r.authors,s.name,s.author,r.venue,s.field,s.domain,s.what,s.kind,r.year].join(' ').toLowerCase().includes(q)});
 $('count').textContent=list.length+' of 10';
 $('grades').innerHTML=['','0','1','2','3','4'].map(g=>'<button data-filter="'+g+'" aria-pressed="'+(g===chosen)+'">'+(g===''?'All grades':grade(g)+' '+['No test','Case evidence','Quantitative','Controlled','Robust'][g])+' <span class="num">'+(g===''?10:studies.filter(s=>s.grade===+g).length)+'</span></button>').join('');
 $('cards').innerHTML=list.map(s=>{
 let r=papers[s.id-1];
 return '<button class="card" data-open="'+s.id+'" aria-haspopup="dialog"><span class="top"><span class="index">'+String(s.id).padStart(2,'0')+'</span><span class="typ">'+s.contrast+'</span>'+grade(s.grade)+'</span><strong class="name" translate="no">'+s.name+'</strong><span class="by">'+s.author+' · '+r.year+'</span><span class="title">'+esc(r.title)+'</span><span class="metric"><span>'+s.what+'</span><strong>'+s.stat+'</strong><span>'+s.compare+'</span><small>'+s.note+'</small></span><span class="bottom">'+orient(s)+'<span class="domain">'+s.domain+'</span><span class="arr">↗</span></span></button>'
 }).join('')||'<div class="blank">No studies match these filters. <button class="clear">Show all ten</button></div>';
}
$('domain').onchange=$('orientation').onchange=$('query').oninput=matrix;
$('grades').onclick=e=>{let v=e.target.closest('[data-filter]')?.dataset.filter;if(v!==undefined){chosen=chosen===v?'':v;matrix()}};
function resetPilot(){chosen=$('query').value=$('domain').value=$('orientation').value='';matrix()}
const names=[['Geographic','grounding'],['Hallucination','reduction'],['Geographic','reasoning'],['Explainability','& control'],['Adaptation','& efficiency']];
function pentagon(s){
 let v=[[180,64],[286,141],[246,266],[114,266],[74,141]],pos=[[180,22],[303,92],[256,301],[104,301],[57,92]];
 return '<svg class="pent" viewBox="0 0 360 330" role="img" aria-label="Observed outcomes for five capabilities"><polygon points="'+v.join(' ')+'" fill="#edf5ed" stroke="#98b7a9" stroke-width="1.6"/>'+v.map(p=>'<path d="M180 176 L'+p.join(' ')+'" stroke="#acbfb4" stroke-dasharray="3 4"/>').join('')+'<circle cx="180" cy="176" r="43" fill="#174738"/><text x="180" y="173" fill="white" font-size="14" font-weight="600">Observed</text><text x="180" y="190" fill="#d1e7ce" font-size="13">outcomes</text>'+v.map(([x,y],i)=>{
 let [u,t]=pos[i],c=s.effects[i];return '<g class="'+color[c]+'"><circle cx="'+x+'" cy="'+y+'" r="18" stroke="white" stroke-width="3"/><text x="'+x+'" y="'+(y+6)+'" font-size="19" fill="white" font-weight="700">'+icon[c]+'</text><text x="'+u+'" y="'+t+'" font-weight="600" font-size="13" fill="#223f35">'+names[i][0]+'<tspan x="'+u+'" dy="15">'+names[i][1]+'</tspan></text></g>'
 }).join('')+'</svg>';
}
const legend=()=>'<div class="key">'+Object.keys(directions).map(labelEffect).join('')+'</div>';
const detail=(x,t)=>'<div class="detail"><b>'+x+'</b><div>'+t+'</div></div>';
function openStudy(id,selected=0){
 const s=byId(id),r=papers[s.id-1];
 let h='<div class="tags">'+grade(s.grade)+'<b>'+scale[s.grade]+'</b>'+orient(s)+'<span>'+s.field+' / '+s.domain+'</span></div><h2 id="detail-title" translate="no">'+s.name+'</h2><p class="paperTitle">'+esc(r.title)+'</p><p>'+esc(r.authors)+' · '+esc(r.venue)+(r.venue.includes(String(r.year))?'':' · '+r.year)+'</p>';
 h+='<div class="rationale"><b>Why this grade?</b> '+s.reason+'</div><div class="switch" role="group" aria-label="Evidence details">'+['Experiments','Five capabilities','12 criteria'].map((t,i)=>'<button data-view="'+i+'" aria-pressed="'+(i===+selected)+'">'+t+'</button>').join('')+'</div>';
 let panels=[];
 panels.push('<h3>Experimental results</h3><p>'+s.setup+'</p><table class="resultsTable"><thead><tr><th>Measure</th><th>Comparison</th><th>Reference</th><th>Result</th><th>Change</th></tr></thead><tbody>'+s.rows.map(t=>'<tr>'+t.map((v,i)=>'<td data-head="'+['Measure','Comparison','Reference','Result','Change'][i]+'">'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table><h3>What the comparison tells us</h3>'+['Baseline without the graph','Observed change','Graph removal','Where it was tested','What it cost'].map((x,i)=>detail(x,[s.baseline,s.gain,s.ablation,s.scope,s.cost+' '+s.build][i])).join(''));
 panels.push('<h3>What changed in the tested system?</h3><p>The arrows show the direction of the observed outcome. A lower error rate counts as an improvement. Only the study grade addresses attribution to a GeoKG.</p>'+legend()+'<div class="caps"><div>'+pentagon(s)+'</div><div>'+s.caps.map((t,i)=>'<div class="cap '+color[s.effects[i]]+'"><div><b>'+claims[i]+'</b>'+labelEffect(s.effects[i])+'</div><p><strong>'+sources[t[0]]+' · </strong>'+t.slice(2)+'</p></div>').join('')+'</div></div>');
 let checks='<h3>Assessment against the 12 criteria</h3><p>Each row describes the available evidence for this study. Missing data carry no numerical penalty.</p>';
 s.checks.forEach((text,i)=>{
 const g=[0,4,7,9,11].indexOf(i);
 if(g>=0)checks+='<h4>'+groups[g]+'</h4>';
 checks+='<div class="check"><div><b>'+(i+1)+'. '+criteria[i]+'</b><span class="state">'+status[s.codes[i]]+'</span></div><p>'+text+'</p></div>';
 });panels.push(checks);
 h+=panels.map((v,i)=>'<section class="panel" '+(i===+selected?'':'hidden')+'>'+v+'</section>').join('')+'<div class="source">'+s.source+'</div>';
 h+='<div class="cite">'+docLink(r)+'<button data-copy="'+(s.id-1)+'">Copy citation</button><button data-open="'+(s.id%10+1)+'" data-next>Next study →</button></div>';
 show('Evidence profile   /   '+String(id).padStart(2,'0')+' of 10',h)
}
$('details').onclick=e=>{
 const b=e.target.closest('[data-view]');if(!b)return;
 const parent=b.parentNode,top=parent.getBoundingClientRect().top,view=+b.dataset.view;
 parent.querySelectorAll('button').forEach((x,i)=>x.setAttribute('aria-pressed',i===view));
 $('details').querySelectorAll('.panel').forEach((x,i)=>x.hidden=i!==view);
 if(top<dlg.getBoundingClientRect().top+100)dlg.scrollTop=parent.offsetTop-60;
};
$('guide').onclick=()=>show('Pilot methods','<h2 id="detail-title">One final grade per paper</h2><p>We grade the evidence for a GeoKG contribution to the main result. We do not average capability scores. A paper may have good task results and weak attribution, or strong controls and mixed results.</p><h3>Evidence strength</h3>'+scale.map((v,i)=>'<div class="claim">'+grade(i)+'<div><b>'+v+'</b><p>'+rules[i]+'</p></div></div>').join('')+
'<h3>Reading the pentagon</h3>'+legend()+'<p>All vertices have the same radius. A direct measure addresses one part of the claim. A proxy measures a related outcome. Examples and proxy measures alone leave the direction inconclusive. Benchmarks without an explicit graph intervention are marked as not evaluated for enhancement. Mixed indicates different directions across reported outcomes or models. No arrow implies statistical significance.</p><h3>Reading the criteria</h3><p>Partial covers a related result, such as a module ablation or a timing measurement without a comparator. Not reported means that the relevant value was not found in the reviewed experiment. Not evaluated means the applicable question was not tested. Not applicable means the design has no relevant intervention. The status describes availability, not a new grade.</p><h3>Topic labels</h3><p>Fact concerns entities and relations, scene concerns a specific setting or set of constraints, and process concerns change over time. These are editorial topic labels. They do not imply that every study uses a graph. Broad domains follow the GeoKG resource catalogue.</p><h3>Scope and units</h3><p>Results are reported in their original units. Changes equal result minus reference. Percentage differences are expressed in percentage points. PDF page numbers count from the supplied file’s first page. These ten studies appear in Section 5.1. All classifications are provisional.</p>');
function findings(){
 let h='<div class="tools"><h2>Pilot findings</h2><button id="contrastDownload">Download comparisons ↓</button></div><p class="lead2">Six of the ten papers compare graph-based methods with quantitative baselines. Only DisasterLex directly substitutes text for the graph under matched conditions. Its overall score rises on five of seven models.</p>';
 h+='<div class="takeaways"><article><h3>Data availability</h3><p>All ten PDFs were available. Two studies provide benchmark context and two illustrate graph use without a relevant quantitative control. None of the ten profiles gives a separate graph update budget.</p></article><article><h3>Comparability</h3><p>Address accuracy, faithfulness, false confidence and hallucination rates answer different questions. Compare matched rows within a paper. Pooling their changes would give a misleading average.</p></article><article><h3>Grade separation</h3><p>Five studies reach E2. No paper stops at E3. The only matched graph substitution also has statistical analysis. This sample cannot establish how well E3 and E4 separate in other tasks.</p></article></div>';
 h+='<h3>Claim–evidence comparison</h3><p class="hint">Select any outcome to open its evidence. Arrows describe observed changes in the tested system, regardless of whether a graph caused them.</p>'+legend();
 h+='<div class="gridwrap"><table class="overview"><thead><tr><th>Study</th>'+claims.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+studies.map(s=>'<tr><th>'+trigger(s.id,0,s.name)+'</th>'+[...s.effects].map((v,i)=>'<td data-cap="'+claims[i]+'"><button aria-label="'+s.name+' · '+claims[i]+' · '+directions[v]+'" data-open="'+s.id+'" data-panel="1">'+labelEffect(v)+'</button></td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 h+='<h3>Where evidence is missing</h3><p class="hint">The table counts the ten assessments for each criterion. A quantitative result can still have a weak control. Select a study in the table above to inspect its 12 criteria.</p><div class="coverage">'+criteria.map((t,i)=>{
 let codes=studies.map(s=>s.codes[i]);return '<div><b>'+t+'</b><span>'+[...new Set(codes)].map(c=>status[c]+' '+codes.filter(x=>x===c).length).join(' · ')+'</span></div>'
 }).join('')+'</div><div class="rationale"><b>Scope.</b> The first ten entries all appear in Section 5.1. They do not represent the balance of evidence across spatial analysis, recommendation, forecasting and decision support.</div>';
 $('findings').innerHTML=h;
 $('contrastDownload').onclick=()=>{const a=document.createElement('a');a.href=files.contrasts;a.download='contrasts.csv';a.click()};
}

let checked=new Set();
function library(){
 let q=$('search').value.trim().toLowerCase(),kind=$('kind').value;
 let rows=unique.filter(r=>(!checked.size||r.sections.some(t=>checked.has(t)))&&(!kind||kind===r.kind)&&(!$('catOrient').value||r.orientation===$('catOrient').value)&&(!$('catField').value||r.field===$('catField').value)&&[r.title,r.authors,r.venue,r.summary,r.field,r.domain,r.orientation,...r.sections,r.year,byId(r.pilot)?.domain,byId(r.pilot)?.name].join(' ').toLowerCase().includes(q));
 $('total').textContent=rows.length+(rows.length===1?' paper':' papers');
 $('sections').innerHTML=['All papers',...sections].map((v,i)=>{
 let k=i?'5.'+i:'';
 return '<label><input type="checkbox" value="'+k+'" '+((k?checked.has(k):!checked.size)?'checked':'')+'><span>'+(k?k+'  ':'')+v+'</span><strong>'+unique.filter(r=>!k||r.sections.includes(k)).length+'</strong></label>';
 }).join('');
 $('results').innerHTML=rows.map(r=>{
 let s=byId(r.pilot);
 return '<article><div class="tags">'+r.sections.join(' / ')+' · '+(r.kind==='hybrid'?'Benchmark + method':r.kind)+' · '+r.year+orient(r)+'<span class="minor">'+r.field+' / '+r.domain+'</span>'+(s?grade(s.grade):'<span>Not reviewed</span>')+'</div><h3>'+esc(r.title)+'</h3><p>'+esc(r.authors)+' · '+esc(r.venue)+'</p>'+(r.summary?'<p>'+esc(r.summary)+'</p>':'')+docLink(r)+'<button data-copy="'+papers.findIndex(x=>x.title===r.title)+'">Copy citation</button>'+(s?trigger(s.id,null,'View evidence →'):'')+'</article>';
 }).join('')||'<div class="blank">No matching papers. <button class="reset">Reset filters</button></div>';
}
$('sections').onchange=e=>{let v=e.target.value;if(!v)checked.clear();else if(checked.has(v))checked.delete(v);else checked.add(v);library()};
$('search').oninput=$('kind').onchange=$('catField').onchange=$('catOrient').onchange=library;
document.addEventListener('click',async e=>{
 let b=e.target.closest('button'),row=e.target.closest('[data-id]');
 if(b?.dataset.open)openStudy(b.dataset.open,b.hasAttribute('data-next')?document.querySelector('[data-view][aria-pressed=true]')?.dataset.view:b.dataset.panel);
 else if(row)openStudy(row.dataset.id);
 else if(b?.classList.contains('reset')){checked.clear();$('search').value=$('catField').value=$('catOrient').value=$('kind').value='';library()}
 else if(b?.classList.contains('clear')){resetPilot()}
 else if(b?.dataset.copy!=null){
 let r=papers[b.dataset.copy],c=r.authors+' ('+r.year+'). '+r.title+'. '+r.venue.replace(' '+r.year,'')+'. '+r.url;
 try{await navigator.clipboard.writeText(c);b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy citation',1600)}
 catch{let box=document.createElement('textarea');box.value=c;b.after(box);box.select()}
 }
});

const files={pilot:'pilot.csv',catalogue:'catalogue.csv',contrasts:'contrasts.csv'};
function route(){
 const view=location.hash==='#catalogue'?'catalogue':location.hash==='#findings'?'findings':'pilot';
 for(const [idx,key] of ['pilot','catalogue','findings'].entries()){
  $('tab'+(idx+1)).classList.toggle('active',key===view);
  $(key).hidden=key!==view;
 }
 if(dlg.open)dlg.close();
 $('over').textContent=view==='catalogue'?'51 papers   /   57 section entries   /   5 research areas':'Pilot assessment   /   First 10 papers   /   Section 5.1';
 const file=view==='catalogue'?'catalogue':'pilot';
 $('download').href=files[file];
 $('download').download=file+'.csv';
 if(view==='catalogue')library();else if(view==='findings')findings();else matrix();
 window.scrollTo(0,0);
}
document.querySelector('footer a').onclick=e=>{e.preventDefault();window.scrollTo(0,0)};
window.onhashchange=route;route();
