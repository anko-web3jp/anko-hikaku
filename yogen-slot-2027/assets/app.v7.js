var SITE_URL = 'https://anko-web3jp.github.io/anko-hikaku/yogen-slot-2027/';
var HASHTAG = '#投資予言スロット';

var REELS = [
['2027年中に', '夏頃に', '春頃に', '秋頃に', '冬頃に', '近いうちに',
'正月早々に', '大発会の日に', 'お年玉をもらった日に', '来週に', '月曜の朝に', 'ボーナス支給日に', '年末ギリギリに',
'明日', '明後日', '今日の午後に', '3日後に', '1月中に', '来月に', '大晦日の夜に', '元日の朝に'],
['大暴落に巻き込まれ', '大暴騰に巻き込まれ', 'ノーポジのまま', '損切りをし',
'レバレッジをかけ', 'ビットコインに全ブッパし', '新NISAで全力買いし', 'お年玉を全額つぎ込み', 'ナンピンを重ね',
'ゴールドに全振りし', 'FXでスキャルし', 'インフルエンサーの推奨銘柄を買い', 'オルカンを積み立て',
'AI株に全ブッパし', '半導体株を買い漁り'],
['億り人になる', 'イーロン・マスクを超える', 'タワマンに住む', '大儲けする',
'プラマイゼロ', '虚無になる', '含み損を抱える', '家族に怒られる', '嫁にバレる',
'大損する', '死にたくなる', '含み損が年収を超える']
];
/* 運勢はリール3の言葉だけで決まる（12語すべて同じ確率）。
   大吉25% / 吉約8% / 末吉約17% / 凶25% / 大凶25%。コメントは決定済みの文そのまま。 */
var OUTCOMES = {
'億り人になる': ['jackpot', '大吉', '税引き後に山分けしような'],
'イーロン・マスクを超える': ['jackpot', '大吉', 'イーロン・マスク超えたらX買って私のフォロワー1億人にして'],
'タワマンに住む': ['jackpot', '大吉', '遊びに行くわ'],
'大儲けする': ['good', '吉', '儲かったら私のアフィ踏めよ'],
'プラマイゼロ': ['none', '末吉', 'まぁ、よかったやん'],
'虚無になる': ['none', '末吉', '人生そんなもんだよ'],
'含み損を抱える': ['kyo', '凶', '含み損抱えてからが本番だからなぁ'],
'家族に怒られる': ['kyo', '凶', '怒られるだけですむなら安いもんだ'],
'嫁にバレる': ['kyo', '凶', '土下座の仕方教えようか？'],
'大損する': ['bad', '大凶', 'まぁ儲かる人もいれば…逆もまた…ね…'],
'死にたくなる': ['bad', '大凶', '死ぬなよ'],
'含み損が年収を超える': ['bad', '大凶', 'タダ働きお疲れ様です']
};
function buildOutcome(a, b, c) {
var o = OUTCOMES[c];
return { sentence: a + b + c, parts: [a, b, c], comment: o[2], fx: o[0], rank: o[1], ending: c };
}

