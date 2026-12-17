'use strict';
const {definitions:D,studies:S,comparisons:C,outcomes:O}=DB,root=document.getElementById('root');
const E=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const study=id=>S.find(s=>s.id===id),comp=id=>C.find(c=>c.id===id);
const rows=c=>O.filter(o=>o.comparison_id===c.id),comparisons=s=>C.filter(c=>c.study_id===s.id);
const pilot=S.filter(s=>s.primary),matchedCount=new Set(C.filter(c=>c.type==='Controlled graph substitution').map(c=>c.study_id)).size;
const finding=`Matched graph substitution · ${matchedCount}/${pilot.length} studies`;
const src=(url,label)=>`<a class="ref" target="_blank" rel="noopener" href="${E(url)}">${E(label)}</a>`;
const anchor=(s,c)=>'#study/'+s.id+(c?'/'+c.id.split('--')[1]:'');
const ref=o=>src(o.url,o.source);
const first=c=>rows(c).find(o=>!o.secondary&&o.metric_code===c.key_metric);
const grade=c=>c?.grade||(c?'context':'pending');
const gradeRank={E4:4,E3:3,E2:2,E1:1};
// Sort display rows only. Sort tied grades by year. Preserve catalogue order for ungraded entries.
function byEvidence(studies,selected){
 const rank=s=>gradeRank[selected(s)?.grade]??0;
 return studies.sort((a,b)=>rank(b)-rank(a)||(rank(a)?b.year-a.year:0));
}
// Standalone vector emblems. Each image has its own SVG document and gradient IDs.
const rankIcons=(()=>{
 const metal={
  bronze:['fff3c2','ffc47d','bd6330','793416','ef9656','ffcd8b'],
  silver:['ffffff','e4f2ff','8ea6c4','4a607e','afc7de','f7fbff'],
  platinum:['ffffff','c8fff9','6cc6cb','316b8a','a6e5f1','eefeff'],
  gold:['fffbd7','ffdf81','dd9334','975221','ffc451','fff1b3'],
  ice:['f1ffff','7ffaff','24bcff','2542b7','568aff','c8faff']
 };
 const defs=Object.entries(metal).map(([name,colors])=>'<linearGradient id="'+name+'" x1="0" y1="0" x2=".25" y2="1">'+colors.map((hex,i)=>'<stop offset="'+[0,.22,.5,.66,.86,1][i]+'" stop-color="#'+hex+'"/>').join('')+'</linearGradient>').join('');
 function part(d,fill,stroke,width=2){
  const paint=metal[fill]?'url(#'+fill+')':'#'+fill;
  return '<path d="'+d+'" fill="'+paint+'"'+(stroke?' stroke="#'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round"':'')+'/>';
 }
 const mirror=side=>side+'<g transform="translate(120 0) scale(-1 1)">'+side+'</g>';
 const star=(x,y,r,color)=>'<g transform="translate('+x+' '+y+') scale('+r/10+')">'+part('M0 -10L2 -2L10 0L2 2L0 10L-2 2L-10 0L-2 -2Z',color)+'</g>';
 const bronze=
  part('M60 9L96 23L92 57L81 74L60 90L39 74L28 57L24 23Z','bronze','632c19',3)+
  part('M60 13L60 21L34 31L28 25ZM60 86L80 70L89 55L86 39L73 65Z','ffe5a0')+
  part('M60 21L86 31L82 55L74 67L60 77L46 67L38 55L34 31Z','572b21','8a401c')+
  part('M60 25V73L49 64L41 54L38 33Z','87402a')+
  part('M39 36L60 46L81 36L78 50L60 63L42 50Z','bronze','fbba75',1.6)+
  part('M39 36L60 46L81 36L78 42L60 53L42 42Z','ffe2a1')+
  part('M60 46V63L78 50L81 36Z','c16a37')+
  part('M60 27L68 34L60 41L52 34Z','ffbd69')+part('M60 27L60 41L52 34Z','fff3bf');
 const silver=
  mirror(part('M34 34L9 25L18 45L13 44L25 60L41 67Z','silver','40526a',2.8)+part('M12 29L31 37L34 45L19 38Z','f1fcff')+part('M17 44L33 50L34 54Z','344963'))+
  part('M60 5L94 24L90 61L60 93L30 61L26 24Z','silver','364760',3)+
  part('M60 9L60 19L37 32L30 26ZM60 88L87 59L80 55L60 76Z','f4fcff')+
  part('M60 9L90 26L83 32L60 19ZM60 88L33 59L40 55L60 76Z','8398b4')+
  part('M60 18L83 31L80 56L60 77L40 56L37 31Z','263d5a','4e627a',2)+
  part('M60 21L60 73L43 55L40 33Z','4d6582')+
  part('M60 24L67 38L82 40L71 51L74 66L60 59L46 66L49 51L38 40L53 38Z','silver','263b55',1.8)+
  part('M60 24V46L53 38ZM60 46L82 40L67 38ZM60 46L74 66L60 59ZM60 46L46 66L49 51ZM60 46L38 40L53 38Z','f9fdff')+
  part('M60 46L71 51L82 40ZM60 46L46 66L60 59Z','94aac2');
 const platinum=
  mirror(part('M43 33L6 13L13 40L22 47L14 46L24 62L46 74Z','platinum','254964',3)+
   part('M10 19L42 36L38 43L16 30Z','f5ffff')+
   part('M14 36L35 46L36 54L22 46Z','246080')+
   part('M20 50L39 57L40 64L26 58Z','d9ffff'))+
  part('M60 4L72 19L90 26L86 58L60 95L34 58L30 26L48 19Z','silver','213956',3)+
  part('M60 7L60 18L39 35L34 28L50 21ZM60 90L83 57L75 54L60 74Z','ffffff')+
  part('M60 16L83 35L80 53L60 81L40 53L37 35Z','123951','496382')+
  part('M60 21L78 40L60 72L42 40Z','platinum','daffff',2)+
  part('M60 21L60 46L42 40Z','e2ffff')+part('M60 21L78 40L60 46Z','70f5ef')+
  part('M60 46L78 40L60 72Z','0a8f9e')+part('M60 46L42 40L60 72Z','22d5ca')+
  star(60,42,11,'ffffff');
 const diamond=
  mirror(part('M45 31L3 14L9 33L23 44L10 40L18 56L30 63L22 62L35 77L54 82Z','gold','24395d',3)+
   part('M8 20L42 34L41 50L13 32Z','ice','9f591f',1.5)+
   part('M10 22L42 35L40 40L14 28Z','e5ffff')+
   part('M15 45L39 54L47 68L21 54Z','ice','93551f',1.5)+
   part('M18 47L39 55L40 59L22 52Z','b8ffff')+
   part('M30 66L47 72L50 79L38 74Z','234987'))+
  part('M34 12L51 22L60 3L69 22L86 12L80 34H40Z','gold','73431d',2.5)+
  part('M60 8L65 21L60 25L55 21Z','fffac9')+
  part('M39 25H81L96 43L60 96L24 43Z','gold','263452',3)+
  part('M28 43L40 28H80L90 40L80 35H42ZM60 92L92 44L80 51L60 77Z','ffef9e')+
  part('M42 32H78L89 44L60 85L31 44Z','142b66','894c1d')+
  part('M44 35H76L85 45L60 78L35 45Z','ice','b1feff',2)+
  part('M35 45L44 35L50 45L60 35L71 45L76 35L85 45Z','d3ffff')+
  part('M35 45L50 45L60 78Z','2766df')+
  part('M50 45L71 45L60 78Z','36dfff')+
  part('M60 78L71 45H85Z','3551d6')+
  part('M60 35L71 45L76 35ZM50 45L60 78V45Z','87f7ff')+
  star(48,41,13,'ffffff')+star(80,48,6,'ffffff');
 return Object.fromEntries(Object.entries({E1:bronze,E2:silver,E3:platinum,E4:diamond}).map(([key,art])=>{
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100"><defs>'+defs+'</defs>'+art+'</svg>';
  return [key,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)];
 }));
})();

