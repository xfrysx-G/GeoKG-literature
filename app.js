'use strict';
const $=id=>document.getElementById(id), dlg=document.querySelector('dialog');
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const byId=id=>studies.find(s=>s.id===Number(id));
const sections=['Geographic question answering','Automated spatial analysis','Geospatial recommendation','Spatiotemporal forecasting','Decision support'];
const scale=['No GeoKG test','Demonstration','Quantitative comparison','Controlled attribution','Robust validation'];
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
const color={U:'up',D:'down',X:'mix',P:'unclear',C:'example',B:'bench',S:'observed',N:'none'};
const icon={U:'↑',D:'↓',X:'↕',P:'≈',C:'C',B:'B',S:'•',N:'–'};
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
 $('grades').innerHTML=['','0','1','2','3','4'].map(g=>'<button data-filter="'+g+'" aria-pressed="'+(g===chosen)+'">'+(g===''?'All grades':grade(g)+' '+['No GeoKG test','Demonstration','Quantitative','Controlled','Robust'][g])+' <span class="num">'+(g===''?10:studies.filter(s=>s.grade===+g).length)+'</span></button>').join('');
 $('cards').innerHTML=list.map(s=>{
 let r=papers[s.id-1];
 return '<button class="card" data-open="'+s.id+'" aria-haspopup="dialog"><span class="top"><span class="index">'+String(s.id).padStart(2,'0')+'</span><span class="typ">'+s.contrast+'</span>'+grade(s.grade)+'</span><strong class="name" translate="no">'+s.name+'</strong><span class="by">'+s.author+' · '+r.year+'</span><span class="title">'+esc(r.title)+'</span><span class="metric"><span>'+s.what+'</span><strong>'+s.stat+'</strong><span>'+s.compare+'</span><small>'+s.note+'</small></span><span class="summary">'+s.summary+'</span><span class="bottom">'+orient(s)+'<span class="domain">'+s.domain+'</span><span class="arr">↗</span></span></button>'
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
 panels.push(experiment(s),capabilityPanel(s));
 let checks='<h3>Assessment against the 12 criteria</h3><p>Each row describes the study’s evidence for one criterion. Benchmarks give context only. '+missingKey+'</p>';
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
'<h3>Reading the pentagon</h3>'+legend()+'<p>All vertices have the same radius. A direct measure addresses one part of the claim. Case examples illustrate feasibility. Indirect measures address a related outcome. Descriptive results have no matched comparison for the claimed gain. NR means the requested result was not reported. A benchmark may test a task without reporting a graph effect. A measured zero is retained. Mixed indicates different directions across reported outcomes or models. Arrows indicate the observed direction only. Statistical support is listed separately.</p><h3>Reading the criteria</h3><p>Partial covers a related result, such as a module ablation or a timing measurement without a comparator. Not reported means that the relevant value was not found in the reviewed experiment. Not tested means the applicable question was not tested. N/A means the design has no relevant intervention. The status describes availability, not a new grade.</p><h3>Topic labels</h3><p>Fact concerns entities and relations, scene concerns a specific setting or set of constraints, and process concerns change over time. These are editorial topic labels. They do not imply that every study uses a graph. Broad domains follow the GeoKG resource catalogue.</p><h3>Scope and units</h3><p>We report effects in the units of each comparison. Benchmark values describe differences between models or modules. The reviewer selected these contrasts from the reported experiments. Changes equal result minus reference. Percentage differences are expressed in percentage points. PDF page numbers count from the supplied file’s first page. These ten studies appear in Section 5.1. All classifications are provisional.</p>');
let checked=new Set();
function library(){
 let q=$('search').value.trim().toLowerCase(),kind=$('kind').value;
 let rows=unique.filter(r=>(!checked.size||r.sections.some(t=>checked.has(t)))&&(!kind||kind===r.kind)&&(!$('specific').value||r.domain===$('specific').value)&&(!$('catOrient').value||r.orientation===$('catOrient').value)&&(!$('catField').value||r.field===$('catField').value)&&[r.title,r.authors,r.venue,r.summary,r.field,r.domain,r.orientation,...r.sections,r.year,byId(r.pilot)?.domain,byId(r.pilot)?.name].join(' ').toLowerCase().includes(q));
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
 if(b?.dataset.open){openStudy(b.dataset.open,b.hasAttribute('data-next')?document.querySelector('[data-view][aria-pressed=true]')?.dataset.view:b.dataset.panel);
 if(b.dataset.focus!==undefined){
  const cap=$('details').querySelectorAll('.cap')[+b.dataset.focus];
  cap.querySelector('details').open=true;
  dlg.scrollTop+=cap.getBoundingClientRect().top-dlg.getBoundingClientRect().top-120;
 }
 }
 else if(row)openStudy(row.dataset.id);
 else if(b?.classList.contains('reset')){checked.clear();$('search').value=$('specific').value=$('catField').value=$('catOrient').value=$('kind').value='';library()}
 else if(b?.classList.contains('clear')){resetPilot()}
 else if(b?.dataset.copy!=null){
 let r=papers[b.dataset.copy],c=r.authors+' ('+r.year+'). '+r.title+'. '+r.venue.replace(' '+r.year,'')+'. '+r.url;
 try{await navigator.clipboard.writeText(c);b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy citation',1600)}
 catch{let box=document.createElement('textarea');box.value=c;b.after(box);box.select()}
 }
});

const files={subclaims:'subclaims.csv',pilot:'pilot.csv',catalogue:'catalogue.csv',contrasts:'contrasts.csv'};
const missingKey='NR means the paper did not report the requested value. “Not tested” means the reviewed experiment did not evaluate that question. N/A means the question falls outside the design. None counts as zero.';
function evidenceRows(s,i){
 const start=config.questions.slice(0,i).flat().length;
 const items=config.questions[i].map((q,j)=>[q,s.evidence[start+j]]);
 const grouped=new Map();
 for(const [q,v] of items)grouped.set(v,[...(grouped.get(v)||[]),q]);
 return '<div class="subchecks">'+[...grouped].map(([v,qs])=>'<div><b>'+esc(qs.join(' · '))+'</b><p><em>'+sources[v[0]]+'</em> '+esc(v.slice(2))+'</p></div>').join('')+'</div>';
}
function subPanel(s,i){
 const t=s.caps[i];
 return '<div class="cap '+color[s.effects[i]]+'"><div><b>'+claims[i]+'</b>'+labelEffect(s.effects[i])+'</div><p>'+(t[0]==='N'?'':'<strong>'+sources[t[0]]+' · </strong>')+esc(t.slice(2))+'</p><details><summary>Inspect '+config.questions[i].length+' checks</summary>'+evidenceRows(s,i)+'</details></div>';
}
function rowsTable(heads,rows){
 return '<table class="resultsTable"><thead><tr>'+heads.map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((v,j)=>'<td data-head="'+heads[j]+'">'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
function experiment(s){
 const ex=s.id===6,bench=s.grade===0;
 const cards=ex?[['Model','GPT-3.5'],['Data source','Wikidata'],['Query language','SPARQL'],['Output','Three map examples']]:
 [[bench?'Starting condition':'Comparator',s.ref],['Tested condition',s.result],['Observed change',s.difference],['What varied?',s.contrast]];
 const heads=ex?['Task','Query','What the example shows','Source']:['Measure','Comparison','Starting value','Result','Change','Source'];
 const title=ex?'What the three examples show':bench?'Benchmark results':s.id===10?'Correct answers by model':'Results and baselines';
 const limit=ex?'The authors show how to construct the queries. Three illustrations cannot establish an accuracy or an improvement rate.':
 bench?'These numbers compare '+(s.id===2?'models':'agent modules')+'. Neither condition tests a GeoKG contribution.':
 s.id===10?'Each count comes from the check marks in Table IV. All models have graph access. The additional observations below have different denominators.':
 'The first row gives the highlighted comparison. Each change uses the two values in its row. Differences between percentages are in percentage points.'+(s.id===4?' The marked changes use the authors’ unrounded values.':'');
 return '<h3>How the method works</h3><p>'+s.method+'</p><h3>Experimental setup</h3><p>'+s.setup+'</p><div class="facts">'+cards.map(([x,y])=>'<div><small>'+x+'</small><b>'+esc(y)+'</b></div>').join('')+'</div>'+
 '<h3>'+title+'</h3>'+rowsTable(heads,s.rows.map((r,i)=>[...r,s.rowSources[i]]))+'<p class="notice">'+limit+'</p>'+
 (s.observations?(s.id===7?'<h3>Human evaluation</h3><p>Two annotators reviewed blinded responses for 50 sampled location-dependent questions. The reported preferences exclude cases where all methods abstained. Usefulness, clarity and geographic risk transparency were evaluated together.</p>':'<h3>Coverage and input data</h3>')+rowsTable(['Measure','Scope','Value','Source'],s.observations):'')+
 '<h3>What can the study establish?</h3>'+detail('Observed result',s.gain)+detail('Comparison design',s.control)+detail('GeoKG contribution',s.ablation)+
 (ex?'':detail('Statistical evidence',s.stats))+detail('Scope',s.scope)+
 '<h3>Efficiency and cost</h3><p>'+s.cost+'</p>'+(bench?'':'<p>'+s.build+'</p>')+
 '<h3>'+(ex?'Why user input matters':'Case or task example')+'</h3><p>'+s.case+'</p><h3>Discussion and limitations</h3><p>'+s.limits+'</p><p class="hint">'+missingKey+'</p>';
}
function capabilityPanel(s){
 return '<h3>Which capabilities does this study support?</h3><p>'+s.summary+'</p>'+legend()+'<div class="notice">Arrows describe the observed comparison. Only the final evidence grade addresses attribution to GeoKG. Indirect evidence measures a related outcome. Descriptive results lack a matched test of the claimed gain.</div><div class="caps"><div class="figure">'+pentagon(s)+'<p class="hint">Each vertex represents one capability. Open the checks to see what was measured and what remains untested.</p></div><div>'+claims.map((q,i)=>subPanel(s,i)).join('')+'</div></div><p class="hint">'+missingKey+'</p>';
}
const focusLink=(s,i,t)=>'<button data-open="'+s.id+'" data-panel="1" data-focus="'+i+'">'+t+'</button>';
function mainFindings(){
 const entries=[
 ['Better address matching, variable grounding','AddressRAG raises top-1 accuracy from 51% to 63% and administrative accuracy from 69% to 73%. In DisasterLex, grounding rises by 0.917 on Gemini and falls by 0.779 on Llama 3.3 70B. The benchmark uses graph-derived reference terms.',[1,4]],
 ['Fewer factual errors on a small test','GNLM reduces the measured rate from 60.0% to 5.7% on 35 checks. It also changes the reasoning engine. GeoRisk-RAG measures false confidence and GeoHaluBench measures accuracy with abstention. These outcomes cannot be pooled as hallucination rates.',[8,7,5]],
 ['System gains depend on the task','GNLM raises spatial QA accuracy from 30.0% to 85.7% using graph execution. In the matched DisasterLex comparison, multi-table scores rise by 1.157 on Gemini and fall by 0.128 on Llama 3.3 70B. CityGPT route reasoning declines after alignment.',[8,4,5]],
 ['Response control has measurable results','GeoRisk-RAG raises appropriate decisions from 81.9% to 94.6%. DisasterLex improves missing-data disclosure on Gemini. GNLM displays traversal paths. GeoRisk-RAG also collected human preferences covering clarity, usefulness and risk transparency together. The study gives no separate explanation score.',[7,4,8]],
 ['Higher costs in two comparisons','CARAG takes 5.08 s per retrieval versus 3.26 s for LightRAG. On a rebuilt database graph it has higher faithfulness and lower recall. DynamicKTO takes 6 min 3 s longer to train than KTO. These experiments do not establish general cost savings.',[3,5]]];
 return '<h3>Findings by capability</h3><div class="answers">'+entries.map(([title,t,ids],i)=>'<article><div class="eyeline">'+claims[i]+'</div><b>'+title+'</b><p>'+t+'</p>'+ids.map(id=>focusLink(byId(id),i,byId(id).name+' ↗')).join('')+'</article>').join('')+'</div>';
}
function findings(){
 const ev=studies.flatMap(s=>s.evidence),num=k=>ev.filter(v=>k.includes(v[0])).length;
 const count=g=>studies.filter(s=>g.includes(s.grade)).length;
 let h='<div class="tools"><h2>Pilot findings</h2><button id="contrastDownload">Download results ↓</button><button id="subDownload">Download '+ev.length+' checks ↓</button></div>';
 h+='<div class="rationale findingIntro"><b>How much of the change can we attribute to GeoKG?</b><p>Only '+trigger(4,0,'DisasterLex')+' directly compares the expert graph with text from the same corpus under matched conditions. Overall scores are higher on five of seven models. The two small declines fall within the reported variation across runs.</p></div>';
 h+='<div class="takeaways"><article><h3>'+count([2,3,4])+' quantitative comparisons</h3><p>Five change several factors together. A better system score alone cannot identify the graph’s contribution.</p></article><article><h3>'+count([1])+' demonstrations</h3><p>'+trigger(6,0,'GeoQAMap')+' shows three worked queries. '+trigger(10,0,'Traffic Assistant')+' compares four models with graph access on 13 questions.</p></article><article><h3>'+count([0])+' benchmarks</h3><p>'+trigger(2,0,'STARK')+' compares models. '+trigger(9,0,'PEACE')+' compares map-agent modules. Both report quantitative results without a GeoKG intervention.</p></article></div>';
 h+=mainFindings()+'<h3>Compare the ten studies</h3><p class="hint">Choose a result to inspect the supporting checks. Use the study name for its experimental setup. “pp” means percentage points. Each change refers to that paper’s own comparison.</p>';
 h+='<div class="gridwrap"><table class="overview"><thead><tr><th>Study</th>'+claims.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+studies.map(s=>'<tr><th scope="row">'+trigger(s.id,0,s.name)+'</th>'+[...s.effects].map((v,i)=>'<td data-cap="'+claims[i]+'">'+focusLink(s,i,labelEffect(v)+'<small>'+esc(s.labels[i])+'</small>')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 h+='<h3>What evidence is available?</h3><p class="hint">The '+ev.length+' checks cover 19 questions per paper. Each check has one primary evidence type. These counts describe coverage. They do not count improvements.</p><div class="takeaways"><article><h3>'+num('M')+' direct measures</h3><p>These assess a specific question. A direct system measure can still involve several changes.</p></article><article><h3>'+num('PCBF')+' related observations</h3><p>'+num('P')+' proxies, '+num('C')+' examples, '+num('B')+' benchmark results and '+num('F')+' method descriptions.</p></article><article><h3>'+num('NRA')+' without a specific result</h3><p>'+num('N')+' untested, '+num('A')+' outside the design and '+num('R')+' unreported values (NR).</p></article></div>';
 h+='<h3>Coverage of the 12 criteria</h3><p class="hint">Each line covers all ten papers. '+missingKey+'</p><div class="coverage">'+criteria.map((t,i)=>{
 const codes=studies.map(s=>s.codes[i]);
 return '<div><b>'+(i+1)+'. '+t+'</b><span>'+Object.keys(status).filter(k=>codes.includes(k)).map(k=>status[k].split(' · ')[0]+' '+codes.filter(v=>v===k).length).join(' · ')+'</span></div>';
 }).join('')+'</div><p class="hint">These findings cover only the first ten studies in Section 5.1. The remaining catalogue entries are outside this pilot. No cross-study average is calculated.</p>';
 $('findings').innerHTML=h;
 $('subDownload').onclick=()=>dl('subclaims');
 $('contrastDownload').onclick=()=>dl('contrasts');
}

choices('specific',unique.map(r=>r.domain));
$('specific').onchange=library;
function dl(k){let link=document.createElement('a');link.href=files[k];link.download=k+'.csv';link.click()}

function route(){
 const view=location.hash==='#catalogue'?'catalogue':location.hash==='#findings'?'findings':'pilot';
 for(const [idx,key] of ['pilot','catalogue','findings'].entries()){
  $('tab'+(idx+1)).classList.toggle('active',key===view);
  $(key).hidden=key!==view;
 }
 if(dlg.open)dlg.close();
 $('over').textContent=view==='catalogue'?'51 papers   /   57 section entries   /   5 research areas':'Pilot assessment   /   First 10 papers   /   Section 5.1';
 document.querySelector('h1').textContent=view==='catalogue'?'Geospatial applications':'Empirical Evidence of GeoKG-enhanced LLMs';
 $('subtitle').textContent=view==='catalogue'?'Search application studies, benchmarks and methods by domain and research area.':'What has been demonstrated, how has it been evaluated, and what remains uncertain?';
 const file=view==='catalogue'?'catalogue':'pilot';
 $('download').href=files[file];
 $('download').download=file+'.csv';
 if(view==='catalogue')library();else if(view==='findings')findings();else matrix();
 window.scrollTo(0,0);
}
document.querySelector('footer a').onclick=e=>{e.preventDefault();window.scrollTo(0,0)};
window.onhashchange=route;route();