/* シェア文: 12行組み立て（タイトル/空行2/言葉3行/空行/【運勢】/空行2/ハッシュタグ/サイトURL）。
config.json の quotePostUrl が入っていれば13行目にそのURL（Xで引用表示）。
コメントはシェア文に入れない（結果画面にだけ表示）。 */
var CONFIG = { quotePostUrl: '' };
function loadConfig() {
try {
fetch('config.json?v=' + Math.floor(Date.now() / 60000), { cache: 'no-cache' })
.then(function (r) { return r.ok ? r.json() : null; })
.then(function (j) {
if (j && typeof j.quotePostUrl === 'string') CONFIG.quotePostUrl = j.quotePostUrl.trim();
if (state && state.outcome) refreshShareLink();
})
.catch(function () { /* 読めなくても普通に遊べる */ });
} catch (e) { /* 同上 */ }
}
function shareLines(o) {
return ['🎍2027年の投資の未来予言🎍', '', '', o.parts[0], o.parts[1], o.parts[2], '', '【' + o.rank + '】', '', '', HASHTAG, SITE_URL];
}
function shareTextQuote(o) {
var lines = shareLines(o);
if (CONFIG.quotePostUrl) lines.push(CONFIG.quotePostUrl);
return lines.join('\n');
}
function shareTextPlain(o) {
return shareLines(o).join('\n');
}
function shareText(o) {
return CONFIG.quotePostUrl ? shareTextQuote(o) : shareTextPlain(o);
}
function shareUrl(o) {
return 'https://x.com/intent/post?text=' + encodeURIComponent(shareText(o));
}
function shareQuoteUrl(o) {
return 'https://x.com/intent/post?text=' + encodeURIComponent(shareTextQuote(o));
}
function sharePlainUrl(o) {
return 'https://x.com/intent/post?text=' + encodeURIComponent(shareTextPlain(o));
}



'use strict';
function $(id){return document.getElementById(id);}
var el={};
['app','main','gl','charaDom','aura','loader','draw','counter','plateWrap','plate','plateWord','doon','doonLines','result','rank','todayBadge','rSentence','rStars','rFace','rComment','saveBtn','shareQuoteBtn','shareBtn','shareBtnLabel','againBtn','drawBtn','tapHint','cutin','gekiatsu','soundBtn','soundIconOff','soundIconOn','crack','flash','saveOverlay','savePreview','saveClose','debugPanel'].forEach(function(id){el[id]=$(id);});
var state={screen:'start',outcome:null,parts:null,today:false,force:null,spinning:false,stopPressed:false,drawing:false,rarity:'white',transitioning:false,spinStart:0,gase:false};
var scene=null,sceneFailed=false;

var charaImg=null,currentMood='normal';
function moodFor(o){
return {jackpot:'joy',good:'doya',none:'normal',kyo:'kyo',bad:'gloom'}[o.fx];
}
function setMood(m){
currentMood=m;
if(scene)scene.setMood(m);
el.charaDom.className='chara-dom mood-'+m;
}

var sound={on:false,cache:{},bgmMode:'normal',
file:function(n){return 'sound/'+n+'.mp3';},
get:function(n){
var a=this.cache[n];
if(!a){a=new Audio(this.file(n));a.preload='auto';a.addEventListener('error',function(){});this.cache[n]=a;}
return a;
},
play:function(n,vol,loop){
if(!this.on)return null;
try{
var a=this.get(n);
a.loop=!!loop;a.volume=vol==null?.9:vol;
if(!loop){try{a.currentTime=0;}catch(e){}}
var p=a.play();if(p&&p.catch)p.catch(function(){});
return a;
}catch(e){return null;}
},
stop:function(n){var a=this.cache[n];if(a){try{a.pause();a.currentTime=0;}catch(e){}}},
bgmName:function(mode){return mode==='hot'?'bgm_hot.v1':'bgm_newyear.v3';},
setBgm:function(mode,vol,rate){
this.bgmMode=mode;
var other=this.bgmName(mode==='hot'?'normal':'hot');
if(this.cache[other])this.stop(other);
if(!this.on)return;
var a=this.play(this.bgmName(mode),vol==null?.5:vol,true);
if(a){try{a.playbackRate=rate||1;}catch(e){}}
},
setOn:function(v){
this.on=v;
el.soundBtn.setAttribute('aria-pressed',v?'true':'false');
el.soundIconOff.hidden=v;el.soundIconOn.hidden=!v;
if(v)this.setBgm(this.bgmMode,.5,1);
else Object.keys(this.cache).forEach(function(k){sound.stop(k);});
}
};
el.soundBtn.addEventListener('click',function(){sound.setOn(!sound.on);});