const tier=D.grade_labels;
function gradePill(g){
 const name=g+' · '+tier[g]+' · '+D.grades[g];
 return '<span class="badge '+g+' notranslate" translate="no" role="img" title="'+E(name)+'" aria-label="'+E(name)+'"><img class="rankEmblem" width="54" height="45" src="'+rankIcons[g]+'" alt=""><span class="rankCode">'+g+'</span></span>';
}
const metricArrow=o=>o.better==='lower'?' ↓':o.better==='higher'?' ↑':'';
const measure=o=>reading(o.metric+metricArrow(o));
const orderKey='<div class="metricKey">'+reading('↑ Higher is better')+reading('↓ Lower is better')+'<span>Color shows the observed result.</span></div>';
const observed=id=>O.find(r=>r.id===id);
function effectTag(label,caption=label){
 const cls=({Improved:'gain',Declined:'loss',Mixed:'varied',Unchanged:'same'})[label]||'unknown';
 return '<span class="outcomeTag '+cls+'">'+E(caption)+'</span>';
}
function capStatus(a){
 if(a.evidence_type==='Proxy'&&a.effect)return '<span class="proxyStatus">Proxy '+effectTag(a.effect)+'</span>';
 return effectTag(a.display);
}
function measuredEffect(a){
 return a.evidence_type==='Proxy'&&a.effect?effectTag(a.effect,'Proxy '+a.effect.toLowerCase()):effectTag(a.display);
}
function badge(c){
 if(!c?.grade)return '<span class="neutral">'+D.grades[grade(c)]+'</span>';
 return '<span class="evidencePair">'+gradePill(c.grade)+effectTag(c.effect)+'</span>';
}
function mechanism(s){
 if(!s.primary)return 'Not yet assessed';
 return '<strong>'+E(s.mechanism)+'</strong>'+(s.status==='context'?'':'<small>'+E(s.orientation)+' · '+E(s.mechanism_section.split(' · ').map(k=>k.split(' ')[0]).join(' / '))+'</small>');
}
function evaluationLimit(c){
 const notes={
  'disasterlex':'The overall score combines routing, graph matching, SQL joins and disclosure. It cannot show how well a model understands disaster processes.',
  'geoqamap':'The paper shows three map queries. It reports no accuracy test for place lookup, population filters or date calculations.',
  'traffic-assistant':'The total counts correct answers across several tasks, including retries. No separate spatial metric is available.',
  'peace':'Locating map components tests page layout. The reasoning score combines several tasks without a separate measure of spatial inference.',
  'georisk-rag':'The authors group answers by geographic context. The comparison does not directly measure the accuracy of spatial relations.'
 };
 if(first(c).unit==='s')return 'Time and resource use describe efficiency. They do not measure geographic accuracy.';
 return notes[c.study_id]||'No separate measure matches the seven categories.';
}
function evaluation(c){
 const cats=c.geographic_evaluation;
 if(!cats.length){
  const id='why-'+E(c.id),name=E(study(c.study_id).name);
  return '<span class="evalHelp"><button type="button" class="noCategory" aria-label="Why is '+name+' unclassified here?" aria-describedby="'+id+'"><span aria-hidden="true">—</span><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M10 9v5M10 6v1" stroke-linecap="round"/></svg></button>'+
    '<span id="'+id+'" class="evalTip" role="tooltip" hidden><b>'+name+'</b>'+E(evaluationLimit(c))+'</span></span>';
 }
 const label=filters.geo||cats[0];
 const m=rows(c).find(o=>!o.secondary&&o.geographic_evaluation===label);
 const extra=filters.geo?'':cats.slice(1).join(' · ');
 const detail=m&&m.geographic_evaluation!==first(c).geographic_evaluation?'<small>'+measure(m)+' · '+reading(pair(m))+'</small>':'';
 return '<strong>'+E(label)+'</strong>'+detail+(extra?'<small>'+E(extra)+'</small>':'');
}
function summaryMetric(c){
 const o=first(c);
 if(o.observation)return '3 map examples';
 if(c.aggregation)return c.higher+' of '+c.models+' improved';
 if(c.id==='disasterlex--edge-types')return '2 of 2 declined';
 return pair(o);
}
function result(c){
 const o=first(c);
 return '<strong class="mainval">'+reading(summaryMetric(c))+'</strong><small>'+(o.observation?'SPARQL · Wikidata':measure(o))+'</small>';
}
function headline(c){
 const o=first(c);
 if(o.observation)return reading('Wikidata · 3 map queries');
 const names=reading(c.baseline+' vs. '+c.tested);
 if(c.aggregation||c.id==='disasterlex--edge-types')return measure(o)+' · '+reading(summaryMetric(c))+'<small>'+names+'</small>';
 return measure(o)+' · '+reading(num(o,o.delta,true))+' <small>'+reading(c.baseline+' '+num(o,o.baseline)+' vs. '+c.tested+' '+num(o,o.result))+'</small>';
}
function observationList(s,a){
 const records=a.observations.map(observed);
 if(!records.length)return '<div class="noValue">'+brief(a.interpretation)+' '+src(s.url,a.source)+'</div>';
 return records.map(r=>{
  const c=comp(r.comparison_id);
  if(r.observation)return '<div>'+E(r.subgroup)+' · '+ref(r)+'</div>';
  const model=r.subgroup?'<span class="modelName">'+reading(r.subgroup)+'</span>':'';
  const delta=reading(num(r,r.delta,true));
  const deltaClass=r.effect==='Improved'?'gain':r.effect==='Declined'?'loss':'same';
  return '<div class="observation"><div class="metricName">'+measure(r)+model+'</div>'+
   '<div class="observationPair"><span>'+E(c.baseline)+' <b>'+reading(num(r,r.baseline))+'</b></span> <span class="versus">vs.</span> <span>'+E(c.tested)+' <b>'+reading(num(r,r.result))+'</b></span></div>'+
   '<div class="obsDelta"><span class="change '+deltaClass+'">'+delta+'</span>'+ref(r)+'</div></div>';
 }).join('');
}
function axisTable(s,selected){
 const head='<thead><tr><th scope="col">Capability</th><th scope="col">Evidence</th><th scope="col">Metric and comparison</th><th scope="col">Observed effect</th></tr></thead>';
 return '<table class="axisTable">'+head+'<tbody>'+s.capabilities.map((a,i)=>
  '<tr id="cap'+i+'"'+(i===selected?' class="chosenAxis"':'')+'><th scope="row">'+E(a.capability)+'</th><td><span class="evidenceType">'+E(a.evidence_type)+'</span></td><td>'+observationList(s,a)+(a.observations.length?'<small>'+E(a.interpretation)+'</small>':'')+'</td><td>'+measuredEffect(a)+'</td></tr>').join('')+'</tbody></table>';
}
const shorter=['Geographic grounding','Hallucination reduction','Geographic reasoning','Explainability & control','Adaptation & efficiency'];
function pentagon(s,chosen){
 const a=s.capabilities[chosen];
 const rays=[0,1,2,3,4].map(i=>[50+37*Math.sin(i*Math.PI*2/5),50-37*Math.cos(i*Math.PI*2/5)]);
 const geometry='<svg class="outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="'+rays.map(pt=>pt.join(',')).join(' ')+'"/>'+rays.map(([x,y],i)=>'<line x1="50" y1="50" x2="'+x+'" y2="'+y+'" class="'+(i===chosen?'activeLine':'')+'"/>').join('')+'</svg>';
 const nodes=s.capabilities.map((v,i)=>'<button type="button" class="vertex" style="left:'+rays[i][0]+'%;top:'+rays[i][1]+'%" data-axis="'+i+'" aria-controls="axisDetail" aria-pressed="'+(chosen===i)+'"><b>'+E(shorter[i])+'</b><span>'+E(v.evidence_type)+'</span></button>').join('');
 return '<div class="mapWrap"><div class="pentagon" role="group" aria-label="Choose a capability">'+geometry+'<div class="mapCenter">'+reading(s.name)+'<small>Choose a vertex</small></div>'+nodes+'</div>'+
 '<div class="axisDetail" id="axisDetail" aria-live="polite"><div class="axisLead"><span class="evidenceType">'+E(a.evidence_type)+'</span>'+effectTag(a.display)+'</div><h3>'+E(a.capability)+'</h3>'+observationList(s,a)+(a.observations.length?'<p>'+E(a.interpretation)+'</p>':'')+
 '<div class="axisEnd">All five vertices are equally spaced. Distance carries no score.</div></div></div>';
}
function evaluationMetrics(c){
 if(!c.geographic_evaluation.length)return '<dt>Geographic evaluation</dt><dd>— '+E(evaluationLimit(c))+'</dd>';
 return c.geographic_evaluation.map(label=>{
  const metrics=new Set(rows(c).filter(o=>!o.secondary&&o.geographic_evaluation===label).map(measure));
  return '<dt>'+E(label)+'</dt><dd>'+[...metrics].join(' · ')+'</dd>';
 }).join('');
}
let capView='table',chosenAxis=-1,viewStudy='';
function capability(s){
 if(viewStudy!==s.id){viewStudy=s.id;chosenAxis=-1}
 const map=capView==='pentagon';
 const controls=['table','pentagon'].map(v=>'<button type="button" data-view="'+v+'" aria-pressed="'+(capView===v)+'">'+(v==='table'?'Table':'Pentagon')+'</button>').join('');
 return '<section class="measured" id="measured"><div class="viewHeader"><h2>Measured capabilities</h2><div class="viewChoice" role="group" aria-label="Presentation">'+controls+'</div></div>'+
 '<p class="viewIntro">Effects refer to the reported metrics. A better proxy alone cannot establish a capability gain.</p>'+
 (map?pentagon(s,Math.max(chosenAxis,0)):axisTable(s,chosenAxis))+orderKey+'</section>';
}
function capabilityMatrix(){
 return table(['Study',...D.claims],byEvidence([...pilot],s=>comp(s.primary)).map(s=>[
  '<a href="'+anchor(s)+'">'+reading(s.name)+'</a>',...s.capabilities.map((v,i)=>{
   const r=observed(v.observations[0]);
   return '<a class="matrixLink" href="'+anchor(s,comp(s.primary))+'/capabilities/'+i+'">'+capStatus(v)+'<small>'+(r?measure(r):v.display===v.evidence_type?'':E(v.source))+'</small></a>';
  })]));
}

