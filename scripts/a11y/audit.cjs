const fs=require('node:fs/promises'),path=require('node:path');
const {connect}=require('./browser.cjs');
const tools=path.join(process.env.TEMP,'visite-a11y-tools/node_modules');
(async()=>{const phase=process.argv[2]||'after',out=path.resolve('docs/qa/accessibility-057',phase);await fs.mkdir(out,{recursive:true});
 const axe=await fs.readFile(path.join(tools,'axe-core/axe.min.js'),'utf8');
 const b=await connect('http://127.0.0.1:4173/');try{
 await b.cdp('Page.enable');
 for(const route of ['/','/presentation','/sale']){
 await b.cdp('Page.navigate',{url:'http://127.0.0.1:4173'+route});
 await b.evaluate(`(async()=>{for(let i=0;i<100&&!document.querySelector('h1');i++)await new Promise(r=>setTimeout(r,100));await document.fonts.ready;await new Promise(r=>setTimeout(r,1200))})()`);
 await b.evaluate(`(async()=>{for(let y=0;y<document.body.scrollHeight;y+=innerHeight){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,60))}scrollTo({top:0,behavior:'instant'});await new Promise(r=>setTimeout(r,300))})()`);
 await b.evaluate(axe);
 const result=await b.evaluate(`axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})`);
 await fs.writeFile(path.join(out,(route==='/'?'home':route.slice(1))+'-axe.json'),JSON.stringify(result,null,2));console.log(route,JSON.stringify(result.violations.map(v=>({id:v.id,count:v.nodes.length,nodes:v.nodes.slice(0,3).map(n=>({target:n.target,summary:n.failureSummary}))}))));
 }
 await b.cdp('Page.navigate',{url:'http://127.0.0.1:4173/'});await b.evaluate(`new Promise(r=>setTimeout(r,700))`);
 await b.evaluate(`document.querySelector('.asw-menu-btn')?.click()`);await b.evaluate(`new Promise(r=>setTimeout(r,250))`);await b.evaluate(axe);
 const panel=await b.evaluate(`axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}})`);
 await fs.writeFile(path.join(out,'widget-open-axe.json'),JSON.stringify(panel,null,2));console.log('panel',JSON.stringify(panel.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))));
 }finally{b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