var AURA_CSS={white:'rgba(255,255,255,.8)',blue:'rgba(74,144,226,.9)',gold:'rgba(232,190,70,.95)',rainbow:'rgba(255,217,77,.95)',gray:'rgba(143,163,184,.9)',dark:'rgba(90,61,138,.95)'};
function rarityOf(o){
if(o.fx==='jackpot')return 'rainbow';
if(o.fx==='good')return 'gold';
if(o.fx==='kyo')return 'gray';
if(o.fx==='bad')return 'dark';
return 'white';
}
function setAura(key,intensity){
el.aura.style.setProperty('--aura',AURA_CSS[key]||AURA_CSS.white);
document.body.dataset.rarity=key;
if(scene)scene.setAura(key,intensity);
}

var FONT_STACK='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Yu Gothic",sans-serif';
var measureCtx=document.createElement('canvas').getContext('2d');
function fitWord(elm,text,maxW,base,min){
elm.textContent=text;elm.classList.remove('two');
var size=base;
var ff='900 '+size+'px '+FONT_STACK;
measureCtx.font=ff;
while(size>min&&measureCtx.measureText(text).width>maxW){size-=2;measureCtx.font='900 '+size+'px '+FONT_STACK;}
if(measureCtx.measureText(text).width>maxW){
var cut=-1,best=1e9;
for(var i=2;i<text.length-1;i++){
if('にをへでがはのと'.indexOf(text[i])<0)continue;
var w1=measureCtx.measureText(text.slice(0,i+1)).width;
var w2=measureCtx.measureText(text.slice(i+1)).width;
var score=Math.max(w1,w2);
if(score<best){best=score;cut=i+1;}
}
if(cut>0){elm.innerHTML='';elm.appendChild(document.createTextNode(text.slice(0,cut)));elm.appendChild(document.createElement('br'));elm.appendChild(document.createTextNode(text.slice(cut)));elm.classList.add('two');}
}
elm.style.fontSize=size+'px';
while(size>min&&elm.scrollWidth>maxW+8){size-=2;elm.style.fontSize=size+'px';}
return size;
}
function plateMetrics(){
var w=document.documentElement.clientWidth;
if(w>=760)return{maxW:760*.9-36,base:72,min:44};
if(w<360)return{maxW:290*.9-20,base:40,min:30};
return{maxW:356*.9-24,base:48,min:36};
}

