const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const {connect}=require('./browser.cjs');
(async()=>{const b=await connect('http://127.0.0.1:5173/'),out=path.resolve('docs/qa/carousel-arrows-063');await fs.mkdir(out,{recursive:true});let results=[];
try{await b.cdp('Page.enable');await b.cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await b.evaluate(`new Promise(r=>setTimeout(r,450))`);
for(const [width,height]of [[1440,1000],[768,1024],[390,844]]){
 await b.cdp('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});await b.evaluate(`new Promise(r=>setTimeout(r,150))`);
 for(const [trackId,container]of [['quick-places-track','.quick-places'],['pesque-pagues','#lazer']]){
  await b.evaluate(`document.getElementById('${trackId}').scrollIntoView({behavior:'instant',block:'center'})`);await b.evaluate(`new Promise(r=>setTimeout(r,100))`);
  const buttons=await b.evaluate(`document.querySelectorAll('${container} .carousel-navigation button').length`);
  const expected=trackId==='quick-places-track'?width<=900:width<=767;
  assert.equal(buttons,expected?2:0,trackId+' at '+width);
  if(expected){
   await b.evaluate(`document.getElementById('${trackId}').scrollLeft=0`);await b.evaluate(`new Promise(r=>setTimeout(r,80))`);
   assert(await b.evaluate(`document.querySelector('${container} .carousel-navigation button').disabled`));
   await b.evaluate(`document.querySelectorAll('${container} .carousel-navigation button')[1].click()`);await b.evaluate(`new Promise(r=>setTimeout(r,120))`);
   assert(await b.evaluate(`document.getElementById('${trackId}').scrollLeft>0`));
   assert(await b.evaluate(`!document.querySelector('${container} .carousel-navigation button').disabled`));
   await b.evaluate(`document.querySelector('${container} .carousel-navigation button').click()`);await b.evaluate(`new Promise(r=>setTimeout(r,120))`);
   assert(await b.evaluate(`document.getElementById('${trackId}').scrollLeft<2`));
   await b.evaluate(`document.getElementById('${trackId}').focus()`);await b.cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'End',windowsVirtualKeyCode:35});await b.evaluate(`new Promise(r=>setTimeout(r,120))`);
   assert(await b.evaluate(`document.querySelectorAll('${container} .carousel-navigation button')[1].disabled`));
   await b.cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Home',windowsVirtualKeyCode:36});await b.evaluate(`new Promise(r=>setTimeout(r,100))`);
   const clip=await b.evaluate(`(()=>{let r=document.querySelector('${container}').getBoundingClientRect();return{x:Math.max(0,r.x),y:r.y+scrollY,width:Math.min(r.width,innerWidth),height:r.height,scale:1}})()`);
   const shot=await b.cdp('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip});await fs.writeFile(path.join(out,`${trackId}-${width}.png`),Buffer.from(shot.data,'base64'));
  }
  results.push({width,trackId,buttons});
 }
 assert(await b.evaluate(`document.documentElement.scrollWidth<=innerWidth`));
}
await b.cdp('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});await b.evaluate(`new Promise(r=>setTimeout(r,100))`);assert.equal(await b.evaluate(`document.querySelectorAll('.carousel-navigation').length`),0);
const axe=await fs.readFile(path.join(process.env.TEMP,'visite-a11y-tools/node_modules/axe-core/axe.min.js'),'utf8');await b.cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});await b.evaluate(`new Promise(r=>setTimeout(r,100))`);await b.evaluate(axe);const audit=await b.evaluate(`axe.run({include:[['.quick-places'],['#lazer']]},{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}})`);await fs.writeFile(path.join(out,'axe.json'),JSON.stringify(audit,null,2));assert.equal(audit.violations.length,0,JSON.stringify(audit.violations.map(v=>v.id)));
await fs.writeFile(path.join(out,'results.json'),JSON.stringify(results,null,2));console.log(JSON.stringify(results));
}finally{b.close();}})().catch(e=>{console.error(e);process.exitCode=1});
