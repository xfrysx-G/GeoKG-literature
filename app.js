'use strict';
const {definitions:D,studies:S,comparisons:C,outcomes:O}=DB,root=document.getElementById('root');
const E=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const study=id=>S.find(s=>s.id===id),comp=id=>C.find(c=>c.id===id);
const rows=c=>O.filter(o=>o.comparison_id===c.id),comparisons=s=>C.filter(c=>c.study_id===s.id);
const pilot=S.filter(s=>s.primary),matchedCount=new Set(C.filter(c=>c.type==='Controlled graph substitution').map(c=>c.study_id)).size;
const finding=matchedCount===1?`Only one of the ${pilot.length} pilot studies reports a matched graph substitution.`:`${matchedCount} of the ${pilot.length} pilot studies report a matched graph substitution.`;
const src=(url,label)=>`<a class="ref" target="_blank" rel="noopener" href="${E(url)}">${E(label)} ↗</a>`;
const anchor=(s,c)=>'#study/'+s.id+(c?'/'+c.id.split('--')[1]:'');
const ref=o=>src(o.url,o.source);
const first=c=>rows(c)[0];
const grade=c=>c?.grade||(c?'context':'pending');
const tier={E4:'Diamond',E3:'Platinum',E2:'Silver',E1:'Bronze'};
const arrow={Improved:'↑',Declined:'↓',Mixed:'↕',Unchanged:'=', 'Cannot determine':'–'};
function badge(c){
 const g=grade(c);
 if(!c?.grade)return `<span class="neutral">${D.grades[g]}</span>`;
 return `<span class="badge ${g}" title="${tier[g]} · ${D.grades[g]}">${g}</span><span class="direction ${c.effect.split(' ')[0]}">${arrow[c.effect]} ${c.effect}</span>`;
}
// Translate measurement units explicitly and keep decimal separators out of machine translation.
const translateUnits=text=>text.replace(/ percentage points/g,' 个百分点').replace(/ (?:overall )?points/g,' 分');
const chineseUnits=()=>/^zh\b/i.test(document.documentElement?.lang||'')||/^zh\b/i.test(globalThis.navigator?.language||'');
function reading(value){
 const zh=translateUnits(value);
 const attrs=zh===value?'':' data-en="'+E(value)+'" data-zh="'+E(zh)+'"';
 return '<span class="notranslate reading" translate="no"'+attrs+'>'+E(chineseUnits()?zh:value)+'</span>';
}
function measuredText(text){
 return E(text).replace(/[+−]?\d+(?:\.\d+)? (?:percentage |overall )?points\b/g,reading);
}
if(typeof MutationObserver!=='undefined'){
 new MutationObserver(()=>{
  const lang=chineseUnits()?'zh':'en';
  root.querySelectorAll('.reading[data-zh]').forEach(el=>{el.textContent=el.dataset[lang]});
 }).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}