function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
function pickParts(){
if(state.force&&state.force.parts)return state.force.parts.slice();
return REELS.map(function(list){return list[Math.floor(Math.random()*list.length)];});
}
function claimToday(){
try{
var d=new Date(),key='yogen2027-today',today=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
if(localStorage.getItem(key)===today)return false;
localStorage.setItem(key,today);return true;
}catch(e){return false;}
}
function shake(level){
var cls='shake'+level,ms=level===3?460:level===2?360:210;
document.body.classList.remove('shake1','shake2','shake3');void document.body.offsetWidth;
document.body.classList.add(cls);
setTimeout(function(){document.body.classList.remove(cls);},ms);
}
function flash(){
el.flash.classList.remove('go');void el.flash.offsetWidth;el.flash.classList.add('go');
}
function crackFx(big){
el.crack.classList.add('go');sound.play('se_crack.v2',.95);
setTimeout(function(){el.crack.classList.remove('go');},big?750:420);
}
async function spinPlate(idx,parts,plan,opts){
opts=opts||{};
el.counter.textContent=(idx+1)+' / 3';
el.plateWrap.className='plate-wrap enter';
el.plate.className='plate spinning';
setAura(plan[idx],idx===2?1.25:1.0);
await sleep(30);el.plateWrap.className='plate-wrap';
var spinSe=sound.play('se_spin.v2',.6,true);
if(idx===2){sound.play('se_roll.v2',.85,true);sound.setBgm('hot',.62,1.07);}
state.spinning=true;state.stopPressed=false;state.transitioning=false;
state.spinStart=performance.now();
el.tapHint.hidden=false;
var promoted=false,confirmed=false;
function tickWord(){
var word=REELS[idx][Math.floor(Math.random()*REELS[idx].length)];
var m=plateMetrics();fitWord(el.plateWord,word,m.maxW,m.base,m.min);
}
async function spinFor(ms,interval){
var end=performance.now()+ms;
while(performance.now()<end){tickWord();await sleep(interval||64);}
}
async function doPromote(){
promoted=true;crackFx(false);
await spinFor(300);sound.play('se_shatter.v2',1);
setAura(opts.promoteTo,1.45);
sound.play('se_shakin.v2',.95);
}
async function doConfirm(){
confirmed=true;
document.body.dataset.rarity='dark';
await spinFor(300,90);
crackFx(true);sound.play('se_shatter.v2',1);
if(scene){scene.setRays(true);scene.burst(0xffd94d,160);}
setAura('rainbow',1.6);
el.gekiatsu.hidden=false;el.gekiatsu.classList.remove('go');void el.gekiatsu.offsetWidth;
el.gekiatsu.classList.add('go');sound.play('se_shakin.v2',1);
await spinFor(620,80);
el.gekiatsu.hidden=true;
}
/* タップするまで回り続ける。自動では止めない。 */
var t0=performance.now();
while(true){
var elapsed=performance.now()-t0;
tickWord();
if(opts.promote&&!promoted&&elapsed>1600)await doPromote();
if(state.stopPressed&&performance.now()-t0>=400)break;
var slow=opts.slow&&elapsed<600;
await sleep(slow?150:64);
}
el.tapHint.hidden=true;
/* タップで止めた場合も、昇格・確定は止まる直前に必ず入れる */
if(opts.promote&&!promoted)await doPromote();
if(opts.confirm&&!confirmed)await doConfirm();
state.spinning=false;state.transitioning=true;
el.tapHint.hidden=true;
if(spinSe)sound.stop('se_spin.v2');
sound.stop('se_roll.v2');
var m2=plateMetrics();fitWord(el.plateWord,parts[idx],m2.maxW,m2.base,m2.min);
el.plate.className='plate stopped';
sound.play('se_stop.v2',1);
shake(idx===2?2:1);flash();
if(scene)scene.burst(state.rarity==='dark'?0x5a3d8a:state.rarity==='gray'?0x8fa3b8:state.rarity==='white'?0xffffff:0xe8be46,
state.rarity==='rainbow'?70:state.rarity==='gold'?45:22);
if(idx===2&&state.rarity==='dark'){
setAura('dark',1.3);
document.body.classList.add('mono');
setTimeout(function(){document.body.classList.remove('mono');},700);
}
if(idx===2&&state.rarity==='gray'){
document.body.classList.add('dim');
setTimeout(function(){document.body.classList.remove('dim');},300);
}
try{if(navigator.vibrate)navigator.vibrate(idx===2?40:20);}catch(e){}
}
function cutinFx(){
el.cutin.classList.remove('go');void el.cutin.offsetWidth;
el.cutin.classList.add('go');
setTimeout(function(){el.cutin.classList.remove('go');},1000);
}
async function draw(){
if(state.drawing)return;
state.drawing=true;state.stopPressed=false;state.transitioning=true;
var parts=pickParts();
var outcome=buildOutcome(parts[0],parts[1],parts[2]);
state.parts=parts;state.outcome=outcome;state.today=claimToday();
var rarity=rarityOf(outcome);state.rarity=rarity;
/* レア度の煽りは運勢と矛盾させない。虹は大吉のみ、金は大吉か吉のみ。
   凶・大凶は白か青で煽り、最後に暗転で落とす（大凶の20%だけ金のガセ）。 */
var plan,promote=false,promoteTo=null,confirm=false;
state.gase=false;
if(rarity==='rainbow'){
plan=['white','gold','gold'];promoteTo='rainbow';
promote=(state.force&&state.force.promote)||Math.random()<.2;
confirm=(state.force&&state.force.confirm)||Math.random()<.4;
}else if(rarity==='gold'){
plan=['white','blue','blue'];promoteTo='gold';
promote=(state.force&&state.force.promote)||Math.random()<.2;
}else if(rarity==='gray'){
plan=['white','blue','gray'];
}else if(rarity==='dark'){
if(Math.random()<.2){state.gase=true;plan=['white','gold','gold'];}
else plan=['white','blue','dark'];
}else{
plan=['white','white','white'];
}
setScreen('draw');
setMood('expect');
if(scene)scene.setPose('draw');
el.doon.hidden=true;el.plateWrap.hidden=false;el.counter.hidden=false;
sound.play('se_tap.v2',.9);
sound.setBgm('hot',.5,1);
await sleep(200);
var showMs=600,switchMs=200;
await spinPlate(0,parts,plan,{});
await sleep(showMs);
el.plateWrap.className='plate-wrap leave';await sleep(switchMs);
await spinPlate(1,parts,plan,{});
await sleep(showMs);
el.plateWrap.className='plate-wrap leave';await sleep(switchMs);
await spinPlate(2,parts,plan,{promote:promote,promoteTo:promoteTo,confirm:confirm,
slow:rarity==='rainbow'||rarity==='gold'||state.gase});
if(scene)scene.setRays(false);
setAura(rarity,1.35);
if(rarity==='rainbow'||rarity==='gold')cutinFx();
await sleep(350);
el.plateWrap.hidden=true;el.counter.hidden=true;
el.doon.hidden=false;
el.doonLines.innerHTML='';
var w=document.documentElement.clientWidth,base=w>=760?56:(w<360?30:36),min=26,maxW=Math.min(w-24,760)-44;
parts.forEach(function(p){
var d=document.createElement('div');fitWord(d,p,maxW,base,min);el.doonLines.appendChild(d);
});
el.doonLines.style.borderColor=rarity==='white'?'#fff':rarity==='blue'?'#3a7bd5':rarity==='dark'?'#4a3566':rarity==='gray'?'#5b7186':'#E8BE46';
setMood(moodFor(outcome));
if(scene){scene.setPose('doon');scene.burst(rarity==='dark'?0x5a3d8a:rarity==='gray'?0x8fa3b8:rarity==='white'?0xffffff:0xe8be46,
rarity==='rainbow'?160:rarity==='gold'?90:40);}
sound.play('se_doon.v2',1);
if(rarity==='rainbow')setTimeout(function(){sound.play('se_fanfare.v2',1);},260);
else if(rarity==='dark')setTimeout(function(){sound.play('se_mokugyo.v2',.95);},260);
else if(rarity==='gray')setTimeout(function(){sound.play('se_doon.v2',.55);},240);
else if(rarity==='gold')setTimeout(function(){sound.play('se_shakin.v2',.95);},200);
else setTimeout(function(){sound.play('se_kira.v2',.9);},200);
shake(3);flash();
if(rarity==='dark'){document.body.classList.add('mono');setTimeout(function(){document.body.classList.remove('mono');},900);}
await sleep(750);
finishDraw();
}
function setScreen(name){
state.screen=name;document.body.dataset.screen=name;
el.draw.hidden=name!=='draw';
el.result.hidden=name!=='result';
}
function finishDraw(){
state.drawing=false;state.transitioning=false;
sound.setBgm('normal',.5,1);
if(scene){scene.setAura('none',0);scene.setRays(false);scene.setPose('result');}
showResult(state.outcome,state.parts);
setScreen('result');
window.scrollTo(0,0);
}
el.drawBtn.addEventListener('click',draw);
el.againBtn.addEventListener('click',function(){revokeCard();draw();});
function requestStop(){
if(state.screen!=='draw'||!state.spinning||state.stopPressed||state.transitioning)return;
if(performance.now()-state.spinStart<400)return;
state.stopPressed=true;
}
el.main.addEventListener('pointerdown',function(){requestStop();});
document.addEventListener('keydown',function(e){
if(e.code==='Space'&&state.screen==='draw'){e.preventDefault();requestStop();}
});