function reading(value){
 return '<span class="notranslate reading" translate="no">'+E(value)+'</span>';
}

function num(o,v,delta=false){
 if(v==null)return '—';
 const sign=delta?(v>0?'+':v<0?'−':''):'',a=Math.abs(v);
 if(o.unit==='s'&&o.metric_code==='training_time'){
  return sign+[Math.floor(a/3600)+' h',Math.floor(a%3600/60)+' min',a%60+' s'].filter(x=>!x.startsWith('0 ')).join(' ');
 }
 const digits=(!delta&&v===o.baseline?o.baseline_precision:null)??o.precision;
 const value=a.toLocaleString('en-US',{minimumFractionDigits:digits,maximumFractionDigits:digits});
 if(o.denominator&&!delta)return value+'/'+o.denominator;
 const unit=o.unit==='%'?(delta?' pp':'%'):['score','RMSE','κ'].includes(o.unit)?'':' '+(delta&&a===1&&o.unit==='answers'?'answer':o.unit);
 return sign+value+unit;
}
function pair(o){return o.baseline==null?num(o,o.result):num(o,o.baseline)+' vs. '+num(o,o.result)}

const pairName=c=>c.baseline?E(c.baseline)+' <span class="flow">vs.</span> '+E(c.tested):E(c.tested);

