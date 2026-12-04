const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const {connect}=require('./browser.cjs');
(async()=>{const out=path.resolve('docs/qa/accessibility-057');await fs.mkdir(out,{recursive:true});
 const b=await connect('http://127.0.0.1:4173/');let evidence=[];
 try{
 await b.cdp('Page.enable');await b.cdp('Network.enable');
 const wait=()=>b.evaluate(`new Promise(r=>setTimeout(r,250))`);
 const load=async(route='/')=>{await b.cdp('Page.navigate',{url:'http://127.0.0.1:4173'+route});await wait();await b.evaluate(`(async()=>{for(let n=0;n<100&&!document.querySelector('.asw-menu-btn');n++)await new Promise(r=>setTimeout(r,100));if(!document.querySelector('.asw-menu-btn'))throw Error('Widget missing');await document.fonts.ready})()`);};
 const click=selector=>b.evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
 const key=async(key,extra={})=>{const codes={Enter:13,Tab:9,Escape:27,' ':32};const params={key,windowsVirtualKeyCode:codes[key],nativeVirtualKeyCode:codes[key],...extra};await b.cdp('Input.dispatchKeyEvent',{type:'keyDown',text:key==='Enter'?'\r':key===' '?' ':undefined,...params});await b.cdp('Input.dispatchKeyEvent',{type:'keyUp',...params});};
 await load();
 for(const [name,width,height,touch]of [['desktop',1440,1000,false],['tablet',768,1024,false],['mobile',390,844,true]]){
 await b.cdp('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:touch});await b.cdp('Emulation.setTouchEmulationEnabled',{enabled:touch});await load();
 await b.evaluate(`document.querySelector('.asw-menu-btn').focus()`);await key('Enter');await wait();
 const geometry=await b.evaluate(`(()=>{const p=document.querySelector('.asw-menu'),t=document.querySelector('.asw-menu-btn');return{panel:p?.getBoundingClientRect().toJSON(),trigger:t.getBoundingClientRect().toJSON(),active:document.activeElement.className,expanded:t.getAttribute('aria-expanded'),inert:document.getElementById('root').inert,overflow:document.documentElement.scrollWidth>innerWidth,labels:[...p.querySelectorAll('.asw-btn')].map(e=>e.getAttribute('aria-label'))}})()`);
 assert.equal(geometry.expanded,'true');assert(geometry.inert);assert(!geometry.overflow);assert(geometry.panel.right<=width);assert.equal(Math.round(geometry.trigger.width),52);evidence.push({name,geometry});
 // Native div controls receive Enter and Space, and focus stays inside the panel.
 await b.evaluate(`document.querySelector('.asw-plus').focus()`);await key('Enter');await wait();assert.equal(await b.evaluate(`window.__visiteSienna.state().states.fontSize`),1.1);
 await b.evaluate(`document.querySelector('.asw-minus').focus()`);await key(' ',{code:'Space'});await wait();assert.equal(await b.evaluate(`window.__visiteSienna.state().states.fontSize`),1);
 await b.evaluate(`(()=>{let a=[...document.querySelectorAll('.asw-menu a[href],.asw-menu button,.asw-menu [tabindex="0"]')].filter(e=>e.getClientRects().length);a.at(-1).focus()})()`);await key('Tab');
 assert(await b.evaluate(`!!document.activeElement.closest('.asw-menu')`));
 await b.evaluate(`document.querySelector('.asw-menu-close').focus();document.querySelector('.asw-menu').scrollTop=0;document.querySelector('.asw-menu-content').scrollTop=0`);
 const shot=await b.cdp('Page.captureScreenshot',{format:'png'});await fs.writeFile(path.join(out,`${name}.png`),Buffer.from(shot.data,'base64'));
 await key('Escape');await wait();assert.equal(await b.evaluate(`document.querySelector('.asw-menu').parentElement.style.display`),'none');assert.equal(await b.evaluate(`document.getElementById('root').inert`),false);assert.equal(await b.evaluate(`document.activeElement.className`),'asw-menu-btn');
 }
 await b.cdp('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});await b.cdp('Emulation.setTouchEmulationEnabled',{enabled:false});await load();await click('.asw-menu-btn');await wait();
 const keys=await b.evaluate(`[...document.querySelectorAll('.asw-btn')].map(e=>e.dataset.key)`);
 const effects={
 'line-height':`Math.abs(parseFloat(getComputedStyle(document.querySelector('h1')).lineHeight)/parseFloat(getComputedStyle(document.querySelector('h1')).fontSize)-1.8)<.01`,
 'letter-spacing':`getComputedStyle(document.querySelector('h1')).letterSpacing==='2px'`,
 'readable-font':`getComputedStyle(document.querySelector('h1')).fontFamily.includes('OpenDyslexic3')`,
 'highlight-links':`getComputedStyle(document.querySelector('.wordmark')).outlineStyle==='solid'`,
 'highlight-title':`getComputedStyle(document.querySelector('h1')).outlineWidth==='2px'`,
 'readable-guide':`!!document.querySelector('.asw-rg-container')`,
 'big-cursor':`getComputedStyle(document.querySelector('h1')).cursor.includes('data:image')`,
 'monochrome':`getComputedStyle(document.querySelector('main')).filter.includes('grayscale')`,
 'low-saturation':`getComputedStyle(document.querySelector('main')).filter.includes('0.5')`,
 'high-saturation':`getComputedStyle(document.querySelector('main')).filter.includes('saturate(2)')`,
 'high-contrast':`getComputedStyle(document.querySelector('main')).filter.includes('contrast(1.25)')`,
 'light-contrast':`getComputedStyle(document.querySelector('h1')).backgroundColor==='rgb(255, 255, 255)'`,
 'dark-contrast':`getComputedStyle(document.querySelector('h1')).backgroundColor==='rgb(0, 0, 0)'`,
 'stop-animations':`document.documentElement.dataset.accessibilityReducedMotion==='true'&&[...document.querySelectorAll('video')].every(v=>v.paused)`
 };
 for(const feature of keys){await click(`.asw-btn[data-key="${feature}"]`);await wait();const state=await b.evaluate(`window.__visiteSienna.state().states`);assert(state[feature]||state.contrast===feature,feature+' did not enable');assert(await b.evaluate(effects[feature]),feature+' has no rendered effect');if(feature==='readable-font')await b.evaluate(`document.fonts.load('16px OpenDyslexic3')`);await click(`.asw-btn[data-key="${feature}"]`);await wait();}
 await click('[data-text-alignment="center"]');assert.equal(await b.evaluate(`getComputedStyle(document.querySelector('h1')).textAlign`),'center');
 await click('.asw-menu-reset-footer-btn');await wait();assert.equal(await b.evaluate(`document.getElementById('root').dataset.accessibilityAlignment`),'');
 // 200% text, persistence, cross-page navigation and complete restoration.
 const original=await b.evaluate(`getComputedStyle(document.querySelector('h1')).fontSize`);
 for(let i=0;i<10;i++)await click('.asw-plus');await wait();
 assert.equal(await b.evaluate(`window.__visiteSienna.state().states.fontSize`),2);
 assert(Math.abs(parseFloat(await b.evaluate(`getComputedStyle(document.querySelector('h1')).fontSize`))/parseFloat(original)-2)<.01);
 await click('.asw-btn[data-key="stop-animations"]');await wait();await key('Escape');await wait();
 for(const width of [1440,390]){
 await b.cdp('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:false});await wait();
 const layout=await b.evaluate(`({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:document.querySelector('h1').getBoundingClientRect().toJSON()})`);assert(layout.scrollWidth<=width);assert(layout.h1.top>=0);evidence.push({text200:layout});
 const shot=await b.cdp('Page.captureScreenshot',{format:'png'});await fs.writeFile(path.join(out,`text-200-${width}.png`),Buffer.from(shot.data,'base64'));
 }
 await b.cdp('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
 await load('/presentation');assert.equal(await b.evaluate(`window.__visiteSienna.state().states.fontSize`),2);assert.equal(await b.evaluate(`document.documentElement.dataset.accessibilityReducedMotion`),'true');
 await load('/sale');assert.equal(await b.evaluate(`window.__visiteSienna.state().states.fontSize`),2);assert.equal(await b.evaluate(`document.querySelectorAll('.asw-menu-btn').length`),1);
 await load();await click('.asw-menu-btn');await wait();await click('.asw-menu-reset-footer-btn');await wait();await key('Escape');await wait();
 assert.equal(await b.evaluate(`getComputedStyle(document.querySelector('h1')).fontSize`),original);
 assert.equal(await b.evaluate(`getComputedStyle(document.querySelector('h1')).getPropertyValue('font-size')`),original);
 // The trigger clears the event banner, then returns to its normal inset.
 await b.cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});await wait();
 await b.evaluate(`scrollTo({top:document.querySelector('#inicio').offsetHeight+20,behavior:'instant'})`);await b.evaluate(`new Promise(r=>setTimeout(r,500))`);
 const collision=await b.evaluate(`(()=>{const a=document.querySelector('.asw-menu-btn').getBoundingClientRect(),b=document.querySelector('.event-banner-floating').getBoundingClientRect();return {trigger:a.toJSON(),banner:b.toJSON(),clear:a.bottom<=b.top-8}})()`);assert(collision.clear);evidence.push({collision});
 await click('.event-banner-close');await wait();await wait();assert.equal(await b.evaluate(`parseFloat(getComputedStyle(document.querySelector('.asw-menu-btn')).bottom)`),12);
 const network=await b.evaluate(`performance.getEntriesByType('resource').filter(r=>r.name.includes('sienna')||r.name.includes('locales/')).map(r=>r.name)`);assert(network.every(url=>url.startsWith('http://127.0.0.1:4173/')));evidence.push({features:keys,persistence:true,reset:true,network});
 await fs.writeFile(path.join(out,'functional.json'),JSON.stringify(evidence,null,2));console.log(JSON.stringify(evidence));
 }finally{b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
