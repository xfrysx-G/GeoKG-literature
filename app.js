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
const rules=[
'The study does not test a GeoKG enhancement. A benchmark can report extensive experiments and still fall here.',
'Examples or judgments illustrate the method, without a comparative metric.',
'A quantitative baseline exists, but the comparison does not isolate the graph contribution.',
'A matched ablation or substitution isolates a specific graph-based contribution. The attribution extends only to the tested component.',
'A controlled comparison is supported by additional statistical analysis, cross-dataset validation or geographic replication of the relevant effect. Results can vary in direction.'];
const statusMap={M:'Measured',P:'Proxy',C:'Example',B:'Benchmark', '-':'Untested'};
const grade=g=>'<span class="g g'+g+'">E'+g+'</span>';
const orient=s=>'<span class="orient '+s.orientation+'">'+s.orientation+'-oriented</span>';
const trigger=(id,k,t)=>'<button data-open="'+id+'">'+t+'</button>';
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
for(const v of ['Fact','Scene','Process'])$('orientation').add(new Option(v+'-oriented',v));
for(const s of studies)$('domain').add(new Option(s.domain,s.domain));
function matrix(){
 const q=$('query').value.trim().toLowerCase();
 const list=studies.filter(s=>{let r=papers[s.id-1];return (!chosen||s.grade===+chosen)&&(!$('orientation').value||s.orientation===$('orientation').value)&&(!$('domain').value||s.domain===$('domain').value)&&[r.title,r.authors,s.name,s.author,r.venue,s.domain,s.what,s.kind,r.year].join(' ').toLowerCase().includes(q)});
 $('count').textContent=list.length+' of 10';
 $('grades').innerHTML=['', '0','1','2','3','4'].map(g=>'<button data-filter="'+g+'" aria-pressed="'+(g===chosen)+'">'+(g===''?'All grades':grade(g)+' '+['No test','Qualitative','Quantitative','Controlled','Robust'][g])+' <span class="num">'+(g===''?10:studies.filter(s=>s.grade===+g).length)+'</span></button>').join('');
 $('cards').innerHTML=list.map(s=>{
 let r=papers[s.id-1];
 return '<button class="card" data-open="'+s.id+'" aria-haspopup="dialog"><span class="top"><span class="index">'+String(s.id).padStart(2,'0')+'</span><span class="typ">'+s.kind+'</span>'+grade(s.grade)+'</span><strong class="name">'+s.name+'</strong><span class="by">'+s.author+' · '+r.year+'</span><span class="title">'+esc(r.title)+'</span><span class="metric"><span><strong>'+s.stat+'</strong> '+s.what+'</span><span>'+s.compare+'</span></span><span class="bottom">'+orient(s)+'<span class="domain">'+s.domain+'</span><span class="arr">↗</span></span></button>'
 }).join('')||'<div class="blank">No studies match these filters. <button class="clear">Show all ten</button></div>';
}
$('domain').onchange=$('orientation').onchange=$('query').oninput=matrix;
$('grades').onclick=e=>{let v=e.target.closest('[data-filter]')?.dataset.filter;if(v!==undefined){chosen=chosen===v?'':v;matrix()}};
function resetPilot(){chosen=$('query').value=$('domain').value=$('orientation').value='';matrix()}
const names=[['Geographic','grounding'],['Hallucination','reduction'],['Geographic','reasoning'],['Explainability','& control'],['Adaptation','& efficiency']];
function pentagon(s){
 let v=[[180,64],[286,141],[246,266],[114,266],[74,141]],pos=[[180,22],[303,92],[256,301],[104,301],[57,92]];
 return '<svg class="pent" viewBox="0 0 360 330" role="img" aria-label="Five capabilities. Colored vertices indicate evidence type."><polygon points="'+v.join(' ')+'" fill="#edf5ed" stroke="#98b7a9" stroke-width="1.6"/>'+v.map(p=>'<path d="M180 176 L'+p.join(' ')+'" stroke="#acbfb4" stroke-dasharray="3 4"/>').join('')+'<circle cx="180" cy="176" r="43" fill="#174738"/><text x="180" y="173" fill="white" font-size="15" font-weight="600">Claim</text><text x="180" y="190" fill="#d1e7ce" font-size="13">evidence</text>'+v.map(([x,y],i)=>{
 let [u,t]=pos[i],c=s.caps[i][0];return '<g class="c'+(c==='-'?'N':c)+'"><circle cx="'+x+'" cy="'+y+'" r="16" stroke="white" stroke-width="3"/><text x="'+x+'" y="'+(y+5)+'" font-size="14" fill="white" font-weight="700">'+(i+1)+'</text><text x="'+u+'" y="'+t+'" font-weight="600" font-size="13" fill="#223f35">'+names[i][0]+'<tspan x="'+u+'" dy="15">'+names[i][1]+'</tspan></text></g>'
 }).join('')+'</svg>';
}
function openStudy(id){
 const s=byId(id),r=papers[s.id-1];
 let h='<div class="tags">'+grade(s.grade)+'<b>'+scale[s.grade]+'</b><span>·</span>'+orient(s)+'<span>'+s.domain+'</span><button class="jump" data-jump>Five capabilities ↓</button></div><h2 id="detail-title">'+s.name+'</h2><p class="paperTitle">'+esc(r.title)+'</p><p>'+esc(r.authors)+' · '+esc(r.venue)+(r.venue.includes(String(r.year))?'':' · '+r.year)+'</p>';
 h+='<div class="rationale"><b>Why this grade?</b> '+s.reason+'</div><h3>Experiment and results</h3><p>'+s.setup+'</p>';
 h+='<table class="resultsTable"><thead><tr><th>Measure</th><th>Comparison</th><th>Reference</th><th>Result</th><th>Change</th></tr></thead><tbody>'+s.rows.map(t=>'<tr>'+t.map((v,i)=>'<td data-head="'+['Measure','Comparison','Reference','Result','Change'][i]+'">'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table><div class="source">'+s.source+'</div>';
 h+='<h3 id="five" tabindex="-1">Five capabilities</h3><p>Each vertex shows the kind of evidence available. The shape has no numerical scale.</p><div class="caps"><div>'+pentagon(s)+'</div><div>'+s.caps.map((t,i)=>'<div class="cap c'+(t[0]==='-'?'N':t[0])+'"><div><span class="dot">'+(i+1)+'</span><b>'+claims[i]+'</b> <span class="flag">'+statusMap[t[0]]+'</span></div><p>'+t.slice(2)+'</p></div>').join('')+'</div></div>';
 h+='<h3>Attribution, robustness and cost</h3>';
 for(const [title,key] of [['Graph ablation and controls','ablation'],['Statistical evidence','stats'],['Geographic and temporal scope','scope'],['Transfer and robustness','ood'],['Runtime and training','cost'],['Graph construction and updates','build'],['Practical utility','utility']])h+='<div class="detail"><b>'+title+'</b><div>'+s[key]+'</div></div>';
 h+='<div class="cite">'+docLink(r)+'<button data-copy="'+(s.id-1)+'">Copy citation</button><button data-open="'+(s.id%10+1)+'">Next study →</button></div>';
 show('Evidence profile   /   '+String(id).padStart(2,'0')+' of 10',h)
}
$('guide').onclick=()=>show('Pilot methods','<h2 id="detail-title">One final grade per paper</h2><p>Each paper receives the highest level justified by the design of its primary GeoKG comparison. There is no average of capability scores. The grade describes how confidently the study can attribute an effect to a graph. It does not rank paper quality, effect size or publication venue.</p><h3>Evidence strength</h3>'+scale.map((v,i)=>'<div class="claim">'+grade(i)+'<div><b>'+v+'</b><p>'+rules[i]+'</p></div></div>').join('')+
'<h3>Reading the pentagon</h3><p>The five vertices correspond to the claims in Section 2.5. Each vertex has the same radius. The labels describe how the authors examined the capability. A measured result can be positive, negative or mixed.</p>'+
Object.entries(statusMap).map(([k,v],i)=>'<div class="detail c'+(k==='-'?'N':k)+'"><b><span class="flag">'+v+'</span></b><div>'+['A metric directly addresses at least one aspect of the claim.','The metric is related but cannot fully establish the claim.','An example illustrates the behavior.','A relevant outcome was measured without an explicit GeoKG intervention.','No relevant test was identified in the experiment.'][i]+'</div></div>').join('')+
'<h3>Scope and units</h3><p>Fact-oriented papers focus on entities and relations. Scene-oriented work combines context and constraints. Process-oriented work examines sequences or changes over time. Each study has one editorial topic label, even when the paper only provides benchmark context.</p><p>Differences equal result minus reference, calculated from reported values. The abbreviation pp means percentage points. Lower error is desirable. Missing values are never counted as zero. Page numbers start at the first page of the supplied PDF.</p><h3>Pilot limits</h3><p>The first ten catalogue entries all occur in geographic question answering. This sample cannot establish proportions across other applications. The grades and topic labels are provisional review judgments.</p>');

$('details').onclick=e=>{if(e.target.closest('[data-jump]')){$('five').scrollIntoView({block:'start'});$('five').focus({preventScroll:true})}};
let checked=new Set();
function library(){
 let q=$('search').value.trim().toLowerCase(),kind=$('kind').value;
 let rows=unique.filter(r=>(!checked.size||r.sections.some(t=>checked.has(t)))&&(!kind||kind===r.kind)&&[r.title,r.authors,r.venue,r.summary,...r.sections,r.year,byId(r.pilot)?.domain,byId(r.pilot)?.name].join(' ').toLowerCase().includes(q));
 $('total').textContent=rows.length+(rows.length===1?' paper':' papers');
 $('sections').innerHTML=['All papers',...sections].map((v,i)=>{
 let k=i?'5.'+i:'';
 return '<label><input type="checkbox" value="'+k+'" '+((k?checked.has(k):!checked.size)?'checked':'')+'><span>'+(k?k+'  ':'')+v+'</span><strong>'+unique.filter(r=>!k||r.sections.includes(k)).length+'</strong></label>';
 }).join('');
 $('results').innerHTML=rows.map(r=>{
 let s=byId(r.pilot);
 return '<article><div class="tags">'+r.sections.join(' / ')+' · '+r.kind+' · '+r.year+(s?orient(s)+'<span>'+s.domain+'</span>':'')+'</div><h3>'+esc(r.title)+'</h3><p>'+esc(r.authors)+' · '+esc(r.venue)+'</p>'+(r.summary?'<p>'+esc(r.summary)+'</p>':'')+docLink(r)+'<button data-copy="'+papers.findIndex(x=>x.title===r.title)+'">Copy citation</button>'+(s?trigger(s.id,null,'View evidence →'):'')+'</article>';
 }).join('')||'<div class="blank">No matching papers. <button class="reset">Reset filters</button></div>';
}
$('sections').onchange=e=>{let v=e.target.value;if(!v)checked.clear();else if(checked.has(v))checked.delete(v);else checked.add(v);library()};
$('search').oninput=$('kind').onchange=library;
document.addEventListener('click',async e=>{
 let b=e.target.closest('button'),row=e.target.closest('[data-id]');
 if(b?.dataset.open)openStudy(b.dataset.open);
 else if(row)openStudy(row.dataset.id);
 else if(b?.classList.contains('reset')){checked.clear();$('search').value=$('kind').value='';library()}
 else if(b?.classList.contains('clear')){resetPilot()}
 else if(b?.dataset.copy!=null){
 let r=papers[b.dataset.copy],c=r.authors+' ('+r.year+'). '+r.title+'. '+r.venue.replace(' '+r.year,'')+'. '+r.url;
 try{await navigator.clipboard.writeText(c);b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy citation',1600)}
 catch{let box=document.createElement('textarea');box.value=c;b.after(box);box.select()}
 }
});
function route(){
 if(location.hash==='#top'){window.scrollTo(0,0);return}
 let cat=location.hash==='#catalogue';
 $('tab1').classList.toggle('active',!cat);$('tab2').classList.toggle('active',cat);
 $('pilot').hidden=cat;$('catalogue').hidden=!cat;
 $('over').textContent=cat?'51 papers   /   57 section entries   /   5 research areas':'Pilot assessment   /   First 10 papers   /   Section 5.1';
 $('download').href=cat?'catalogue.csv':'pilot.csv';
 $('download').download=cat?'catalogue.csv':'pilot.csv';if(cat)library();else matrix();
 window.scrollTo(0,0);
}
document.querySelector('footer a').onclick=e=>{e.preventDefault();window.scrollTo(0,0)};
window.onhashchange=route;route();