const dataFiles={'studies.csv':'Studies','comparisons.csv':'Comparisons','outcomes.csv':'Outcomes','metrics.csv':'Metric definitions','capabilities.csv':'Measured capabilities','evidence.json':'Complete JSON'};
function downloads(){
 return `<section id="downloads"><h2>Data downloads</h2><div class="miniKey"><span>Study · Comparison · Outcome</span><span>CSV blanks = JSON null</span></div><div class="downloads">`+Object.entries(dataFiles).map(([name,title])=>`<a download="${name}" href="${typeof embedded==='undefined'?name:embedded[name]}">${title} · ${name.split('.')[1].toUpperCase()}</a>`).join('')+'</div></section>';
}
function unique(v){return [...new Set(v.filter(Boolean))].sort()}
let filters={q:'',level:'',task:'',stage:'',field:'',orientation:'',geo:'',type:'',scope:''},extra=false;
const scopeLabel={'addressrag':'Full system','disasterlex':'Graph substitution','geohalubench':'Training pipeline','georisk-rag':'Response policy','carag':'Retrieval filter','gnlm':'Full system','geoqamap':'Worked examples','traffic-assistant':'Model comparison'};
const textId='Empirical Evidence of GeoKG-enhanced LLMs';
function select(id,title,values,st){
 return `<select name="${id}" aria-label="${title}"><option value="">${title}</option>`+values.map(v=>{const [k,l]=Array.isArray(v)?v:[v,v];return `<option value="${E(k)}" ${st[id]===k?'selected':''}>${E(l)}</option>`}).join('')+'</select>';
}
function list(){
 const st=filters,groups=['E4','E3','E2','E1','context','pending'].map(g=>[g,tier[g]?g+' · '+tier[g]:D.grades[g]]);
 root.innerHTML=`<h1>${textId}</h1><p class="lead">${E(D.question)}</p>
 <form id="filters" role="search"><div class="filters"><label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg><input type="search" name="q" aria-label="Search studies" value="${E(st.q)}" placeholder="Search studies, authors or metrics"></label>
 ${select('level','All grades & statuses',groups,st)}${select('task','All applications',D.tasks,st)}
 <button id="more" type="button" aria-controls="moreFilters" aria-expanded="${extra}"><svg width="17" height="17" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="1.5" aria-hidden="true"><path d="M1 6h5m4 0h9M1 14h10m4 0h4"/><circle cx="8" cy="6" r="2"/><circle cx="13" cy="14" r="2"/></svg>More filters</button></div>
 <div class="more" id="moreFilters" ${extra?'':'hidden'}>${select('field','All domains',unique(S.map(s=>s.field)),st)}${select('orientation','GeoKG type',['Fact','Scene','Process'],st)}${select('stage','Graph use',unique(S.map(s=>s.stage)),st)}${select('type','Comparison type',unique(C.map(c=>c.type)),st)}${select('geo','Geographic evaluation',D.evaluations,st)}${select('scope','Validation scope',['Matched substitution','Component ablation','Multiple models','Case examples','Benchmark only'],st)}</div></form>
 <div id="matches"></div>`;
 const form=document.querySelector('#filters'),box=document.querySelector('#matches');
 form.onsubmit=e=>e.preventDefault();
 form.querySelector('#more').onclick=e=>{extra=!extra;e.currentTarget.setAttribute('aria-expanded',String(extra));document.querySelector('#moreFilters').hidden=!extra};
 form.oninput=e=>{st[e.target.name]=e.target.value;draw()};
 function draw(){
  const gradeSelect=form.querySelector('select[name="level"]');
  if(gradeSelect?.style){
   const icon=rankIcons[st.level];
   gradeSelect.style.backgroundImage=icon?'url("'+icon+'")':'';
   gradeSelect.classList.toggle('withEmblem',!!icon);
  }
  const chosen=new Map();
  const data=S.filter(s=>{
   const cs=comparisons(s);
   if(st.task&&!s.tasks.includes(st.task)||st.field&&s.field!==st.field||st.orientation&&s.orientation!==st.orientation||st.stage&&s.stage!==st.stage)return false;
   const q=st.q.trim().toLowerCase(),general=[s.title,s.name,s.authors,s.year,s.domain,s.field,s.mechanism,s.mechanism_section].join(' ').toLowerCase().includes(q);
   if(!cs.length)return (!st.level||st.level==='pending')&&!st.type&&!st.geo&&!st.scope&&general;
   const c=cs.find(d=>{
    if(st.level&&grade(d)!==st.level||st.type&&d.type!==st.type||st.geo&&!d.geographic_evaluation.includes(st.geo))return false;
    if(st.scope&&!({'Matched substitution':d.type==='Controlled graph substitution','Component ablation':d.type==='Graph ablation','Multiple models':d.models>1||['traffic-assistant','stark','disasterlex'].includes(s.id),'Case examples':d.type==='Case','Benchmark only':s.status==='context'})[st.scope])return false;
    return general||[d.baseline,d.tested,d.scope,d.task_sentence,d.model,...d.top_results.map(r=>r.name),...rows(d).flatMap(o=>[o.metric,o.subgroup,o.metric_code.replaceAll('_',' ')])].join(' ').toLowerCase().includes(q);
   });
   if(!c)return false;
   chosen.set(s.id,c);return true;
  });
  byEvidence(data,s=>chosen.get(s.id));
  const active=Object.values(st).some(Boolean);
  const headings=['Study and task','GeoKG mechanism','Comparison','Geographic evaluation','Key outcome','Evidence strength'];
  const count=active?data.length+' '+(data.length===1?'study':'studies'):S.length+' studies · '+pilot.length+' reviewed';
  box.innerHTML=`<div class="resetline" aria-live="polite">${count}${active?'<button id="clear">Clear filters ×</button>':''}</div>`+
   `<table class="mainTable"><thead><tr>${headings.map(h=>'<th scope="col">'+h+'</th>').join('')}</tr></thead><tbody>`+
   data.map(s=>{
    const c=chosen.get(s.id),url=anchor(s,c&&!c.primary?c:null),title=`<a href="${url}" class="studyName">${s.primary?reading(s.name):E(s.name)}</a>`;
    if(!c)return `<tr class="awaiting" data-url="${url}"><th scope="row" colspan="5">${title}<small>${E(s.year+' · '+s.authors)}</small><small>${E(s.tasks.join(' / '))} · ${E(s.field)} · ${E(s.domain)}</small></th><td data-title="Status">${badge(null)}</td></tr>`;
    const cells=[title+` <span class="year">${s.year}</span><small>${E(s.domain)} · ${E(s.application==='Geographic question answering'?'Geographic QA':s.application)}</small>`,
     mechanism(s),pairName(c)+`<small>${E(c.grade?c.type:(s.id==='stark'?'Model comparison':'Agent modules'))}</small>`,
     evaluation(c),result(c)+ref(first(c)),
     badge(c)+(c.grade?`<small>${E(c.primary?scopeLabel[s.id]:c.scope)}</small>`:'')];
    return `<tr data-url="${url}">${cells.map((v,i)=>i?`<td data-title="${headings[i]}"><div>${v}</div></td>`:`<th scope="row">${v}</th>`).join('')}</tr>`;
   }).join('')+'</tbody></table>'+(data.length?'':'<p class="empty">'+(st.geo==='Geographic process understanding'?'None of the reviewed comparisons directly tests geographic process understanding.':'No comparisons match these filters.')+'</p>');
   if(data.some(s=>chosen.has(s.id)&&!chosen.get(s.id).geographic_evaluation.length)){
   box.querySelector('.resetline').insertAdjacentHTML('beforeend','<span class="evalKey">— No separate measure · Hover or tap for details</span>');
  }
  if(active)box.querySelector('#clear').onclick=()=>{for(let k in st)st[k]='';list()};
 }
 draw();
}
const sourceNote='NR means the target value was not reported. Not tested means the applicable question was not evaluated. N/A means it falls outside the design. None of these values counts as zero.';
function table(headers,body){
 const labels=headers.map(h=>E(h.replace(/<[^>]+>/g,'')));
 return `<div class="scroll"><table class="smallTable"><thead><tr>${headers.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${body.map(r=>'<tr>'+r.map((x,i)=>i?'<td data-label="'+labels[i]+'">'+x+'</td>':'<th scope="row">'+x+'</th>').join('')+'</tr>').join('')}</tbody></table></div>`;
}
function outcomeTable(c){
 const o=first(c), ranked=c.top_results;
 if(!ranked.length){
  return '<p>Worked examples only. No comparable scores.</p><div class="miniKey caseSources">'+rows(c).map(r=>src(r.url,r.subgroup+' · '+r.source)).join('')+'</div>';
 }
 const models=c.study_id==='disasterlex';
 const up=o.better==='higher',metric=reading(o.metric+(up?' ↑':' ↓'));
 const rank=i=>'<span class="rankTag rank'+i+'">'+(i===0?'Best':c.id==='traffic-assistant--api'?'Joint second':'Runner-up')+'</span>';
 const system=c.tested==='Expert graph'?'DisasterLex':c.tested;
 const scope=reading(c.rank_scope)+'<span>'+(up?'Higher':'Lower')+' is better</span>';
 let h='<div class="miniKey rankScope">'+scope+'</div>';
 if(models){
  const format=(r,k)=>reading(num(r,r[k]).replace(/ points$/,'')+' ± '+num(r,r.interval[k]));
  h+=table(['Rank','Model',reading(c.baseline),reading(system+' · Overall ↑'),'Difference','Source'],ranked.map((entry,i)=>{
   const r=rows(c).find(x=>x.metric_code===c.key_metric&&x.subgroup===entry.name);
   return [rank(i),reading(entry.name),format(r,'baseline'),'<strong>'+format(r,'result')+'</strong>',reading(num(r,r.delta,true)),ref(r)];
  }));
  h+='<div class="miniKey">'+reading('Overall · 0–5 points')+reading('Mean ± SD · 3 seeds')+'<span>Ranked by '+E(system)+' mean</span>'+(o.delta_origin?.startsWith('Author')?'<span>Author-reported differences</span>':'')+'</div>';
 }else{
  h+=table(['Rank','System',metric,'Source'],ranked.map((entry,i)=>[
   rank(i),reading(entry.name),'<strong>'+reading(num(o,entry.value))+'</strong>',ref(o)
  ]));
  if(c.study_id==='traffic-assistant')h+='<div class="miniKey">Counted from Table IV, including retries.</div>';
 }
 return '<div class="rankedResults">'+h+'</div>';
}
function metadata(c,s){
 const info=[['Comparison',c.type],['Graph use',c.stage],['Model',c.model?.startsWith('Seven models')?'7 paired models':c.model],['Evaluation',c.test_set],['Sample',c.sample_size],['Geography',c.geography],['Seeds',c.seeds]];
 if(s.benchmark?.size)info.push(['Benchmark size',s.benchmark.size.toLocaleString('en-US')+' '+s.benchmark.unit]);
 if(s.benchmark?.size)info.push(['Benchmark source',s.benchmark.source]);
 if(first(c).interval?.type.startsWith('95%')){
  const ci=first(c).interval;
  const bounds=k=>ci[k].map(v=>num(first(c),v)).join('–');
  info.push(['95% CI per group',c.baseline+' '+bounds('baseline')+' · '+c.tested+' '+bounds('result')]);
 }
 const more=[c.changed,c.matching,c.prompt_match,c.budget_match,c.extra_note,s.benchmark?.basis,...(c.primary?[s.setup,s.stats,s.scope]:[])].filter(v=>v&&v!=='N/A');
 return '<dl>'+info.filter(([k,v])=>v!=null&&v!=='N/A').map(([k,v])=>`<dt>${k}</dt><dd>${['Model','95% CI per group','Benchmark size'].includes(k)?reading(v):E(v)}</dd>`).join('')+'</dl><details><summary>Full study notes</summary>'+more.map(v=>'<p>'+brief(v)+'</p>').join('')+'</details>';
}

