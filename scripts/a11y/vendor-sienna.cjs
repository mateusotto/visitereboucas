// Reproducible, fail-closed adaptation of the MIT npm distribution.
// Usage: npm pack sienna-accessibility@2.2.333, extract to TEMP/visite-sienna-review.
const fs=require('node:fs'),path=require('node:path');
const source=path.join(process.env.TEMP,'visite-sienna-review/package');
const target=path.resolve('public/vendor/sienna-2.2.333');fs.mkdirSync(target,{recursive:true});
let code=fs.readFileSync(path.join(source,'dist/sienna-accessibility.esm.js'),'utf8');
function replace(before,after){if(!code.includes(before))throw Error('Upstream changed: '+before.slice(0,80));code=code.replace(before,after);}
replace('https://cdn.jsdelivr.net/npm/sienna-accessibility/dist/locales/','/vendor/sienna-2.2.333/locales/');
code=code.replaceAll('https://cdn.jsdelivr.net/npm/sienna-accessibility/dist/fonts/','/vendor/sienna-2.2.333/fonts/');
const start=code.indexOf('function W('),end=code.indexOf('var ze=',start);if(start<0||end<0)throw Error('Font function not found');
code=code.slice(0,start)+`var visiteFontStyles=new Map;function W(scale=1){
 for(const [el,original] of visiteFontStyles){if(!el.isConnected){visiteFontStyles.delete(el);continue;}original.value?el.style.setProperty('font-size',original.value,original.priority):el.style.removeProperty('font-size');}
 if(scale===1)return;
 const targets=[...document.querySelectorAll('#root h1,#root h2,#root h3,#root h4,#root h5,#root h6,#root p,#root a,#root li,#root span,#root button,#root label,#root td,#root th')].filter(el=>!el.closest('[data-accessibility-ui]'));
 const sizes=targets.map(el=>parseFloat(getComputedStyle(el).fontSize));
 targets.forEach((el,index)=>{if(!visiteFontStyles.has(el))visiteFontStyles.set(el,{value:el.style.getPropertyValue('font-size'),priority:el.style.getPropertyPriority('font-size')});el.style.setProperty('font-size',sizes[index]*scale+'px','important');});
}`+code.slice(end);
replace('i("a",{href:"https://accessibility-widget.pages.dev",target:"_blank",class:"asw-menu-btn"','i("button",{type:"button",class:"asw-menu-btn"');
// Filter each page surface rather than html: filtering html breaks fixed positioning.
replace('selector:"html.aws-filter"','selector:"#root.aws-filter > :is(main,header,footer,aside,section,div)"');
replace('document.documentElement.classList.toggle("aws-filter",!!t)','document.getElementById("root")?.classList.toggle("aws-filter",!!t)');
code=code.replaceAll('selector:"html"','selector:"#root"');
replace('"line-height":"3"','"line-height":"1.8"');
replace('Object.assign(c,t),','Object.assign(c,t),c.lang="pt",');
replace('T.style.display==="none"||T.style.display===""','T.style.display==="none"');
replace('window.SiennaPlugin=ye({options:e})','window.__visiteSienna={state:()=>c,reapply:P,close:()=>{if(T&&T.style.display!=="none")D()}};window.SiennaPlugin=ye({options:e})');
fs.writeFileSync(path.join(target,'sienna.js'),'/* Local MIT adaptation; see docs/ACCESSIBILITY.md and scripts/a11y/vendor-sienna.cjs. */\n(()=>{'+code+'})();\n');
fs.copyFileSync(path.join(source,'LICENSE'),path.join(target,'LICENSE'));
fs.mkdirSync(path.join(target,'fonts'),{recursive:true});fs.copyFileSync(path.join(source,'dist/fonts/OpenDyslexic3-Regular.woff'),path.join(target,'fonts/OpenDyslexic3-Regular.woff'));
fs.copyFileSync(path.join(source,'dist/fonts/OpenDyslexic3-Regular.ttf'),path.join(target,'fonts/OpenDyslexic3-Regular.ttf'));
fs.mkdirSync(path.join(target,'locales'),{recursive:true});fs.copyFileSync(path.join(source,'dist/locales/pt.json'),path.join(target,'locales/pt.json'));
console.log('Vendored Sienna 2.2.333, MIT, local assets and reversible font sizing.');