function num(o,v,delta=false){
 if(v==null)return '—';
 const sign=delta?(v>0?'+':v<0?'−':''):'',a=Math.abs(v);
 if(o.unit==='s'&&o.metric_code==='training_time'){
  return sign+[Math.floor(a/3600)+' h',Math.floor(a%3600/60)+' min',a%60+' s'].filter(x=>!x.startsWith('0 ')).join(' ');
 }
 const value=a.toLocaleString('en-US',{minimumFractionDigits:o.precision,maximumFractionDigits:o.precision});
 if(o.denominator&&!delta)return value+'/'+o.denominator;
 const unit=o.unit==='%'?(delta?' percentage points':'%'):['score','RMSE','κ'].includes(o.unit)?'':' '+(delta&&a===1&&o.unit==='answers'?'answer':o.unit);
 return sign+value+unit;
}
const isScaled=o=>o.unit==='score'&&DB.metrics[o.metric_code]?.minimum===0&&DB.metrics[o.metric_code]?.maximum===1;
const asPercent=o=>o.unit==='%'||isScaled(o);
function displayNum(o,v,delta=false){
 if(v==null)return '—';
 if(!asPercent(o))return num(o,v,delta);
 const scaled=isScaled(o),decimal=scaled?Math.max(0,o.precision-2):o.precision;
 const mag=(Math.abs(v)*(scaled?100:1)).toFixed(decimal);
 return (delta?(v>0?'+':v<0?'−':''):'')+mag+(delta?'':'%');
}
function relativeChange(o){
 if(o.baseline==null||o.baseline===0||o.delta==null)return '—';
 return (o.delta>0?'+':o.delta<0?'−':'')+(Math.abs(o.delta/o.baseline)*100).toFixed(2)+'%';
}
function pair(o){return o.baseline==null?displayNum(o,o.result):displayNum(o,o.baseline)+' → '+displayNum(o,o.result)}
function countHigher(c){
 const focus=rows(c).filter(r=>c.focus.includes(r.id));
 return focus.filter(o=>o.result>o.baseline).length+' of '+focus.length+' models scored higher';
}
function key(c){
 let o=first(c);
 if(c.grade&&!c.primary&&c.effect==='Mixed')return [pair(o),o.metric+' · other outcomes differ'];
 if(!c.grade)return ['—','No GeoKG intervention'];
 if(c.aggregation)return [countHigher(c),'Overall score'];
 if(c.id==='disasterlex--edge-types')return [rows(c).map(r=>num(r,r.delta,true)).join(' / '),'Overall score · two models'];
 if(o.observation)return ['Queries mapped after refinement','Case examples · no rate'];
 if(c.type==='Case')return [pair(o),'Correct answers including retries'];
 return [pair(o),o.metric+(o.better==='lower'?' · lower is better':'')];
}
const pairName=c=>c.baseline?E(c.baseline)+' <span class="flow">→</span> '+E(c.tested):E(c.tested);
function result(c){
 const [v,m]=key(c);
 return `<strong class="mainval">${first(c).result!=null&&!c.aggregation?reading(v):E(v)}</strong><small>${E(m)}</small>`;
}
const dataFiles={'studies.csv':'Studies','comparisons.csv':'Comparisons','outcomes.csv':'Outcomes','metrics.csv':'Metric definitions','capabilities.csv':'Capability scores','subclaims.csv':'Capability checks','criteria.csv':'Criteria','evidence.json':'Complete JSON'};
function downloads(){
 return `<section id="downloads"><h2>Data downloads</h2><p>Join studies to comparisons by study_id and comparisons to outcomes by comparison_id. Empty numeric cells in CSV correspond to null in JSON. The original readings and the calculation basis accompany each result.</p><div class="downloads">`+Object.entries(dataFiles).map(([name,title])=>`<a download="${name}" href="${typeof embedded==='undefined'?name:embedded[name]}">${title} · ${name.split('.')[1].toUpperCase()} ↓</a>`).join('')+'</div></section>';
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
 root.innerHTML=`<h1>${textId}</h1><p class="lead">${finding}</p>
 <form id="filters" role="search"><div class="filters"><label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg><input type="search" name="q" aria-label="Search studies" value="${E(st.q)}" placeholder="Search studies, authors or metrics"></label>
 ${select('level','All grades & statuses',groups,st)}${select('task','All applications',D.tasks,st)}
 <button id="more" type="button" aria-controls="moreFilters" aria-expanded="${extra}"><svg width="17" height="17" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="1.5" aria-hidden="true"><path d="M1 6h5m4 0h9M1 14h10m4 0h4"/><circle cx="8" cy="6" r="2"/><circle cx="13" cy="14" r="2"/></svg>More filters</button></div>
 <div class="more" id="moreFilters" ${extra?'':'hidden'}>${select('field','All domains',unique(S.map(s=>s.field)),st)}${select('orientation','GeoKG type',['Fact','Scene','Process'],st)}${select('stage','Graph use',unique(S.map(s=>s.stage)),st)}${select('type','Comparison type',unique(C.map(c=>c.type)),st)}${select('geo','Geographic measure',unique(O.map(o=>o.geographic_measure)),st)}${select('scope','Validation scope',['Matched substitution','Component ablation','Multiple models','Case examples','Benchmark only'],st)}</div></form>
 <div id="matches"></div>`;
 const form=document.querySelector('#filters'),box=document.querySelector('#matches');
 form.onsubmit=e=>e.preventDefault();
 form.querySelector('#more').onclick=e=>{extra=!extra;e.currentTarget.setAttribute('aria-expanded',String(extra));document.querySelector('#moreFilters').hidden=!extra};
 form.oninput=e=>{st[e.target.name]=e.target.value;draw()};
 function draw(){
  const chosen=new Map();
  const data=S.filter(s=>{
   const cs=comparisons(s);
   if(st.task&&!s.tasks.includes(st.task)||st.field&&s.field!==st.field||st.orientation&&s.orientation!==st.orientation||st.stage&&s.stage!==st.stage)return false;
   const q=st.q.trim().toLowerCase(),general=[s.title,s.name,s.authors,s.year,s.domain,s.field].join(' ').toLowerCase().includes(q);
   if(!cs.length)return (!st.level||st.level==='pending')&&!st.type&&!st.geo&&!st.scope&&general;
   const c=cs.find(d=>{
    if(st.level&&grade(d)!==st.level||st.type&&d.type!==st.type||st.geo&&!rows(d).some(o=>o.geographic_measure===st.geo))return false;
    if(st.scope&&!({'Matched substitution':d.type==='Controlled graph substitution','Component ablation':d.type==='Graph ablation','Multiple models':d.models>1||['traffic-assistant','stark','disasterlex'].includes(s.id),'Case examples':d.type==='Case','Benchmark only':s.status==='context'})[st.scope])return false;
    return general||[d.baseline,d.tested,d.scope,...rows(d).map(o=>o.metric)].join(' ').toLowerCase().includes(q);
   });
   if(!c)return false;
   chosen.set(s.id,c);return true;
  });
  const active=Object.values(st).some(Boolean);
  const headings=['Study and task','Comparison','Key outcome','Evidence'];
  const count=active?data.length+' '+(data.length===1?'study':'studies'):S.length+' studies · '+pilot.length+' reviewed';
  box.innerHTML=`<div class="resetline" aria-live="polite">${count}${active?'<button id="clear">Clear filters ×</button>':''}</div>`+
   `<table class="mainTable"><thead><tr>${headings.map(h=>'<th scope="col">'+h+'</th>').join('')}</tr></thead><tbody>`+
   data.map(s=>{
    const c=chosen.get(s.id),url=anchor(s,c&&!c.primary?c:null),title=`<a href="${url}" class="studyName">${E(s.name)}</a>`;
    if(!c)return `<tr class="awaiting" data-url="${url}"><th scope="row" colspan="3">${title}<small>${E(s.year+' · '+s.authors)}</small><small>${E(s.tasks.join(' / '))} · ${E(s.field)} · ${E(s.domain)}</small></th><td data-title="Status">${badge(null)}</td></tr>`;
    const cells=[title+` <span class="year">${s.year}</span><small>${E(s.domain)} · ${E(s.application==='Geographic question answering'?'Geographic QA':s.application)}</small>`,
     pairName(c)+`<small>${E(c.grade?c.type:(s.id==='stark'?'Model comparison':'Agent modules'))}</small>`,
     result(c)+(c.grade?ref(first(c)):''),
     badge(c)+(c.grade?`<small>${E(c.primary?scopeLabel[s.id]:c.scope)}</small>`:'')];
    return `<tr data-url="${url}">${cells.map((v,i)=>i?`<td data-title="${headings[i]}"><div>${v}</div></td>`:`<th scope="row">${v}</th>`).join('')}</tr>`;
   }).join('')+'</tbody></table>'+(data.length?'':'<p class="empty">No studies match these filters.</p>');
   if(active)box.querySelector('#clear').onclick=()=>{for(let k in st)st[k]='';list()};
 }
 draw();
}
const sourceNote='NR means the target value was not reported. Not tested means the applicable question was not evaluated. N/A means it falls outside the design. None of these values counts as zero.';
function table(headers,body){
 return `<div class="scroll"><table class="smallTable"><thead><tr>${headers.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${body.map(r=>'<tr>'+r.map((x,i)=>i?'<td>'+x+'</td>':'<th scope="row">'+x+'</th>').join('')+'</tr>').join('')}</tbody></table></div>`;
}
function outcomeTable(c){
 const list=rows(c),main=list.filter(o=>!o.secondary),other=list.filter(o=>o.secondary);
 if(main[0].observation)return table(['Task','Query','Observed example','Source'],main.map(o=>[E(o.metric),E(o.subgroup),E(o.observation),ref(o)]));
 const percent=main.every(asPercent);
 const baseline=E(c.baseline),tested=E(c.tested==='Expert graph'?'DisasterLex (expert graph)':c.tested);
 let h=table(['Measure',baseline,tested,percent?'Difference (percentage points)':'Difference','Source'],main.map(o=>[
  E(o.metric)+(o.subgroup?'<small class="notranslate" translate="no">'+E(o.subgroup)+'</small>':'')+'<small>'+E(o.evidence_type)+(o.better==='lower'?' · lower is better':o.better?' · higher is better':'')+'</small>',
  reading(displayNum(o,o.baseline)),reading(displayNum(o,o.result)),reading(displayNum(o,o.delta,true))+(o.delta_origin.startsWith('Author')?' †':''),ref(o)]));
 h+='<p class="note">'+(c.type==='Case'?'Counts are derived from Table IV check marks, including corrections on retry. Differences compare models with graph access.':percent?'Differences are absolute changes in percentage points. '+(main.some(isScaled)?'Scores on a 0–1 scale are displayed as percentages. The original scores appear below.':''):main.some(o=>o.delta_origin.startsWith('Author'))?'† The authors calculated changes from unrounded means. Displayed means are rounded.':'Difference = right column minus left column.')+'</p>';
 if(percent){
  h+='<details class="relative"><summary>Relative change (%) and original scale</summary><p class="note">Relative change divides the difference by the baseline and multiplies by 100. A dash marks a zero baseline because division by zero has no defined result.</p>'+table(['Measure',baseline,tested,'Relative change (%)'],main.map(o=>[E(o.metric),reading(num(o,o.baseline)),reading(num(o,o.result)),reading(relativeChange(o))]))+'</details>';
 }
 const withCI=main.filter(o=>o.interval);
 if(withCI.length)h+=`<details><summary>${withCI[0].interval.type}</summary>${table(['Measure or model',baseline,tested,'Source'],withCI.map(o=>[o.subgroup?reading(o.subgroup):E(o.metric),...[o.interval.baseline,o.interval.result].map(x=>reading(Array.isArray(x)?x.join('–')+'%':'± '+num(o,x))),ref(o)]))}<p>These values describe the individual conditions. No interval for a paired difference is inferred here.</p></details>`;
 if(other.length)h+='<h3>Additional observations</h3><p>'+E(c.extra_note)+'</p>'+table(['Measure','Scope','Value','Source'],other.map(o=>[E(o.metric),E(o.subgroup),reading(num(o,o.result)),ref(o)]));
 return h;
}
function metadata(c,s){
 const info=[['Comparison',c.type],['Graph use',c.stage],['What changed',c.changed],['Base model',c.model],['Evaluation',c.test_set],['Sample size',c.sample_size],['Geographic coverage',c.geography],['Seeds per condition',c.seeds],['Matched conditions',c.matching],['Prompt matching',c.prompt_match],['Inference budget',c.budget_match],['Rule version',c.rule_version]];
 if(s.benchmark)info.push(['Benchmark', (s.benchmark.size?s.benchmark.size.toLocaleString('en-US')+' '+s.benchmark.unit+'. ':'')+s.benchmark.basis+' ('+s.benchmark.source+')']);
 if(c.primary)info.push(['Study setup',s.setup],['Statistical evidence',s.stats],['Scope',s.scope]);
 return '<dl>'+info.filter(([k,v])=>v!=null&&v!=='N/A').map(([k,v])=>`<dt>${k}</dt><dd>${E(v)}</dd>`).join('')+'</dl>';
}
function scoreBadge(s,i){
 const v=s.capability_scores[i];
 return `<span class="capscore s${v??'NA'}">${v==null?'—':reading(v+' points')}</span>`;
}
function scoreSummary(s,compact=false){
 const complete=s.capability_total!=null;
 if(!s.rated_count)return '<span class="unrated">Unscored</span>';
 const label=complete?'Total':'Subtotal',value=complete?s.capability_total:s.capability_subtotal;
 const max=complete?D.overall_max:s.rated_count*D.capability_max;
 const scope=complete?'All five capabilities scored':s.rated_count+' of 5 scored · No overall score';
 return `<div class="scoreSummary${compact?' compact':''}"><strong>${label} · ${reading(value+' points')}</strong><small>${compact?'':'Maximum '+max+' · '}${scope}</small></div>`;
}
const rubric='Each capability carries up to 20 points. Direct measures earn 20, proxies 13 and examples 7. These are the original 3:2:1 weights scaled to 20 and rounded per capability. Only studies with five scores receive a total out of 100. Scores reflect evidence type, independent of whether performance improves or declines.';
function radar(s){
 const v=s.capability_scores,coords=(i,r)=>[230+r*Math.sin(i*Math.PI*2/5),184-r*Math.cos(i*Math.PI*2/5)].map(n=>+n.toFixed(2));
 const rim=r=>v.map((_,i)=>coords(i,r).join(',')).join(' ');
 const points=v.map((n,i)=>n==null?null:coords(i,114*n/D.capability_max));
 const en=[['Geographic','grounding'],['Hallucination','reduction'],['Geographic','reasoning'],['Explainability','& control'],['Adaptation','& efficiency']];
 const cn=[['地理事实','与定位'],['幻觉','减少'],['地理','推理'],['可解释性','与控制'],['领域适应','与效率']];
 const tags=[[230,20],[396,91],[328,310],[132,310],[64,91]];
 const layer=[20,13,7].map(n=>`<polygon points="${rim(114*n/D.capability_max)}" fill="${n===13?'#f5f9f6':'#eaf2ed'}" stroke="#b9d0c7" stroke-width="1.25"/>`).join('');
 const axes=v.map((n,i)=>`<path d="M230 184 L${coords(i,114).join(' ')}" stroke="#9cbcb3" stroke-dasharray="4 3"/>`).join('');
 const lines=points.every(Boolean)?`<polygon class="scorearea" points="${points.map(p=>p.join(',')).join(' ')}" fill="#268572" fill-opacity=".17" stroke="#117361" stroke-width="3"/>`:points.map((p,i)=>{
  const q=points[(i+1)%5];
  return p&&q?`<path d="M${p.join(' ')} L${q.join(' ')}" stroke="#117361" stroke-width="3"/>`:'';
 }).join('');
 const dots=v.map((n,i)=>{
  const [x,y]=points[i]||coords(i,114),[tx,ty]=tags[i];
  const labels=en[i].map((t,j)=>`<text x="${tx}" y="${ty+j*17}" font-size="15" font-weight="600" class="reading" data-en="${E(t)}" data-zh="${cn[i][j]}">${E(chineseUnits()?cn[i][j]:t)}</text>`).join('');
  return `<g>${labels}<circle cx="${x}" cy="${y}" r="15" fill="${n==null?'white':'#105e52'}" stroke="${n==null?'#a3b2ac':'white'}" stroke-width="2"/><text x="${x}" y="${y+5}" fill="${n==null?'#536969':'white'}" font-weight="700" font-size="15">${n??'—'}</text></g>`;
 }).join('');
 const accessible=D.claims.map((k,i)=>k+' '+(v[i]??'unscored')).join(', ');
 return `<div class="radarFigure"><svg class="notranslate" translate="no" viewBox="0 0 460 344" role="img" aria-label="${E(accessible)}" text-anchor="middle" fill="#203e37">${layer}${axes}${lines}${dots}</svg><div class="scorekey">${['20 Direct','13 Proxy','7 Case','— Unscored'].map(x=>'<span>'+x+'</span>').join('')}</div></div>`;
}
function capability(s){
 let k=0;
 return '<div class="capheading"><h2>Capability scores</h2>'+scoreSummary(s)+'</div><p>'+E(s.summary)+'</p><div class="capgrid">'+radar(s)+'<div class="caplist">'+D.claims.map((name,i)=>{
  const q=D.questions[i].map(x=>{let v=s.evidence[k++];return [E(x),E(D.sources[v[0]]),E(v.slice(2))]});
  return `<details id="cap${i}"><summary><span class="caplabel">${E(name)}<small>${E(D.sources[s.caps[i][0]])} · ${E(D.directions[s.effects[i]])}</small></span>${scoreBadge(s,i)}</summary><p>${E(s.caps[i].slice(2))}</p>${table(['Check','Evidence','Interpretation'],q)}${src(s.url,s.source)}</details>`;
 }).join('')+'</div></div><p class="ruleNote">'+rubric+' Benchmark-only results, method descriptions and missing evidence are left unscored.</p><p class="note">'+sourceNote+'</p>';
}

