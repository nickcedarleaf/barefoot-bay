'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..'),source=fs.readFileSync(path.join(root,'game.js'),'utf8');
const key='barefoot-bay-autosave-v12',fixture=path.join(__dirname,'fixtures','developed-2.4.1.json');
function boot(src,store=new Map()){
 const noop=()=>{},ctx2d=new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),measureText:()=>({width:20})},{get:(o,k)=>o[k]??noop});
 const gl=new Proxy({getShaderParameter:()=>true,getProgramParameter:()=>true,createShader:()=>({}),createProgram:()=>({}),createBuffer:()=>({}),createTexture:()=>({}),getUniformLocation:()=>({}),getAttribLocation:()=>0},{get:(o,k)=>o[k]??noop});
 const elements=new Map();
 function el(){let classes=new Set();const e={style:{},classList:{add:v=>classes.add(v),remove:v=>classes.delete(v),contains:v=>classes.has(v),toggle:(v,b)=>b===undefined?(classes.has(v)?classes.delete(v):classes.add(v)):b?classes.add(v):classes.delete(v)},width:228,height:152,hidden:false,scrollLeft:0,dataset:{},addEventListener:noop,setAttribute:noop,removeAttribute:noop,appendChild(c){this.lastChild=c},remove:noop,querySelector:()=>el(),querySelectorAll:()=>[],getBoundingClientRect:()=>({width:900,height:600,left:0,top:0}),getContext:type=>type==='2d'?ctx2d:gl};return e}
 const document={getElementById:id=>{if(!elements.has(id))elements.set(id,el());return elements.get(id)},createElement:el,querySelectorAll:()=>[],hidden:false,addEventListener:noop,body:el()};
 const localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k),key:i=>[...store.keys()][i]??null,get length(){return store.size}};
 const c=vm.createContext({console,document,window:{addEventListener:noop},localStorage,performance:{now:()=>1000},requestAnimationFrame:()=>1,cancelAnimationFrame:noop,setTimeout:()=>1,clearTimeout:noop,setInterval:()=>1,devicePixelRatio:1,Image:class{},navigator:{},location:{},Math,Date});
 vm.runInContext(src,c,{filename:'game.js'});return {run:code=>vm.runInContext(code,c),store};
}
const plain=x=>JSON.parse(JSON.stringify(x));
if(process.argv[2]==='--generate-fixture'){
 // Run the unmodified released JS, create a developed resort, and save it using its real autosave code.
 const old=boot(fs.readFileSync(process.argv[3],'utf8'));
 old.run(`funds=34567;day=12;minutes=785;paused=true;timeSpeed=5;resortStage=4;opened=true;
 function place(id,rot=0){let a=buildById[id]||landById[id],t=tiles.find(t=>placementCheck(t,a,null,rot).ok&&!t.cleared);if(!t)throw Error(id);for(let n of footprint(t,id,rot))n.cleared=true;t.building=id;t.rotation=rot;return t}
 place('toilet',1);place('hammock',3);place('cafe',1);place('pool');place('flower_bed');place('tiki_torch');
 let pathLot=tiles.find(t=>t.land&&!t.cleared);Object.assign(pathLot,{cleared:true,surface:'boardwalk',pathShape:'straight',pathRotation:1,pathLight:true});
 let furn=tiles.find(t=>t.land&&!t.cleared);furn.cleared=true;furnishings.push({tile:furn.id,slot:2,kind:'f_lounger',rotation:3});
 let r=tiles.find(t=>t.land&&!t.cleared);Object.assign(r,{cleared:true,riverShape:'straight',riverRotation:0});
 let ledger=operatingCosts();financeHistory=[{...ledger,day:11}];surveyHistory=[createSurvey(11,ledger.gross)];lastIncome=ledger.gross;
 guestNotes=[{day:11,name:'Test Guest',question:'How is the resort?',reply:'The beach is lovely.'}];
 cam.yaw=.73;cam.dist=66;save(true);`);
 const raw=old.store.get(key);assert(raw);fs.writeFileSync(fixture,JSON.stringify(JSON.parse(raw),null,2)+'\n');console.log('Generated fixture with released 2.4.1 save code');process.exit();
}
const old=JSON.parse(fs.readFileSync(fixture,'utf8')),store=new Map([[key,JSON.stringify(old)]]);
let game=boot(source,store),run=game.run;
assert.equal(run('saveBlocked'),false);assert.equal(run('autoResumed'),true);
const first=plain(run('snapshot(true)'));
for(const k of ['funds','day','minutes','lastIncome','resortStage','stageFinished','tiles','furniture','surveys','guestNotes','financeHistory','view','timeSpeed','paused'])assert.deepEqual(first[k],old[k],k+' migrated unchanged');
assert.equal(run(`(()=>{let t=tiles.find(t=>t.building==='toilet'),q=upgradeQuote(t,'bathroom'),cash=funds,stage=resortStage,rot=t.rotation;if(!q.ok)throw Error(q.msg);return upgradeFacility(t,'bathroom')&&t.building==='bathroom'&&t.rotation===rot&&funds===cash-q.cost&&resortStage>=stage})()`),true);
assert.equal(run(`(()=>{let t=tiles.find(t=>t.building==='hammock');startCopy({type:'facility',tile:t.id});let dst=tiles.find(n=>copyQuote(n,...tileCenter(n)).ok),q=copyQuote(dst,...tileCenter(dst)),cash=funds;return placeCopy(dst,...tileCenter(dst))&&dst.building===t.building&&dst.rotation===t.rotation&&funds===cash-q.cost})()`),true);
assert.equal(run(`(()=>{let f=furnishings[0];startCopy({type:'furniture',key:slotKey(f.tile,f.slot)});let t=tiles.find(t=>copyQuote(t,...tileCenter(t)).ok),q=copyQuote(t,...tileCenter(t)),before=furnishings.length;return placeCopy(t,...tileCenter(t))&&furnishings.length===before+1&&furnishings.at(-1).rotation===f.rotation})()`),true);
assert.equal(run(`(()=>{saveUndo();resortStage=5;undo();return resortStage===5})()`),true);
assert.equal(run(`(()=>{setMode('explore');let d=day,c=funds,n=operatingCosts().net;$('nextDayQuick').onclick();return day===d+1&&funds===Math.max(0,c+n)&&!$('modal').classList.contains('open')&&financeHistory.at(-1).day===d})()`),true);
// Tile menu actions return home; deliberate repeated tools remain active and can be cancelled with Explore.
assert.equal(run(`(()=>{let t=tiles.find(t=>t.land&&!t.cleared&&!facilityAnchor(t));setMode('explore');toggleLot(t);runLotAction(()=>setMode('clear'));apply();return t.cleared&&mode==='explore'&&$('exploreNow').hidden&&!selected})()`),true);
assert.equal(run(`(()=>{let t=tiles.find(t=>t.building==='hammock');runLotAction(()=>startCopy({type:'facility',tile:t.id}));let dst=tiles.find(n=>copyQuote(n,...tileCenter(n)).ok);return placeCopy(dst,...tileCenter(dst))&&mode==='explore'&&!copySource})()`),true);
assert.equal(run(`(()=>{let t=tiles.find(t=>t.building==='hammock');startCopy({type:'facility',tile:t.id});let dst=tiles.find(n=>copyQuote(n,...tileCenter(n)).ok);placeCopy(dst,...tileCenter(dst));let stillCopy=mode==='copy'&&!$('exploreNow').hidden,c=funds,camDist=cam.dist;$('exploreNow').onclick();return stillCopy&&mode==='explore'&&!copySource&&funds===c&&cam.dist===camDist})()`),true);
assert.equal(run(`(()=>{let t=tiles.find(t=>placementCheck(t,buildById.hammock).ok&&!t.cleared);setMode('build');action='hammock';toggleLot(t);apply();return t.building==='hammock'&&mode==='explore'})()`),true);
assert.equal(run(`(()=>{setMode('move');let c=funds;$('exploreNow').onclick();return mode==='explore'&&!moveSource&&funds===c})()`),true);
const after=plain(run('snapshot(true)'));assert.equal(run('saveBlocked'),false);assert(store.has('barefoot-bay-recovery-0'));
game=boot(source,store);run=game.run;assert.equal(run('autoResumed'),true);assert.equal(run('saveBlocked'),false);
assert.deepEqual(plain(run('snapshot(true)')),after,'reloaded developed resort');
assert.equal(run(`(()=>{localStorage.setItem(SAVE_KEY,'{broken');return !save(true)&&saveBlocked&&localStorage.getItem(SAVE_KEY)==='{broken'})()`),true);
console.log('PASS: 2.4.1 migration, copy, upgrade, permanent progression, next day, Explore auto-return, repeat tool exit, second reload, recovery and concurrent-save guard.');