function starsFor(o){
var h=0,s=o.sentence;
for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;
function pick(n){h=(h*1103515245+12345)>>>0;return h%n;}
var range={jackpot:[4,2],good:[3,2],none:[2,2],kyo:[1,2],bad:[1,1]}[o.fx];
return [0,1,2].map(function(){return range[0]+pick(range[1]);});
}
var STAR_LABELS=['金運','勝負運','損切り運'];
function showResult(o,parts){
el.rank.textContent=o.rank;
el.rank.className='stamp'+(o.fx==='jackpot'?' gold':o.fx==='bad'?' dark':o.fx==='kyo'?' kyo':'');
el.todayBadge.hidden=!state.today;
el.rSentence.className='r-sentence '+state.rarity;
el.rSentence.innerHTML='';
var w=document.documentElement.clientWidth,base=w>=760?48:(w<360?30:34),maxW=Math.min(w,640)-64;
parts.forEach(function(p){
var d=document.createElement('div');fitWord(d,p,maxW,base,26);el.rSentence.appendChild(d);
});
var stars=starsFor(o);
el.rStars.innerHTML=STAR_LABELS.map(function(l,i){
return '<span>'+l+' <b>'+'★'.repeat(stars[i])+'☆'.repeat(5-stars[i])+'</b></span>';
}).join('');
var mood=moodFor(o);
el.rFace.src='img/chara-peek.v2.webp';
el.rFace.className='r-face mood-'+mood;
el.rComment.textContent=o.comment;
refreshShareLink();
setTimeout(function(){prepareCard(o,parts,stars);},80);
}
function refreshShareLink(){
var hasQuote=!!CONFIG.quotePostUrl;
el.shareQuoteBtn.hidden=!hasQuote;
el.shareBtn.className='btn share-plain '+(hasQuote?'sub':'main');
el.shareBtnLabel.textContent=hasQuote?'引用なしでシェア':'Xでシェア';
if(state.outcome){
el.shareQuoteBtn.href=shareQuoteUrl(state.outcome);
el.shareBtn.href=sharePlainUrl(state.outcome);
}
}