function brief(t){
 const rx=/([+−]?\d+(?:[,.]\d+)*(?:%| (?:pp|percentage points|overall points|points|min|s\/text|s|h|tokens)\b)?|GPT-4o|GeoKG|R1 API|o3\b|Gemini|Graph ReAct|SPARQL|Wikidata|SpatialKG|USGS|CGS|CI\b|RMSE|STA\b|NR\b|N\/A|↑↓|↑|↓|↕|≈)/g;
 return t.split(rx).map((v,i)=>i%2?reading(v):E(v)).join('');
}

function taskText(c){return c.task_sentence}

function detail(s,c,tab){
 const url=anchor(s,c||null),tabs=[['result','Overview'],['capabilities','Measured capabilities'],['paper','Paper & method']];
 const top=`<div class="crumb"><a href="#applications">Applications</a><button data-copy>${location.protocol==='file:'?'Copy paper URL':'Copy link'}</button></div>`;
 if(!c){
  root.innerHTML=top+`<h1>${E(s.title)}</h1>${badge(null)}<p>${E(s.authors)} · ${s.year} · ${E(s.venue)}</p><p>${E(s.tasks.join(' / '))} · ${E(s.domain)}</p>${src(s.url,'Original publication')}`;return;
 }
 let h=top+`<div class="studyHeader"><h1>${reading(s.name)}</h1><div>${badge(c)}</div></div><p class="subtitle">${s.year} · ${E(s.application)} · ${E(s.domain)}${s.orientation?' · <span class="orientation">'+E(s.orientation)+'</span>':''}</p>
`;
 if(!c.primary)h+='<p class="note">Other comparison · <a href="'+anchor(s)+'">View primary comparison</a></p>';
 h+=`<div class="tabset">${tabs.map(([id,t])=>`<a href="${url}/${id}" ${id===tab?'aria-current="page"':''}>${t}</a>`).join('')}</div>`;
 if(!c.primary&&tab==='capabilities')h+='<p class="note">Study-wide evidence · the badge above applies to the selected comparison.</p>';
 if(tab==='capabilities')h+=capability(s);

 else if(tab==='paper')h+=`<h2>${E(s.title)}</h2><p>${E(s.authors)} · ${E(s.venue)} · ${s.year}</p>${src(s.url,'Original publication')} <button data-cite="${s.id}">Copy citation</button>`+[['Method','method'],['Example','case'],['Efficiency','cost'],['Graph construction','build'],['Limitations','limits']].map(([title,k])=>'<details><summary>'+title+'</summary><p>'+brief(s[k])+'</p></details>').join('')+src(s.url,s.source);
 else{
  h+=`<section><h2>Task</h2><p>${E(taskText(c))}</p>
   <p class="findingLine">${headline(c)}</p>
   <h2>Results</h2>${outcomeTable(c)}</section>`;
  h+='<div class="attribution"><strong>Evidence and limits</strong><p>'+E(c.reason)+'</p>'+src(c.url,c.grade_source)+'</div>';
  const cs=comparisons(s).filter(d=>d!==c);
  if(cs.length)h+='<details class="others"><summary>Other comparisons ('+cs.length+')</summary>'+cs.map(d=>`<a class="compareLink" href="${anchor(s,d)}"><div>${pairName(d)}<small>${E(d.scope)}${d.primary?' · Primary comparison':''}</small></div><div>${d.grade?result(d):E(first(d).metric)+' · '+reading(pair(first(d)))}</div><div>${badge(d)}</div><span aria-hidden="true">›</span></a>`).join('')+'</details>';
  h+='<details class="mechanism"><summary>Mechanism and evaluation</summary><p>'+E(s.mechanism_note)+' '+src(s.url,s.mechanism_source)+'</p><dl><dt>Review mapping</dt><dd>'+E((s.orientation?'§2.2 '+s.orientation+' · ':'')+s.mechanism_section)+'</dd>'+evaluationMetrics(c)+'</dl></details>';
  h+=`<details><summary>Setup</summary>${metadata(c,s)}${src(c.url,c.grade_source)}</details>`;
 }
 root.innerHTML=h;
}

