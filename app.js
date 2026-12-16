'use strict';
const {definitions:D,studies:S,comparisons:C,outcomes:O}=DB,root=document.getElementById('root');
const E=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const study=id=>S.find(s=>s.id===id),comp=id=>C.find(c=>c.id===id);
const rows=c=>O.filter(o=>o.comparison_id===c.id),comparisons=s=>C.filter(c=>c.study_id===s.id);
const pilot=S.filter(s=>s.primary),matchedCount=new Set(C.filter(c=>c.type==='Controlled graph substitution').map(c=>c.study_id)).size;
const finding=`Matched graph substitution · ${matchedCount}/${pilot.length} studies`;
const src=(url,label)=>`<a class="ref" target="_blank" rel="noopener" href="${E(url)}">${E(label)} ↗</a>`;
const anchor=(s,c)=>'#study/'+s.id+(c?'/'+c.id.split('--')[1]:'');
const ref=o=>src(o.url,o.source);
const first=c=>rows(c)[0];
const grade=c=>c?.grade||(c?'context':'pending');
const gradeRank={E4:4,E3:3,E2:2,E1:1};
// Sort display rows only. Stable ties preserve the catalogue order, including ungraded studies.
function byEvidence(studies,selected){
 const rank=s=>gradeRank[selected(s)?.grade]??0;
 return studies.sort((a,b)=>rank(b)-rank(a));
}
const tier=D.grade_labels;
function gradePill(g){
 return '<span class="badge '+g+' notranslate" translate="no" title="'+E(D.grades[g])+'">'+g+' · '+tier[g]+'</span>';
}
const arrow={Improved:'↑',Declined:'↓',Mixed:'↕',Unchanged:'=', 'Cannot determine':'–'};
function badge(c){
 const g=grade(c);
 if(!c?.grade)return `<span class="neutral">${D.grades[g]}</span>`;
 return gradePill(g)+'<span class="direction '+c.effect.split(' ')[0]+'">'+arrow[c.effect]+' '+E(c.effect)+'</span>';
}
// Localize explanatory labels only. The reported values and units stay in English.
const chineseLabels=()=>/^zh\b/i.test(document.documentElement?.lang||'')||/^zh\b/i.test(globalThis.navigator?.language||'');
function reading(value){
 return '<span class="notranslate reading" translate="no">'+E(value)+'</span>';
}
if(typeof MutationObserver!=='undefined'){
 new MutationObserver(()=>{
  const lang=chineseLabels()?'zh':'en';
  root.querySelectorAll('.reading[data-zh]').forEach(el=>{el.textContent=el.dataset[lang]});
 }).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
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
function pair(o){return o.baseline==null?num(o,o.result):num(o,o.baseline)+' → '+num(o,o.result)}
function countHigher(c){
 const focus=rows(c).filter(r=>c.focus.includes(r.id));
 return focus.filter(o=>o.result>o.baseline).length+'/'+focus.length+' models ↑';
}
function key(c){
 let o=first(c);
 if(c.grade&&!c.primary&&c.effect==='Mixed')return [pair(o),o.metric+' ↕'];
 if(!c.grade)return ['—','No GeoKG intervention'];
 if(c.aggregation)return [countHigher(c),'Overall score'];
 if(c.id==='disasterlex--edge-types')return [rows(c).map(r=>num(r,r.delta,true)).join(' / '),'Overall score · two models'];
 if(o.observation)return ['3 map examples','SPARQL · Wikidata'];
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
 return `<section id="downloads"><h2>Data downloads</h2><div class="miniKey"><span>Study → Comparison → Outcome</span><span>CSV blanks = JSON null</span></div><div class="downloads">`+Object.entries(dataFiles).map(([name,title])=>`<a download="${name}" href="${typeof embedded==='undefined'?name:embedded[name]}">${title} · ${name.split('.')[1].toUpperCase()} ↓</a>`).join('')+'</div></section>';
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
  byEvidence(data,s=>chosen.get(s.id));
  const active=Object.values(st).some(Boolean);
  const headings=['Study and task','Comparison','Key outcome','Evidence'];
  const count=active?data.length+' '+(data.length===1?'study':'studies'):S.length+' studies · '+pilot.length+' reviewed';
  box.innerHTML=`<div class="resetline" aria-live="polite">${count}${active?'<button id="clear">Clear filters ×</button>':''}</div>`+
   `<table class="mainTable"><thead><tr>${headings.map(h=>'<th scope="col">'+h+'</th>').join('')}</tr></thead><tbody>`+
   data.map(s=>{
    const c=chosen.get(s.id),url=anchor(s,c&&!c.primary?c:null),title=`<a href="${url}" class="studyName">${s.primary?reading(s.name):E(s.name)}</a>`;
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
 const labels=headers.map(h=>E(h.replace(/<[^>]+>/g,'')));
 return `<div class="scroll"><table class="smallTable"><thead><tr>${headers.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${body.map(r=>'<tr>'+r.map((x,i)=>i?'<td data-label="'+labels[i]+'">'+x+'</td>':'<th scope="row">'+x+'</th>').join('')+'</tr>').join('')}</tbody></table></div>`;
}
function outcomeTable(c){
 const o=first(c), ranked=c.top_results;
 if(!ranked.length){
  return '<p>Worked examples only. No comparable scores.</p><div class="miniKey">'+rows(c).map(r=>ref(r)).join('')+'</div>';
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
 const more=[c.changed,c.matching,c.prompt_match,c.budget_match,c.extra_note,s.benchmark?.basis,...(c.primary?[s.setup,s.stats,s.scope]:[])].filter(v=>v&&v!=='N/A');
 return '<dl>'+info.filter(([k,v])=>v!=null&&v!=='N/A').map(([k,v])=>`<dt>${k}</dt><dd>${k==='Model'?reading(v):E(v)}</dd>`).join('')+'</dl><details><summary>Full study notes</summary>'+more.map(v=>'<p>'+brief(v)+'</p>').join('')+'</details>';
}
function bilingual(en,zh){
 return `<span class="reading notranslate" translate="no" data-en="${E(en)}" data-zh="${E(zh)}">${E(chineseLabels()?zh:en)}</span>`;
}
function brief(t){
 const rx=/([+−]?\d+(?:[,.]\d+)*(?:%| (?:pp|percentage points|overall points|points|min|s\/text|s|h|tokens)\b)?|GPT-4o|GeoKG|R1 API|o3\b|Gemini|Graph ReAct|SPARQL|Wikidata|SpatialKG|USGS|CGS|CI\b|RMSE|STA\b|NR\b|N\/A|↑↓|↑|↓|↕|≈)/g;
 return t.split(rx).map((v,i)=>i%2?reading(v):E(v)).join('');
}
const sourceTypes={M:'直接测量',P:'间接指标',C:'案例',B:'基准',N:'未测试',R:'未报告',A:'不适用',F:'方法说明'};
const directionNames={U:'↑ 改善',D:'↓ 下降',X:'↕ 混合',P:'≈ 间接',C:'案例',B:'基准',S:'描述性',N:'未测试'};
const statusNames={Q:'已量化',C:'案例',P:'部分证据',NR:'未报告',NE:'未测试',NA:'不适用',Y:'受控',N:'多因素变化',B:'基准',S:'描述性'};
const sourceType=k=>bilingual(D.compact_source[k],sourceTypes[k]);
const effect=k=>bilingual(D.compact_effect[k],directionNames[k]);
const gradeKey=()=>`<div class="miniKey">${reading('pp = percentage points')}${bilingual('NR = not reported','NR = 未报告')}${bilingual('N/A = not applicable','N/A = 不适用')}</div>`;
function criteriaPanel(s){
 const codes=s.codes;
 const lines=D.criterion_titles.map((name,i)=>{
  const k=codes[i];
  return [E(name),`<span class="criterionStatus state-${k}">${bilingual(D.compact_status[k],statusNames[k])}</span>`,brief(s.brief_criteria[i]),src(s.url,s.criterion_refs[i])];
 });
 return `<div class="compactCriteria">${table(['Criterion','Status','Evidence','Source'],lines)}${gradeKey()}<div class="miniKey"><span>T = Table</span><span>F = Figure</span><a href="#methods/downloads">Full notes ↓</a></div></div>`;
}
function scoreBadge(s,i){
 const v=s.capability_scores[i],kind=s.score_parts[i].primary;
 return `<span class="capscore s${kind}">${v==null?'—':reading(v+' points')}</span>`;
}
function scoreSummary(s,compact=false){
 if(!s.rated_count)return '<span class="unrated">Unscored</span>';
 const complete=s.capability_total!=null,total=complete?s.capability_total:s.capability_subtotal;
 const max=complete?D.overall_max:s.rated_count*D.capability_max;
 return `<div class="scoreSummary${compact?' compact':''}"><strong>${bilingual(complete?'Total':'Subtotal',complete?'总分':'小计')}</strong><b>${reading(total+' points')}</b><small>${bilingual('Maximum '+max,'满分 '+max)}</small>${complete?'':'<small>'+bilingual(s.rated_count+'/5 scored','已评 '+s.rated_count+' 项')+'</small>'}</div>`;
}
function scoreGuide(){
 return `<details class="scoreGuide"><summary>${bilingual('Scoring rules · trial','试评分规则')}</summary>
 <div class="miniKey">${bilingual('Evidence type + weighted coverage','证据类型 + 加权覆盖')}${bilingual('Maximum 20 per capability','单项满分 20')}${bilingual('5 scores required for total','五项齐全才计算总分')}</div>
 ${table(['Type','Code','Base','Check weight'],['M','P','C'].map(k=>[sourceType(k),reading(k),D.capability_scale[k],D.score_rule.weights[k]]))}
 <dl><dt>${bilingual('Weighted checks','细项权重和')}</dt><dd>${reading('W = 3M + 2P + C')}</dd>
 <dt>${bilingual('M, P, C','M、P、C')}</dt><dd>${bilingual('Check counts by type','各类型细项数')}</dd>
 <dt>${bilingual('Applicable checks','适用细项数')}</dt><dd>${bilingual('N = all excluding N/A','N = 全部细项扣除不适用项')}</dd>
 <dt>${bilingual('Coverage bonus','覆盖加分')}</dt><dd>${reading('5 × W ÷ (3 × N)')}</dd>
 <dt>${bilingual('Rounding','精度')}</dt><dd>${bilingual('One decimal per capability','每项保留一位小数')}</dd>
 <dt>${bilingual('Unscored','不计分')}</dt><dd>${bilingual('Benchmark · method · missing evidence','基准 · 方法说明 · 缺证')}</dd>
 <dt>${bilingual('Evidence score','证据评分')}</dt><dd>${bilingual('Independent of effect direction','与效果方向分开')}</dd></dl></details>`;
}
function scoreDetails(s,i){
 const p=s.score_parts[i];
 if(p.score==null)return '<div class="miniKey">'+sourceType(p.primary)+bilingual('No score','不计分')+'</div>';
 return `<div class="breakdown"><div><small>Base</small><b>${p.base}</b></div><div><small>Coverage</small><b>${p.covered} / ${p.eligible}</b></div><div><small>Weight</small><b>${p.weighted} / ${3*p.eligible}</b></div><div><small>Bonus</small><b>+${p.bonus}</b></div></div>`;
}

function radar(s){
 const v=s.capability_scores,coords=(i,r)=>[230+r*Math.sin(i*Math.PI*2/5),184-r*Math.cos(i*Math.PI*2/5)].map(n=>+n.toFixed(2));
 const rim=r=>v.map((_,i)=>coords(i,r).join(',')).join(' ');
 const points=v.map((n,i)=>n==null?null:coords(i,114*n/D.capability_max));
 const en=[['Geographic','grounding'],['Hallucination','reduction'],['Geographic','reasoning'],['Explainability','& control'],['Adaptation','& efficiency']];
 const cn=[['地理事实','与定位'],['幻觉','减少'],['地理','推理'],['可解释性','与控制'],['领域适应','与效率']];
 const tags=[[230,20],[396,91],[328,310],[132,310],[64,91]];
 const layer=[20,15,10,5].map(n=>`<polygon points="${rim(114*n/D.capability_max)}" fill="${n%10?'#f5f9f6':'#eaf2ed'}" stroke="#b9d0c7" stroke-width="1.25"/>`).join('');
 const axes=v.map((n,i)=>`<path d="M230 184 L${coords(i,114).join(' ')}" stroke="#9cbcb3" stroke-dasharray="4 3"/>`).join('');
 const lines=points.every(Boolean)?`<polygon class="scorearea" points="${points.map(p=>p.join(',')).join(' ')}" fill="#268572" fill-opacity=".17" stroke="#117361" stroke-width="3"/>`:points.map((p,i)=>{
  const q=points[(i+1)%5];
  return p&&q?`<path d="M${p.join(' ')} L${q.join(' ')}" stroke="#117361" stroke-width="3"/>`:'';
 }).join('');
 const dots=v.map((n,i)=>{
  const [x,y]=points[i]||coords(i,114),[tx,ty]=tags[i];
  const labels=en[i].map((t,j)=>`<text x="${tx}" y="${ty+j*17}" font-size="15" font-weight="600" class="reading" data-en="${E(t)}" data-zh="${cn[i][j]}">${E(chineseLabels()?cn[i][j]:t)}</text>`).join('');
  return `<g>${labels}<rect x="${x-(n>=10?20:17)}" y="${y-12}" width="${n>=10?40:34}" height="24" rx="11" fill="${n==null?'white':'#105e52'}" stroke="${n==null?'#a3b2ac':'white'}" stroke-width="2"/><text x="${x}" y="${y+5}" fill="${n==null?'#536969':'white'}" font-weight="700" font-size="14">${n??'—'}</text></g>`;
 }).join('');
 const accessible=D.claims.map((k,i)=>k+' '+(v[i]??'unscored')).join(', ');
 return `<div class="radarFigure"><svg class="notranslate" translate="no" viewBox="0 0 460 344" role="img" aria-label="${E(accessible)}" text-anchor="middle" fill="#203e37">${layer}${axes}${lines}${dots}</svg><div class="scorekey">${['0–20 points per axis','— Unscored'].map(x=>reading(x)).join('')}</div></div>`;
}
function capability(s){
 let k=0;
 const blocks=D.claims.map((name,i)=>{
  const q=D.questions[i].map(()=>{
   const j=k++,kind=s.evidence[j][0];
   return [E(D.check_titles[j]),sourceType(kind),brief(s.brief_checks[j]),D.score_rule.weights[kind]??'—'];
  });
  return `<details id="cap${i}"><summary><span class="caplabel">${E(name)}<small>${sourceType(s.caps[i][0])} · ${effect(s.effects[i])}</small></span>${scoreBadge(s,i)}</summary>
   ${scoreDetails(s,i)}${table(['Check','Type','Evidence','Weight'],q)}
   <div class="miniKey">${src(s.url,'Paper')}<a href="#methods/downloads">Full notes ↓</a></div></details>`;
 }).join('');
 return `<div class="capheading"><h2>Capability scores</h2>${scoreSummary(s)}</div>
 <div class="capgrid">${radar(s)}<div class="caplist">${blocks}</div></div>${scoreGuide()}${gradeKey()}`;
}
function taskText(c){return c.task_sentence}
function headline(c){
 const o=first(c);
 if(o.observation)return reading('Wikidata · '+rows(c).length+' map queries');
 if(c.aggregation)return reading(countHigher(c))+' · Overall vs. '+reading(c.baseline);
 if(c.id==='disasterlex--edge-types')return 'Untyped edges · '+reading('2/2 models ↓');
 return reading(o.metric)+' · '+reading(num(o,o.delta,true))+' <small>'+reading(c.baseline+' → '+c.tested)+'</small>';
}

function detail(s,c,tab){
 const url=anchor(s,c||null),tabs=[['result','Overview'],['capabilities','Five capabilities'],['criteria','12 criteria'],['paper','Paper & method']];
 const top=`<div class="crumb"><a href="#applications">← Applications</a><button data-copy>Copy link</button></div>`;
 if(!c){
  root.innerHTML=top+`<h1>${E(s.title)}</h1>${badge(null)}<p>${E(s.authors)} · ${s.year} · ${E(s.venue)}</p><p>${E(s.tasks.join(' / '))} · ${E(s.domain)}</p>${src(s.url,'Original publication')}`;return;
 }
 let h=top+`<div class="studyHeader"><h1>${reading(s.name)}</h1><div>${badge(c)}</div></div><p class="subtitle">${s.year} · ${E(s.application)} · ${E(s.domain)}</p>
`;
 if(!c.primary)h+='<p class="note">Other comparison · <a href="'+anchor(s)+'">View primary comparison →</a></p>';
 h+=`<div class="tabset">${tabs.map(([id,t])=>`<a href="${url}/${id}" ${id===tab?'aria-current="page"':''}>${t}</a>`).join('')}</div>`;
 if(tab==='capabilities')h+=capability(s);
 else if(tab==='criteria')h+=criteriaPanel(s);
 else if(tab==='paper')h+=`<h2>${E(s.title)}</h2><p>${E(s.authors)} · ${E(s.venue)} · ${s.year}</p>${src(s.url,'Original publication')} <button data-cite="${s.id}">Copy citation</button>`+[['Method','method'],['Example','case'],['Efficiency','cost'],['Graph construction','build'],['Limitations','limits']].map(([title,k])=>'<details><summary>'+title+'</summary><p>'+brief(s[k])+'</p></details>').join('')+src(s.url,s.source);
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
 ['Geographic grounding','Top-1 Acc +0.12','CR −0.02','addressrag'],
 ['Hallucination reduction','HR −54.3 pp','35 queries','gnlm'],
 ['Multi-table reasoning','Gemini +1.157 points','Llama 3.3 −0.128 points','disasterlex'],
 ['Explainability & control','Good Decision Quality Rate +0.127','Location-dependent questions','georisk-rag'],
 ['Adaptation & efficiency','Retrieval +1.82 s','Tokens +27,894','carag--cost']];
 root.innerHTML=`<h1>Methods &amp; Findings</h1><p class="lead">${finding}</p>
 <div class="jump"><a href="#methods/matrix">Capability matrix ↓</a><a href="#methods/rules">Grading rules ↓</a><a href="#methods/downloads">Downloads ↓</a></div>
 <h2>Findings by capability</h2>`+table(['Capability','Study','Finding','Context','Source'],findings.map(([t,text,note,id])=>{
  const c=comp(id)||comp(study(id).primary),s=study(c.study_id);
  return [E(t),`<a href="${anchor(s,c)}">${reading(s.name)} →</a>`,brief(text),brief(note),ref(first(c))];
 }))+
 `<section id="matrix"><h2>Capability matrix</h2>${scoreGuide()}`+
 table(['Study',...D.claims],byEvidence([...pilot],s=>comp(s.primary)).map(s=>[`<a href="${anchor(s)}">${reading(s.name)}</a>`+scoreSummary(s,true),...s.brief_labels.map((v,i)=>`<a class="matrixLink" href="${anchor(s,comp(s.primary))}/capabilities/${i}">${scoreBadge(s,i)}<span class="effectMark">${effect(s.effects[i])}</span><small>${brief(v)}</small></a>`)]))+
 `${gradeKey()}</section>
 <section id="rules"><h2>Grading rules</h2>`+
 table(['Grade','Type','Design'],rules.map(([g])=>[gradePill(g),E(D.grades[g]),{E4:'E3 + uncertainty or replication',E3:'Controlled graph intervention',E2:'Quantitative comparison · multiple changes',E1:'Graph use + worked example'}[g]]))+
 '<div class="miniKey"><span>Benchmark · outside scale</span><span>Pending · unreviewed</span><span>Direction ≠ significance</span></div><details><summary>Full grading notes</summary>'+
 rules.map(([g,t])=>`<article><h3>${g} · ${D.grades[g]}</h3><div>${E(t)}</div></article>`).join('')+
 `<p>One primary comparison per study. Filtering shows the first matching comparison. Studies are ordered by the displayed evidence grade, highest first. Ties and ungraded studies keep their catalogue order. The capability matrix uses primary grades. Numeric differences use the two underlying values unless the authors give a more precise change. Results retain the paper’s metric and scale. Only differences between percentages use pp (percentage points). The summary compares the named baseline and tested system. Rankings show the two best values for one metric within the stated evaluation. Secondary comparisons rank the selected pair or model group. Ties share a rank. Examples without scores remain unranked. The capability scores are a trial review rubric, independent of the authors’ performance metrics.</p></details></section>`+downloads();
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