var lastCard={blob:null,url:'',outcome:null};
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
var FONT_STACK='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Yu Gothic",sans-serif';
function drawCard(o,parts,stars){
var gold=o.fx==='jackpot';
var c=document.createElement('canvas');c.width=c.height=1080;
var ctx=c.getContext('2d'),W=1080,H=1080;
var GOLD='#e8be46',GOLD_D='#c9a227',INK='#2a1810',PAPER='#fff8ec',RED='#b81d22',RED_D='#7a1218';
var g=ctx.createLinearGradient(0,0,0,H);
if(gold){g.addColorStop(0,'#f7dc8a');g.addColorStop(.55,'#e8be46');g.addColorStop(1,'#b8963c');}
else{g.addColorStop(0,'#8e171c');g.addColorStop(1,'#3d080c');}
ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
ctx.strokeStyle=gold?'rgba(122,18,24,.2)':'rgba(201,162,39,.22)';ctx.lineWidth=3;
for(var i=-1;i<16;i++)for(var j=-1;j<16;j++){
ctx.beginPath();ctx.arc(j*90+(i%2?45:0),i*50,36,Math.PI,0);ctx.stroke();
}
ctx.strokeStyle=gold?'#fff6d8':GOLD;ctx.lineWidth=14;rr(ctx,28,28,W-56,H-56,36);ctx.stroke();
ctx.strokeStyle=gold?RED_D:GOLD_D;ctx.lineWidth=3;rr(ctx,48,48,W-96,H-96,26);ctx.stroke();
var mood=moodFor(o);
if(charaImg&&charaImg.naturalWidth){
var chH=430,chW=chH*charaImg.naturalWidth/charaImg.naturalHeight;
ctx.save();
if(mood==='gloom'||mood==='kyo'){ctx.filter='saturate(.6) brightness(.94)';}
ctx.drawImage(charaImg,56,44,chW,chH);
ctx.restore();
if(mood==='joy'){ctx.font='900 54px '+FONT_STACK;ctx.fillStyle='#ffd94d';ctx.textAlign='left';
ctx.fillText('★',64,110);ctx.fillText('★',330,84);}
if(mood==='gloom'||mood==='kyo'){ctx.font='900 44px '+FONT_STACK;ctx.textAlign='left';
ctx.fillText('💧',330,120);}
}
ctx.textAlign='left';ctx.textBaseline='alphabetic';
ctx.font='700 30px '+FONT_STACK;ctx.fillStyle=gold?RED:GOLD;
ctx.fillText('謹賀新年',430,120);
ctx.font='900 76px '+FONT_STACK;
ctx.lineWidth=10;ctx.strokeStyle=gold?'#fff6d8':'#4a0c10';ctx.fillStyle=gold?RED_D:PAPER;
ctx.strokeText('2027年',426,206);ctx.fillText('2027年',426,206);
ctx.font='900 52px '+FONT_STACK;ctx.fillStyle=gold?RED_D:GOLD;
ctx.strokeText('投資の未来予言',428,282);ctx.fillText('投資の未来予言',428,282);
if(state.today){
ctx.save();ctx.translate(560,348);ctx.rotate(-2*Math.PI/180);
ctx.fillStyle=RED;ctx.strokeStyle=INK;ctx.lineWidth=4;rr(ctx,-120,-28,240,56,28);ctx.fill();ctx.stroke();
ctx.font='900 32px '+FONT_STACK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';
ctx.fillText('本日の予言',0,2);ctx.restore();
}
var px=80,py=470,pw=W-160,ph=452;
ctx.save();ctx.shadowColor='rgba(0,0,0,.28)';ctx.shadowBlur=18;ctx.shadowOffsetY=8;
ctx.fillStyle=PAPER;rr(ctx,px,py,pw,ph,28);ctx.fill();ctx.restore();
ctx.strokeStyle=state.rarity==='blue'?'#3a7bd5':state.rarity==='dark'?'#4a3566':GOLD;
ctx.lineWidth=6;rr(ctx,px,py,pw,ph,28);ctx.stroke();
ctx.save();ctx.translate(px+104,py+88);ctx.rotate(-8*Math.PI/180);ctx.lineWidth=8;
if(gold){ctx.fillStyle='#f0c94d';ctx.strokeStyle=GOLD_D;}
else if(o.fx==='bad'){ctx.fillStyle=PAPER;ctx.strokeStyle='#222';}
else if(o.fx==='kyo'){ctx.fillStyle='#dbe4ee';ctx.strokeStyle='#5b7186';}
else{ctx.fillStyle=PAPER;ctx.strokeStyle=RED;}
rr(ctx,-72,-56,144,112,14);ctx.fill();ctx.stroke();
ctx.font='900 52px '+FONT_STACK;ctx.textAlign='center';ctx.textBaseline='middle';
ctx.fillStyle=o.fx==='bad'?'#222':o.fx==='kyo'?'#3d4f63':RED;ctx.fillText(o.rank,0,3);ctx.restore();
var size=62;ctx.textAlign='center';ctx.textBaseline='alphabetic';
parts.forEach(function(p){
ctx.font='900 '+size+'px '+FONT_STACK;
while(size>36&&ctx.measureText(p).width>pw-220){size-=2;ctx.font='900 '+size+'px '+FONT_STACK;}
});
ctx.font='900 '+size+'px '+FONT_STACK;ctx.fillStyle=INK;
parts.forEach(function(p,i){ctx.fillText(p,W/2+40,py+78+i*(size*1.34));});
ctx.font='800 30px '+FONT_STACK;ctx.fillStyle=INK;
var starText=STAR_LABELS.map(function(l,i){return l+' '+'★'.repeat(stars[i])+'☆'.repeat(5-stars[i]);}).join('　');
ctx.fillText(starText,W/2,py+ph-118);
ctx.font='700 '+(o.comment.length>24?25:29)+'px '+FONT_STACK;
var words=o.comment,lines=[],line='';
for(var k=0;k<words.length;k++){
if(ctx.measureText(line+words[k]).width>pw-110&&line){lines.push(line);line=words[k];}
else line+=words[k];
}
if(line)lines.push(line);
lines.slice(0,2).forEach(function(l,i){ctx.fillText(l,W/2,py+ph-64+i*40);});
ctx.font='800 24px '+FONT_STACK;ctx.fillStyle=gold?RED_D:GOLD;
ctx.fillText(HASHTAG+'　anko-web3jp.github.io/anko-hikaku/yogen-slot-2027',W/2,H-52);
return c;
}
function isIOS(){
var ua=navigator.userAgent||'';
return /iP(hone|ad|od)/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
}
function revokeCard(){
if(lastCard.url)try{URL.revokeObjectURL(lastCard.url);}catch(e){}
lastCard={blob:null,url:'',outcome:null};el.saveBtn.disabled=true;
}
function prepareCard(o,parts,stars){
revokeCard();lastCard.outcome=o;
var canvas=drawCard(o,parts,stars);
var done=function(blob){
if(!blob||lastCard.outcome!==o)return;
lastCard.blob=blob;lastCard.url=URL.createObjectURL(blob);el.saveBtn.disabled=false;
};
if(canvas.toBlob)canvas.toBlob(done,'image/png');
else{
var d=canvas.toDataURL('image/png'),bin=atob(d.split(',')[1]),arr=new Uint8Array(bin.length);
for(var i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
done(new Blob([arr],{type:'image/png'}));
}
}
el.saveBtn.addEventListener('click',function(){
if(!lastCard.blob)return;
if(isIOS()){el.savePreview.src=lastCard.url;el.saveOverlay.hidden=false;return;}
var a=document.createElement('a');a.href=lastCard.url;a.download='yogen-2027.png';
document.body.appendChild(a);a.click();a.remove();
});
el.saveClose.addEventListener('click',function(){el.saveOverlay.hidden=true;el.savePreview.removeAttribute('src');});

loadConfig();
var img=new Image();
img.onload=function(){
charaImg=img;setMood('normal');
el.loader.classList.add('done');
};
img.onerror=function(){el.loader.classList.add('done');document.body.classList.add('no-gl');};
img.src='img/chara-peek.v2.webp';
function webglOK(){
try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')));}
catch(e){return false;}
}
if(webglOK()){
import('./scene.v4.js').then(function(mod){
scene=mod.createScene(el.gl);
scene.setMood(currentMood);scene.setPose('start');
scene.onSlow(function(){if(scene)scene.setLite(true);});
}).catch(function(){sceneFailed=true;document.body.classList.add('no-gl');});
}else document.body.classList.add('no-gl');
setTimeout(function(){el.loader.classList.add('done');},900);

if(/[?&]debug=1/.test(location.search)){
el.debugPanel.hidden=false;
var FORCE={
jackpot:['大発会の日に','ナンピンを重ね','億り人になる'],
good:['正月早々に','オルカンを積み立て','大儲けする'],
none:['夏頃に','損切りをし','プラマイゼロ'],
kyo:['来週に','FXでスキャルし','嫁にバレる'],
bad:['大発会の日に','大暴落に巻き込まれ','含み損が年収を超える']
};
el.debugPanel.addEventListener('click',function(e){
var k=e.target&&e.target.dataset?e.target.dataset.force:null;
if(!k)return;
if(k==='promote')state.force={parts:FORCE.good,promote:true};
else if(k==='confirm')state.force={parts:FORCE.jackpot,confirm:true};
else state.force={parts:FORCE[k]};
draw();
state.force=null;
});
}