function methods(){
 const rules=[
 ['E4','A controlled comparison also reports checkable uncertainty for the difference or repeats the contrast independently. State what was replicated.'],
 ['E3','Remove or replace the graph, or isolate a component. Check the base model, test cases, input scope, prompts and inference budget. Flag unverified matching.'],
 ['E2','A numerical comparison measures a system, training or module change. Several factors can vary together.'],
 ['E1','A trace, worked query or correction demonstrates graph use. An illustrative example cannot quantify the benefit of graph access.']];
 const findings=[
 ['Geographic grounding','Address hierarchy','addressrag',2],
 ['Hallucination reduction','Full system','gnlm',0],
 ['Geographic reasoning','Route reasoning','geohalubench--cityeval',0],
 ['Explainability & control','Response policy','georisk-rag',1],
 ['Adaptation & efficiency','Slower retrieval','carag--cost',0]];
 root.innerHTML='<h1>Methods &amp; Findings</h1><p class="lead">'+finding+'</p>'+
 '<div class="jump"><a href="#methods/matrix">Capability matrix</a><a href="#methods/mapping">Review mapping</a><a href="#methods/rules">Grading rules</a><a href="#methods/downloads">Downloads</a></div>'+
 '<h2>Findings by capability</h2>'+table(['Capability','Study','Metric','Difference','Scope','Source'],findings.map(([t,note,id,index])=>{
  const c=comp(id)||comp(study(id).primary),s=study(c.study_id);
  const r=rows(c)[index];
  return [E(t),'<a href="'+anchor(s,c)+'">'+reading(s.name)+'</a>',measure(r),'<span class="change '+(r.effect==='Improved'?'gain':'loss')+'">'+reading(num(r,r.delta,true))+'</span>',E(note),ref(r)];
 }))+orderKey+
 '<section id="matrix"><h2>Capability matrix</h2><p class="note">Each cell opens the supporting comparison. Proxy effects apply only to the indicator. Case examples and benchmarks do not establish graph gains.</p>'+capabilityMatrix()+'<p class="note">'+E(sourceNote)+'</p></section>'+
 '<h2>Geographic evaluation</h2><p>Each label describes a measured outcome in the selected comparison. A dash (—) means no separate measure fits these seven categories. The original results remain available. A benchmark alone cannot establish a GeoKG benefit.</p>'+
 table(['Category','What the metric tests','Studies'],D.evaluations.map((label,i)=>[E(label),[
 'Whether retrieval finds relevant evidence.',
 'Whether the answer addresses the question or agrees with its sources.',
 'Whether places, attributes or location-specific facts are correct.',
 'Whether a direction, hierarchy or other spatial relation is correct.',
 'Whether a system can infer positions or solve spatial problems.',
 'Whether a position or fact is correct for the specified time.',
 'Whether a system explains or predicts how a geographic process unfolds.'
 ][i],String(new Set(C.filter(c=>c.geographic_evaluation.includes(label)).map(c=>c.study_id)).size)]))+
 '<p class="note">Counts include all reviewed comparisons, including benchmarks. A study can appear in more than one category. Zero means no qualifying measure was found.</p>'+
 '<section id="mapping"><h2>Review mapping</h2>'+
 '<p>Sections 2.2, 3 and 4 of the review inform the graph type, retrieval and knowledge alignment labels. These are editorial mappings. The five capabilities organize the evidence without assigning scores or weights.</p>'+
 '<details><summary>GeoKG mechanisms by study</summary>'+table(['Study','§2.2 Graph type','Retrieval or alignment','Graph use','Source'],byEvidence([...pilot],s=>comp(s.primary)).map(s=>[
 '<a href="'+anchor(s)+'">'+reading(s.name)+'</a>',s.orientation?E(s.orientation)+'-oriented':'Benchmark',E(s.mechanism_section),E(s.mechanism_note),src(s.url,s.mechanism_source)
 ]))+'</details></section>'+
 `
 <section id="rules"><h2>Grading rules</h2>`+
 table(['Grade','Type','Design'],rules.map(([g])=>[gradePill(g)+'<span class="rankName">'+tier[g]+'</span>',E(D.grades[g]),{E4:'E3 + uncertainty or replication',E3:'Controlled graph intervention',E2:'Quantitative comparison · multiple changes',E1:'Graph use + worked example'}[g]]))+
 '<div class="miniKey"><span>Benchmark · outside scale</span><span>Pending · unreviewed</span><span>Direction ≠ significance</span></div><details><summary>Full grading notes</summary>'+
 rules.map(([g,t])=>`<article><h3>${g} · ${D.grades[g]}</h3><div>${E(t)}</div></article>`).join('')+
 `<p>One primary comparison per study. Filtering shows the first matching comparison. Studies are ordered by the displayed evidence grade, highest first. Within a grade, newer studies appear first. Ungraded studies keep their catalogue order. The capability matrix uses primary grades. Numeric differences use the two underlying values unless the authors give a more precise change. Results retain the paper’s metric and scale. Only differences between percentages use pp (percentage points). The summary compares the named baseline and tested system. Rankings show the two best values for one metric within the stated evaluation. Secondary comparisons rank the selected pair or model group. Ties share a rank. Examples without scores remain unranked. Evidence strength describes the comparison design. Metric direction and observed effect are separate.</p></details></section>`+downloads();
}
let lastList=0;
function route(){
 const [view,id,slug,tab,idx]=location.hash.slice(1).split('/');
 const s=view==='study'&&study(id);
 const active=['methods','findings'].includes(view)?'methods':'applications';
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title=(s?s.name+' · ':active==='methods'?'Methods & Findings · ':'')+textId;
 let target;
 if(s){
  const c=comp(id+'--'+slug)||comp(s.primary);
  if(tab==='capabilities'&&idx!==undefined){viewStudy=id;chosenAxis=/^[0-4]$/.test(idx)?Number(idx):0;capView='table'}
  detail(s,c,tab==='criteria'?'capabilities':tab||'result');
  if(tab==='capabilities'&&idx!==undefined){target=document.getElementById('cap'+idx);if(target)target.classList.add('chosenAxis')}
 }else if(active==='methods'){methods();if(['matrix','downloads','rules','mapping'].includes(id))target=document.getElementById(id)}
 else list();
 if(target)target.scrollIntoView({block:'start'});else window.scrollTo(0,!s&&active==='applications'?lastList:0);
 if(!s)lastList=0;
}
// Keep the explanation attached to its own table cell, including after filtering.
function hideReason(){
 const tip=root.querySelector('.evalTip:not([hidden])');
 if(tip)tip.hidden=true;
}
function positionReason(tip){
 const r=tip.parentElement.getBoundingClientRect(),width=tip.offsetWidth;
 const left=Math.max(12,Math.min(r.left+(r.width-width)/2,document.documentElement.clientWidth-width-12));
 tip.style.left=(left-r.left)+'px';
 tip.style.setProperty('--pin',(r.left+r.width/2-left)+'px');
 tip.classList.toggle('below',r.top<tip.offsetHeight+15&&innerHeight-r.bottom>r.top);
}
function showReason(wrap){
 const tip=wrap.querySelector('.evalTip');
 if(!tip.hidden)return;
 hideReason();
 tip.hidden=false;
 positionReason(tip);
}
root.addEventListener('pointerover',e=>{
 const wrap=e.target.closest('.evalHelp');
 if(wrap&&e.pointerType==='mouse')showReason(wrap);
});
root.addEventListener('pointerout',e=>{
 const wrap=e.target.closest('.evalHelp');
 if(wrap&&e.pointerType==='mouse'&&!wrap.contains(e.relatedTarget))wrap.querySelector('.evalTip').hidden=true;
});
root.addEventListener('focusin',e=>{
 if(e.target.matches('.noCategory:focus-visible'))showReason(e.target.parentElement);
});
root.addEventListener('focusout',e=>{
 if(e.target.matches('.noCategory'))e.target.nextElementSibling.hidden=true;
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideReason()});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.evalHelp'))hideReason()});
window.addEventListener('resize',()=>{
 const tip=root.querySelector('.evalTip:not([hidden])');
 if(tip)positionReason(tip);
});
document.addEventListener('click',async e=>{
 const tr=e.target.closest('tr[data-url]'),a=e.target.closest('a'),b=e.target.closest('button');
 if(e.target.closest('.evalHelp')){
  if(b){
   if(!b.nextElementSibling.hidden&&e.pointerType!=='mouse')hideReason();
   else showReason(b.parentElement);
  }
  return;
 }
 if(b&&(b.dataset.view||b.dataset.axis!==undefined)){
  const s=study(location.hash.split('/')[1]);
  if(b.dataset.view)capView=b.dataset.view;
  else chosenAxis=Number(b.dataset.axis);
  const selector=b.dataset.view?'[data-view="'+capView+'"]':'[data-axis="'+chosenAxis+'"]';
  document.getElementById('measured').outerHTML=capability(s);
  document.querySelector(selector).focus({preventScroll:true});
  return;
 }
 if(tr&&(!a||a.classList.contains('studyName')))lastList=window.scrollY;
 if(tr&&!a&&!window.getSelection().toString()){location.hash=tr.dataset.url;return}
 if(b&&(b.hasAttribute('data-copy')||b.dataset.cite)){
  const s=study(b.dataset.cite),text=s?`${s.authors} (${s.year}). ${s.title}. ${s.venue}. ${s.url}`:location.protocol==='file:'?study(location.hash.split('/')[1]).url:location.href;
  const label=b.textContent;
  try{await navigator.clipboard.writeText(text);b.textContent='Copied ✓'}catch{window.prompt('Copy this value',text)}
  setTimeout(()=>{b.textContent=label},1600);
 }
});
window.onhashchange=route;route();