const taskDescriptions={
 'Address retrieval':'Find the requested address and verify its administrative hierarchy.',
 'Spatiotemporal reasoning':'Estimate and track positions from sensor observations and identify spatial relationships.',
 'Railway question answering':'Retrieve relevant evidence to answer railway operations and maintenance questions.',
 'Source faithfulness':'Check whether railway answers are supported by the retrieved documents.',
 'Multi-hop retrieval':'Retrieve the evidence needed to answer railway questions that combine multiple sources.',
 'Retrieval cost':'Measure the time and tokens needed to retrieve evidence for railway questions.',
 'Database transfer':'Evaluate answer faithfulness and evidence recall after adapting the system to database questions.',
 'Pruning accuracy':'Identify which retrieved passages to keep for answering railway questions.',
 'Hierarchy sensitivity':'Test how reducing the depth of the concept hierarchy affects evidence selection.',
 'Disaster analytics':'Answer disaster response questions by linking hazards to data tables and identifying missing information.',
 'Causal edge labels':'Test how replacing causal labels with a single relation affects disaster analysis.',
 'Factual alignment':'Answer questions about geographic entities, relations and attributes with the option to abstain.',
 'Alignment method':'Compare geographic factual accuracy under two training methods.',
 'Urban reasoning':'Solve route and non-route spatial reasoning tasks on CityEval.',
 'Training cost':'Measure the training time required by KTO and DynamicKTO.',
 'Map queries':'Turn geographic questions into SPARQL queries and map the results from Wikidata.',
 'Wildfire information':'Use the location of a wildfire question to decide whether to answer, warn or abstain.',
 'Context-specific correctness':'Check wildfire answers when geographic context matches, conflicts or is missing.',
 'Factual QA':'Check answers to factual questions about places, addresses and roads for hallucinations.',
 'Spatial QA':'Answer questions about locations and spatial relationships using road addresses.',
 'Geologic mapping':'Interpret geologic maps and answer questions about mapped features.',
 'Traffic risk queries':'Query traffic records to identify risky driving events, accident locations and time patterns.'
};
function taskText(c){
 if(c.id==='addressrag--sta')return 'Test how semantic text augmentation affects top-1 address retrieval.';
 if(c.id==='addressrag--prompt')return 'Test how prompt tuning affects top-1 address retrieval.';
 if(c.id==='addressrag--bm25'||c.id==='addressrag--community')return 'Identify the correct address as the first search result.';
 if(c.id==='peace--expert')return 'Measure how adding expert knowledge affects geologic map interpretation.';
 if(c.id==='peace--qa')return 'Test how the final question-answering module affects reasoning on CGS maps.';
 return taskDescriptions[c.scope]||c.scope;
}
function headline(c){
 const o=first(c);
 if(o.observation)return E(c.tested)+' · '+rows(c).length+' worked map queries';
 if(c.aggregation)return E(countHigher(c))+' with the expert graph.';
 if(!c.grade)return E(o.metric)+' · '+reading(pair(o));
 if(c.id==='disasterlex--edge-types')return 'Overall score · '+reading(key(c)[0]);
 const label=c.type==='Case'?'Correct answers':o.metric;
 return E(label)+' · '+reading(pair(o));
}
function detail(s,c,tab){
 const url=anchor(s,c||null),tabs=[['result','Results'],['capabilities','Five capabilities'],['criteria','12 criteria'],['paper','Paper & method']];
 const top=`<div class="crumb"><a href="#applications">← Applications</a><button data-copy>Copy link</button></div>`;
 if(!c){
  root.innerHTML=top+`<h1>${E(s.title)}</h1>${badge(null)}<p>${E(s.authors)} · ${s.year} · ${E(s.venue)}</p><p>${E(s.tasks.join(' / '))} · ${E(s.domain)}</p>${src(s.url,'Original publication')}`;return;
 }
 let h=top+`<div class="studyHeader"><h1>${E(s.name)}</h1><div>${badge(c)}</div></div><p class="subtitle">${s.year} · ${E(s.application)} · ${E(s.domain)}</p>
`;
 if(!c.primary)h+='<p class="note">Secondary comparison · <a href="'+anchor(s)+'">View primary comparison →</a></p>';
 h+=`<div class="tabset">${tabs.map(([id,t])=>`<a href="${url}/${id}" ${id===tab?'aria-current="page"':''}>${t}</a>`).join('')}</div>`;
 if(tab==='capabilities')h+=capability(s);
 else if(tab==='criteria')h+='<h2>Study-level evidence</h2><p>The twelve criteria describe coverage across this study. The grade above applies to the selected comparison.</p>'+table(['Criterion','Status','Evidence'],D.criteria.map((x,i)=>[E(x),E(D.status[s.codes[i]]),measuredText(s.checks[i])]))+src(s.url,s.source);
 else if(tab==='paper')h+=`<h2>${E(s.title)}</h2><p>${E(s.authors)} · ${E(s.venue)} · ${s.year}</p>${src(s.url,'Original publication')} <button data-cite="${s.id}">Copy citation</button>`+[['Method','method'],['Example','case'],['Efficiency','cost'],['Graph construction','build'],['Limitations','limits']].map(([title,k])=>'<h3>'+title+'</h3><p>'+E(s[k])+'</p>').join('')+src(s.url,s.source);
 else{
  h+=`<section><h2>Task</h2><p>${E(taskText(c))}</p>
   <p class="findingLine">${headline(c)}</p>
   <h2>Results</h2>${outcomeTable(c)}</section>`;
  const cs=comparisons(s).filter(d=>d!==c);
  if(cs.length)h+='<details class="others"><summary>Other comparisons ('+cs.length+')</summary>'+cs.map(d=>`<a class="compareLink" href="${anchor(s,d)}"><div>${pairName(d)}<small>${E(d.scope)}${d.primary?' · Primary comparison':''}</small></div><div>${d.grade?result(d):E(first(d).metric)+' · '+reading(pair(first(d)))}</div><div>${badge(d)}</div><span>→</span></a>`).join('')+'</details>';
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
 ['Geographic grounding','AddressRAG raises top-1 address accuracy from 51% to 63%. Administrative accuracy rises from 69% to 73%, while context recall falls from 37% to 35%.','addressrag'],
 ['Hallucination reduction','GNLM lowers the hallucination rate from 60.0% to 5.7% on 35 factual checks. The system also delegates reasoning to the graph engine.','gnlm'],
 ['Geographic reasoning','DisasterLex multi-table scores rise by 1.157 on Gemini and fall by 0.128 on Llama 3.3 70B. The effect depends on the model.','disasterlex'],
 ['Explainability and control','GeoRisk-RAG increases appropriate response decisions from 81.9% to 94.6%. Human preferences combine clarity, usefulness and risk transparency.','georisk-rag'],
 ['Adaptation and efficiency','CARAG retrieval takes 5.08 s compared with 3.26 s for LightRAG. The measured relevance and the cost comparisons use different baselines.','carag--cost']];
 root.innerHTML=`<h1>Methods &amp; Findings</h1><p class="lead">${finding}</p><p>${pilot.length} of ${S.length} studies have been reviewed. Each study contributes once to the headline. Applications shows one primary comparison per reviewed study. When filtering, the first matching comparison is shown for each study.</p>
 <div class="jump"><a href="#methods/matrix">Capability matrix ↓</a><a href="#methods/rules">Grading rules ↓</a><a href="#methods/downloads">Downloads ↓</a></div>
 <h2>Findings by capability</h2>`+findings.map(([t,text,id])=>{
  const c=comp(id)||comp(study(id).primary),s=study(c.study_id);
  return `<article><h3>${t}</h3><div>${text} <a href="${anchor(s,c)}">${E(s.name)} · ${E(first(c).source)} →</a></div></article>`;
 }).join('')+
 `<section id="matrix"><h2>Capability matrix</h2><p>${rubric} Open any cell to inspect the paper’s evidence. These descriptions span the study’s comparisons. An arrow on the main table applies only to its selected outcome.</p>`+
 table(['Study',...D.claims],pilot.map(s=>[`<a href="${anchor(s)}">${E(s.name)}</a>`+scoreSummary(s,true),...s.labels.map((v,i)=>`<a class="matrixLink" href="${anchor(s,comp(s.primary))}/capabilities/${i}">${scoreBadge(s,i)} ${E(D.directions[s.effects[i]])}<small>${E(v)}</small></a>`)]))+
 `<p class="note">pp = percentage points. Indirect evidence measures a proxy. Descriptive evidence gives observations without a matched test of the claimed benefit. ${sourceNote}</p></section>
 <section id="rules"><h2>Grading rules</h2><p>Rule version ${D.version}. Each comparison records the two conditions, what changed, and what was measured. The primary comparison addresses the central claim with the clearest relevant control. Applications retains the catalogue order.</p>`+
 rules.map(([g,t])=>`<article><h3><span class="badge ${g}">${g}</span> ${tier[g]}<small>${D.grades[g]}</small></h3><div>${t}</div></article>`).join('')+
 `<p>Benchmark / Context covers work without an explicit GeoKG intervention. Not yet assessed identifies unreviewed publications. Both are outside the grade scale. Fact, Scene and Process are editorial topic tags.</p>
 <h3>Direction and scope</h3><p>Improved, declined and unchanged follow the metric’s preferred direction. Mixed means results differ across the specified models or outcomes. A case without a matched graph comparison receives “Cannot determine”. Direction describes observed values and does not imply statistical significance.</p>
 <p>The data retain the original experimental score scales. The results table displays bounded 0–1 scores as percentages and provides the original values below it. A move from 51% to 63% is a gain of 12 percentage points. The site computes changes from the underlying values unless the authors supply a more precise difference. An interval for one condition is kept separate from an interval for a difference. Benchmark size describes the dataset.</p>
 <p>Direct geographic outcomes include address accuracy, administrative hierarchy and spatial relations. Retrieval relevance alone is a proxy for geographic grounding. Source links lead to the paper and give the location in the reviewed PDF.</p></section>`+downloads();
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
  detail(s,c,tab||'result');
  if(tab==='capabilities'&&idx!==undefined){target=document.getElementById('cap'+idx);if(target)target.open=true}
 }else if(active==='methods'){methods();if(['matrix','downloads','rules'].includes(id))target=document.getElementById(id)}
 else list();
 if(target)target.scrollIntoView({block:'start'});else window.scrollTo(0,!s&&active==='applications'?lastList:0);
 if(!s)lastList=0;
}
document.addEventListener('click',async e=>{
 const tr=e.target.closest('tr[data-url]'),a=e.target.closest('a'),b=e.target.closest('button');
 if(tr&&(!a||a.classList.contains('studyName')))lastList=window.scrollY;
 if(tr&&!a&&!window.getSelection().toString()){location.hash=tr.dataset.url;return}
 if(b&&(b.hasAttribute('data-copy')||b.dataset.cite)){
  const s=study(b.dataset.cite),text=s?`${s.authors} (${s.year}). ${s.title}. ${s.venue}. ${s.url}`:location.href;
  const label=b.textContent;
  try{await navigator.clipboard.writeText(text);b.textContent='Copied ✓'}catch{window.prompt('Copy this value',text)}
  setTimeout(()=>{b.textContent=label},1600);
 }
});
window.onhashchange=route;route();
