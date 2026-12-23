'use strict';
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => {
  const x = document.createElement(tag);
  if (text !== undefined) x.textContent = text;
  if (cls) x.className = cls;
  return x;
};
const fmt = n => n.toLocaleString('en-US');
const params = new URLSearchParams(location.search);
const hash = new URLSearchParams(location.hash.slice(1));
let zh = params.has('lang') ? params.get('lang') === 'zh' : /^zh/i.test(navigator.language);
const tr = (cn, en) => zh ? cn : en;
const topics = {
  all: ['全部文献','All papers'], pbh: ['原初黑洞','PBHs'], gw: ['引力波','Gravitational waves'],
  inflation: ['暴胀','Inflation'], dm: ['暗物质','Dark matter'], pta: ['脉冲星测时','Pulsar timing'], cmb: ['CMB','CMB']
};
const vocab = {
 "pbh": [
  "pbh",
  "pbhs",
  "primordial black hole",
  "primordial black holes",
  "原初黑洞",
  "太初黑洞"
 ],
 "sigw": [
  "sigw",
  "sigws",
  "scalar induced gravitational wave",
  "scalar induced gravitational waves",
  "scalar induced gw",
  "scalar induced gws",
  "induced gravitational wave",
  "induced gravitational waves",
  "induced gw",
  "induced gws",
  "诱导引力波",
  "标量诱导引力波",
  "secondary gravitational waves",
  "second order gravitational waves"
 ],
 "sgwb": [
  "sgwb",
  "sgwbs",
  "stochastic gravitational wave background",
  "gravitational wave background",
  "stochastic background",
  "随机引力波背景",
  "引力波背景"
 ],
 "gw": [
  "gw",
  "gws",
  "gravitational waves",
  "gravitational wave",
  "引力波",
  "gravitational radiation",
  "gravitational waveforms"
 ],
 "pta": [
  "pta",
  "ptas",
  "pulsar timing",
  "pulsar timing array",
  "脉冲星测时",
  "脉冲星计时",
  "脉冲星测时阵列"
 ],
 "cmb": [
  "cmb",
  "cosmic microwave background",
  "宇宙微波背景",
  "微波背景辐射"
 ],
 "ng": [
  "non gaussianity",
  "non gaussianities",
  "non gaussian",
  "nongaussianity",
  "nongaussian",
  "非高斯性",
  "非高斯",
  "non gaussian statistics",
  "non gaussianities"
 ],
 "usr": [
  "usr",
  "ultra slow roll",
  "ultraslow roll",
  "超慢滚",
  "超慢滚动"
 ],
 "lisa": [
  "lisa",
  "laser interferometer space antenna"
 ],
 "sf": [
  "stochastic inflation",
  "随机暴胀"
 ],
 "inflation": [
  "inflation",
  "inflationary",
  "暴胀"
 ],
 "dm": [
  "dark matter",
  "dm",
  "暗物质"
 ],
 "fpt": [
  "first passage",
  "first passage time",
  "首达时间",
  "首次通过时间"
 ],
 "evaporation": [
  "evaporation",
  "evaporating",
  "evaporated",
  "evaporate",
  "evaporates",
  "蒸发"
 ],
 "hawking": [
  "hawking",
  "霍金"
 ],
 "511kev": [
  "511 kev",
  "511kev",
  "511 千电子伏"
 ],
 "gamma": [
  "gamma ray",
  "gamma rays",
  "gamma",
  "伽马射线",
  "γ射线",
  "γ"
 ],
 "baryogenesis": [
  "baryogenesis",
  "重子生成"
 ],
 "microlensing": [
  "microlensing",
  "微引力透镜",
  "微透镜"
 ],
 "merge": [
  "merge",
  "merging",
  "mergers",
  "merger",
  "并合"
 ],
 "abundance": [
  "abundances",
  "abundance",
  "丰度"
 ],
 "massfunction": [
  "mass function",
  "mass functions",
  "质量函数",
  "质量谱"
 ],
 "powerspectrum": [
  "power spectrum",
  "power spectra",
  "功率谱"
 ],
 "mergerrate": [
  "merger rate",
  "merger rates",
  "并合率"
 ],
 "secondorder": [
  "second order",
  "二阶"
 ],
 "distortion": [
  "distortions",
  "distortion",
  "谱畸变",
  "谱扭曲"
 ],
 "peaktheory": [
  "peak theory",
  "peaks theory",
  "峰理论",
  "峰统计"
 ],
 "phase": [
  "phase transition",
  "phase transitions",
  "相变"
 ],
 "cosmicstrings": [
  "cosmic strings",
  "cosmic string",
  "宇宙弦"
 ],
 "stochastic": [
  "stochastic",
  "随机"
 ],
 "bh": [
  "black hole",
  "black holes",
  "黑洞"
 ],
 "formation": [
  "formation",
  "forming",
  "形成"
 ],
 "threshold": [
  "threshold",
  "thresholds",
  "阈值"
 ],
 "collapse": [
  "collapse",
  "collapsing",
  "坍缩"
 ],
 "perturbation": [
  "perturbation",
  "perturbations",
  "扰动"
 ],
 "smbh": [
  "smbh",
  "smbhs",
  "supermassive black hole",
  "supermassive black holes",
  "超大质量黑洞"
 ],
 "gauge": [
  "gauge",
  "规范"
 ],
 "mu": [
  "mu",
  "μ"
 ],
 "deltan": [
  "δn",
  "δ n",
  "deltan",
  "delta n"
 ]
};
const normalize = value => value.normalize('NFKD').toLowerCase()
  .replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const aliases = Object.entries(vocab).flatMap(([k,words]) => words.map(word => [word,k]))
  .sort((a,b) => b[0].length-a[0].length);
