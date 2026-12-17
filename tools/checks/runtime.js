// runtime check: opens the built game, reads every text the player can see and reports anything outdated or untranslated
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:852,height:393}});
await p.addInitScript(()=>{window.__NO_TRAILER=1;__NO_PROLOG=1;__NO_PZ=1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(6000);
// machine names that are no longer in the game are found automatically: every old type that the game replaces
const res=await p.evaluate(()=>window.__X(`(()=>{try{sync53()}catch(_){};const live=new Set(roster53());
 const gone=[...new Set([...Object.keys(OLD_LIGHT),...Object.keys(OLD_HEAVY)])].filter(t=>!live.has(t));
 const W={trooper:'troopers?',shield:'shield (?:bots?|robots?|bearers?)',sniper:'snipers?',spitter:'spitters?',exploder:'exploders?|bloaters?',dogbot:'dog-?bots?|robot dogs?',runner:'runners?',crawler:'crawlers?',hound:'hounds?',spider:'spiders?|spider mechs?',stalker:'stalkers?',zombie:'zombies?|infected|undead',warden:'warden',alpha:'alpha',colossus:'colossus',tank:'goliath|(?<!anti-)\\\\btanks?\\\\b',mother:'the mother|mothership',mech:'\\\\bmechs?\\\\b'};
 const re=new RegExp(gone.map(t=>W[t]||t).join('|')+'|reloads? (?:by )?itself|auto[- ]?reload','i');const hits=new Set();const seen=new Set();
 const walk=(o,path,d)=>{if(d>8||o==null||seen.has(o))return;if(typeof o==='string'){if(o.length>3&&re.test(o))hits.add(path.replace(/\\.\\d+/g,'.#')+' :: '+o.slice(0,100));return}
  if(typeof o!=='object'||o.nodeType||o.isObject3D||o.isMaterial||o.isTexture||ArrayBuffer.isView(o))return;seen.add(o);for(const k in o){if(/^(el|de|fr|es|zh|preview|type|t|id|k|code)$/.test(k))continue;try{walk(o[k],path+'.'+k,d+1)}catch(_){}}};
 const G0={STR,HOWTO,MISSIONS,TRL,TNAME:Object.fromEntries([...live].map(t=>[t,TNAME[t]])),SX,ACH,GT_D,SKB,BLD,WK_RULES,ATT,PZ_LOG};try{G0.STORY=STORY}catch(_){}
 for(const k in G0)walk(G0[k],k,0);return JSON.stringify({gone,hits:[...hits]})})()`));
const R=JSON.parse(res);
// on-screen English left in other languages
const grab=async l=>{await p.evaluate(l=>window.__X(`save.lang='en';setLang('${l}')`),l);const out={};
 for(const btn of ['bPlay','bArsenal','bHQ','bProfile','bShop','bSettings','bHow','bAssets']){await p.evaluate(()=>window.__X(`showScreen('menu')`));await p.waitForTimeout(250);
  await p.evaluate(id=>{const e=document.getElementById(id);e&&e.click()},btn);await p.waitForTimeout(700);
  out[btn]=await p.evaluate(()=>{const a=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.textContent.trim();const pe=n.parentElement;if(t.length>3&&/[a-z]{3}/.test(t)&&/ /.test(t)&&pe&&pe.getClientRects().length&&pe.closest('.screen:not([hidden]),.panel'))a.push(t.slice(0,70))}return a})}return out};
const en=await grab('en');const left={};
for(const l of ['el','de','fr','es','zh']){const o=await grab(l);for(const s in o){const E=new Set(en[s]);const d=[...new Set(o[s].filter(t=>E.has(t)))];if(d.length)left[l+' '+s]=d}}
const NAMES=new Set(['Black Ops','Crimson Elite','.303 British','Woodland','Urban']);for(const k in left){left[k]=left[k].filter(t=>!NAMES.has(t));if(!left[k].length)delete left[k]}
const bad=R.hits.length+Object.keys(left).length+errs.length;
console.log('RUNTIME CHECK:',bad?'FAIL':'OK','– machines no longer in the game:',R.gone.join(', '));
R.hits.forEach(h=>console.log('  outdated:',h));for(const k in left)console.log('  untranslated',k,JSON.stringify(left[k]));errs.forEach(e=>console.log('  JS error:',e));
await b.close();process.exit(bad?1:0)})()