function terms(input) {
  let q = normalize(input.replace(/https?:\/\/(?:www\.|export\.)?arxiv\.org\/(?:pdf|abs|html)\/|arxiv\s*:\s*|https?:\/\/(?:dx\.)?doi\.org\/|doi\s*:\s*/gi,'')
    .replace(/(\d{4}\.\d{4,5}|[a-z-]+\/\d{7})(?:v\d+)?(?:\.pdf)?(?:#[^\s]+)?/gi,'$1'));
  const found = new Set();
  for (const [word,key] of aliases) {
    if (!q.includes(word)) continue;
    const next = q.replace(new RegExp(/[一-龥]/.test(word) ? word : '(?<![a-z0-9])'+word+'(?![a-z0-9])','gu'),' ');
    if (next !== q) found.add(key);
    q = next;
  }
  return [...Array.from(found, k => vocab[k]),...q.trim().split(/\s+/).filter(Boolean).map(s => [s])];
}
const matchWord = (field,v) => field.includes(' '+v+' ');
function prepare(p) {
  const title = ' '+normalize(p.title)+' ';
  const query = title+normalize([p.arxiv,p.doi,p.category,p.collaboration,p.journal,p.date,p.ads,...p.authors].join(' '))+' ';
  const tags = ['all'];
  for (const k of Object.keys(topics).slice(1)) {
    const group = k === 'gw' ? [...vocab.gw,...vocab.sigw,...vocab.sgwb] :
      k === 'pta' ? [...vocab.pta,'nanograv','epta','cpta','ppta','ipta'] : vocab[k];
    if (group.some(w=>matchWord(title,w))) tags.push(k);
  }
  // The archive category was part of the identifier before April 2007.
  const serial = p.arxiv ? Number(p.arxiv.split('/').pop().slice(4).replace('.','')) : 0;
  const stamp = Number(p.date.replace('-','').padEnd(6,'0'))*1000000+serial;
  return {p,query,tags,stamp,year:p.date.slice(0,4)};
}
function cmpNewest(a,b) {
  return b.stamp-a.stamp || a.p.title.localeCompare(b.p.title,'en');
}
function matches(d,groups) {
  return groups.every(group=>group.some(v=>matchWord(d.query,v)));
}
function link(url,text,cls) {
  const a = el('a',text,cls);
  a.href=url; a.target='_blank'; a.rel='noopener noreferrer';
  return a;
}
function source(p) {
  if (p.arxiv) return 'https://arxiv.org/abs/'+p.arxiv;
  if (p.doi) return 'https://doi.org/'+encodeURI(p.doi);
  if (p.ads) return 'https://ui.adsabs.harvard.edu/abs/'+encodeURIComponent(p.ads)+'/abstract';
  return 'https://scholar.google.com/scholar?q='+encodeURIComponent('"'+p.title+'"');
}
function bibtex(p) {
  const key = p.arxiv ? 'arXiv:'+p.arxiv : p.doi ? 'doi:'+p.doi : (p.ads||p.authors[0].split(/\s/).pop()+p.date.slice(0,4));
  const names = p.authors.map(s=>/collaboration|team|consortium/i.test(s)?'{'+s+'}':s);
  if(p.etal) names.push('others');
  const fields={title:'{'+p.title+'}',author:names.join(' and '),year:p.date.slice(0,4),journal:p.journal,volume:p.volume,
    pages:p.pages,eprint:p.arxiv,archivePrefix:p.arxiv?'arXiv':'',primaryClass:p.category,doi:p.doi};
  const lines=Object.entries(fields).filter(([,v])=>v).map(([k,v])=>'  '+k+' = {'+v.replace(/([#%&_])/g,'\\$1')+'}');
  return '@'+(p.journal?'article':'misc')+'{'+key.replace(/[\s,{}]/g,'')+',\n'+lines.join(',\n')+'\n}';
}
function openCitation(p) {
  $('code').value=bibtex(p);
  $('copy').textContent=tr('复制','Copy');
  $('citation').showModal();
}
function article(p) {
  const row=el('article');
  const meta=el('div',undefined,'meta');
  meta.append(el('div',p.date.replace('-','.'),'year'));
  if(p.category) meta.append(el('span',p.category,'cat'));
  const body=el('div',undefined,'body');
  const title=el('h2');
  title.append(link(source(p),p.title));
  const by=el('div',undefined,'author');
  const names=el('span');
  const prefix=p.collaboration ? p.collaboration+'　·　' : '';
  const list=n=>prefix+p.authors.slice(0,n).join(' · ')+(p.etal?' et al.':'');
  names.textContent=list(4);
  by.append(names);
  if(p.authors.length>4) {
    const toggle=el('button');
    const show=expand=>{
      names.textContent=list(expand?p.authors.length:4);
      toggle.textContent=expand?tr('收起','Show less'):tr('等 '+fmt(p.authors.length)+' 位作者','+ '+fmt(p.authors.length-4)+' more');
      toggle.setAttribute('aria-expanded',String(expand));
    };
    show(false);
    toggle.onclick=()=>show(toggle.getAttribute('aria-expanded')==='false');
    by.append(toggle);
  }
  body.append(title,by);
  if(p.journal)body.append(el('div',[p.journal,p.volume,p.pages].filter(Boolean).join(' · '),'venue'));
  const refs=el('div',undefined,'refs');
  if(p.arxiv)refs.append(link('https://arxiv.org/abs/'+p.arxiv,'arXiv '+p.arxiv,'ref'),link('https://arxiv.org/pdf/'+p.arxiv,'PDF'));
  if(p.doi)refs.append(link('https://doi.org/'+encodeURI(p.doi),'DOI '+p.doi,'ref'));
  if(p.ads)refs.append(link('https://ui.adsabs.harvard.edu/abs/'+encodeURIComponent(p.ads)+'/abstract','ADS'));
  if(!refs.children.length)refs.append(link(source(p),'Google Scholar'));
  body.append(refs);
  const cite=el('button','BibTeX','bib');
  cite.onclick=()=>openCitation(p);
  row.append(meta,body,cite);
  return row;
}
const size=30;
let entries=[],results=[],page=0,topic=Object.hasOwn(topics,hash.get('topic'))?hash.get('topic'):'all';
let timer;
const pager=document.querySelector('.pager');
function render() {
  const n=results.length,pages=Math.max(1,Math.ceil(n/size));
  page=Math.min(page,pages-1);
  const start=page*size;
  const range=n?'　/　'+fmt(start+1)+'–'+fmt(Math.min(n,start+size)):'';
  $('count').textContent=tr('共 '+fmt(n)+' 篇',fmt(n)+' papers')+range;
  $('results').replaceChildren(...results.slice(start,start+size).map(x=>article(x.p)));
  if(!n)$('results').append(el('p',tr('没有匹配项。请尝试姓氏、较短的关键词或论文编号。','No matches. Try a surname, a shorter keyword or a paper ID.'),'empty'));
  $('prev').disabled=page===0;
  $('next').disabled=page>=pages-1;
  $('page').textContent=(page+1)+' / '+pages;
  pager.hidden=pages===1;
}
function update(save=true) {
  const q=$('query').value.trim(), groups=terms(q),year=$('year').value,sort=$('sort').value;
  const matching=entries.filter(d=>(!year||d.year===year)&&matches(d,groups));
  const nav=$('subjects');
  for(const key of Object.keys(topics)){
    const n=matching.filter(d=>d.tags.includes(key)).length;
    const btn=nav.querySelector('[data-topic="'+key+'"]');
    btn.replaceChildren(tr(...topics[key]),el('b',fmt(n)));
    btn.setAttribute('aria-pressed',String(key===topic));
  }
  results=matching.filter(d=>d.tags.includes(topic));
  if(sort==='old') results.reverse();
  if(sort==='title') results.sort((a,b)=>a.p.title.localeCompare(b.p.title,'en'));
  if(save){
    page=0;
    const state=new URLSearchParams();
    if(q)state.set('q',q);
    if(year)state.set('year',year);
    if(topic!=='all')state.set('topic',topic);
    if(sort!=='new')state.set('sort',sort);
    history.replaceState(null,'',location.pathname+location.search+(state.toString()?'#'+state.toString():''));
  }
  render();
}
function localize() {
  document.documentElement.lang=zh?'zh-Hans':'en';
  $('lang').textContent=tr('English','中文');
  $('home').href=tr('/file/index-zh/','/');
  $('home').title=tr('返回个人主页','Back to homepage');
  $('title').textContent=tr('文献索引','Literature Index');
  document.title=$('title').textContent+' · Shi Pi';
  $('query').placeholder=tr('题名、作者、关键词、arXiv 或 DOI','Title, author, keyword, arXiv ID or DOI');
  $('query').setAttribute('aria-label',tr('检索文献','Search papers'));
  $('subjects').setAttribute('aria-label',tr('研究主题','Topics'));
  $('results').setAttribute('aria-label',tr('检索结果','Results'));
  $('year').setAttribute('aria-label',tr('年份','Year'));
  $('sort').setAttribute('aria-label',tr('排序','Sort'));
  $('year').options[0].textContent=tr('全部年份','All years');
  [tr('最新优先','Newest first'),tr('最早优先','Oldest first'),tr('题名 A–Z','Title A–Z')].forEach((s,i)=>$('sort').options[i].textContent=s);
  $('clear').textContent=tr('重置筛选','Reset filters');
  $('prev').textContent=tr('← 上一页','← Previous');
  $('next').textContent=tr('下一页 →','Next →');
  $('back').textContent=tr('返回顶部 ↑','Back to top ↑');
  $('note').textContent=tr('按 arXiv 编号倒序排列。无编号的论文按发表年月归位，月份未知时列在当年末尾。','Ordered by arXiv ID. Papers without an ID use their publication date. Year-only records appear at the end of the year.');
  $('summary').textContent=entries.length?tr('收录 '+fmt(entries.length)+' 篇','Index of '+fmt(entries.length)+' papers')+'　·　'+entries.at(-1).year+'–'+entries[0].year:'';
  if(!entries.length)$('count').textContent=tr('正在加载文献…','Loading papers…');
}
async function init() {
  localize();
  const response=await fetch('./papers.json');
  if(!response.ok)throw new Error('Catalogue unavailable');
  entries=(await response.json()).map(prepare).sort(cmpNewest);
  const years=[...new Set(entries.map(x=>x.year))];
  for(const y of years)$('year').append(new Option(y,y));
  for(const k of Object.keys(topics)){
    const b=el('button');
    b.dataset.topic=k;
    b.onclick=()=>{topic=k;update()};
    $('subjects').append(b);
  }
  $('query').value=hash.get('q')||$('query').value;
  if(years.includes(hash.get('year')))$('year').value=hash.get('year');
  if(['old','title'].includes(hash.get('sort')))$('sort').value=hash.get('sort');
  $('query').oninput=()=>{clearTimeout(timer);timer=setTimeout(update,115)};
  $('year').onchange=$('sort').onchange=()=>update();
  $('clear').onclick=()=>{$('query').value='';$('year').value='';$('sort').value='new';topic='all';update();$('query').focus()};
  $('lang').onclick=()=>{
    zh=!zh;
    params.set('lang',zh?'zh':'en');
    history.replaceState(null,'',location.pathname+'?'+params.toString()+location.hash);
    localize();update(false);
  };
  $('prev').onclick=()=>{if(page>0){page--;render();scrollTo(0,0)}};
  $('next').onclick=()=>{if((page+1)*size<results.length){page++;render();scrollTo(0,0)}};
  $('back').onclick=e=>{e.preventDefault();scrollTo(0,0)};
  $('close').onclick=()=>$('citation').close();
  $('copy').onclick=async()=>{
    try{await navigator.clipboard.writeText($('code').value);$('copy').textContent=tr('已复制','Copied')}
    catch{$('code').select();$('copy').textContent=tr('已选中，按 ⌘C 或 Ctrl+C','Selected · press ⌘C or Ctrl+C')}
  };
  localize();update(false);
}
init().catch(()=>{
  $('count').textContent=tr('未能加载文献，请刷新重试。','Unable to load papers. Please refresh the page.');
  $('results').replaceChildren(link('./papers.json',tr('打开书目数据','Open catalogue data')));
});
