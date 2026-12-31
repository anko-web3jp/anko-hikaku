var SITE_URL = 'https://anko-web3jp.github.io/anko-hikaku/yogen-slot-2027/';
var HASHTAG = '#投資予言スロット';

var REELS = [
['2027年中に', '夏頃に', '春頃に', '秋頃に', '冬頃に', '近いうちに',
'正月早々に', '大発会の日に', 'お年玉をもらった日に', '来週に', '月曜の朝に', 'ボーナス支給日に', '年末ギリギリに',
'明日', '明後日', '今日の午後に', '3日後に', '1月中に', '来月に', '大晦日の夜に', '元日の朝に'],
['大暴落に巻き込まれ', '大暴騰に巻き込まれ', 'ノーポジのまま', '損切りをし',
'レバレッジをかけ', 'ビットコインに全ブッパし', '新NISAで全力買いし', 'お年玉を全額つぎ込み', 'ナンピンを重ね',
'キオクシアに全力で乗り', 'エヌビディアに全力で乗り', 'ソフトバンクGに張り',
'レーザーテックに張り', 'フジクラに飛び乗り', 'テスラに全張り'],
['大損する', '大儲けする', 'プラマイゼロ', '億り人になる', '寝れなくなる', '含み損を抱える', '家族に怒られる',
'虚無になる', '死にたくなる', '口座を見なくなる', '白目をむく', '魂が抜ける',
'大統領になる', 'イーロン・マスクを超える', '宇宙に行く', '伝説になる', '猫になる']
];
var STOCKS = ['キオクシアに全力で乗り', 'エヌビディアに全力で乗り', 'ソフトバンクGに張り',
'レーザーテックに張り', 'フジクラに飛び乗り', 'テスラに全張り'];
var NEGATIVE = ['虚無になる', '死にたくなる', '口座を見なくなる', '白目をむく', '魂が抜ける'];
var ABSURD = ['大統領になる', 'イーロン・マスクを超える', '宇宙に行く', '伝説になる', '猫になる'];

var SPIN_SPEEDS = [14.5, 17.2, 15.8];
var CELL = 64;
var WINDOW_H = CELL * 2;
var ROWS = 7;

function has(list, v) { return list.indexOf(v) !== -1; }

function buildOutcome(a, b, c) {
var sentence = a + b + c;
var comment = '予言は予言。信じるも、忘れて寝るも、あんた次第。';
var fx = 'none';
function set(cm, f) { comment = cm; fx = f; }
var risky = ['レバレッジをかけ', 'ビットコインに全ブッパし', 'お年玉を全額つぎ込み', 'ナンピンを重ね', '新NISAで全力買いし'].concat(STOCKS);
var hang = ['レバレッジをかけ', 'ビットコインに全ブッパし', '大暴落に巻き込まれ', '大暴騰に巻き込まれ', 'ナンピンを重ね'].concat(STOCKS);

if (b === '大暴騰に巻き込まれ' && (c === '大儲けする' || c === '億り人になる')) set('上げに乗れた世界線。口座、今日のうちに見れ。', 'jackpot');
else if (b === 'ビットコインに全ブッパし' && c === '億り人になる') set('全ブッパが正解になる世界線、来たか…！', 'jackpot');
else if (b === 'レバレッジをかけ' && c === '億り人になる') set('レバ一発逆転の未来。心臓は持つか。', 'jackpot');
else if (b === '大暴落に巻き込まれ' && c === '億り人になる') set('暴落で仕込んだ民の勝利。逆張りが神になる日。', 'jackpot');
else if (b === 'お年玉を全額つぎ込み' && (c === '億り人になる' || c === '大儲けする')) set('お年玉が化けた。親戚に感謝しとけ。', 'jackpot');
else if (b === '新NISAで全力買いし' && c === '億り人になる') set('非課税で億。税務署も泣いてる。', 'jackpot');
else if (b === '大暴落に巻き込まれ' && c === '大損する') set('含み損が友達になる未来だ。チャートは見るな。', 'bad');
else if (b === 'レバレッジをかけ' && c === '大損する') set('レバは刃。今回は刃の方が勝った。', 'bad');
else if (b === 'ビットコインに全ブッパし' && c === '大損する') set('全ブッパの末路…布団が待ち受けてる。', 'bad');
else if (b === 'お年玉を全額つぎ込み' && c === '大損する') set('お年玉、溶ける。来年もらうまで耐えろ。', 'bad');
else if (b === 'ナンピンを重ね' && c === '大損する') set('ナンピン地獄の完成。平均単価だけが下がる。', 'bad');
else if (b === '新NISAで全力買いし' && c === '大損する') set('新NISAで全力はロマンがすぎる。長期だ、長期。', 'bad');
else if (c === '寝れなくなる' && has(hang, b)) set('チャートが頭から離れない夜が始まる。', 'bad');
else if (b === 'キオクシアに全力で乗り' && (c === '億り人になる' || c === '大儲けする')) set('メモリで逆転する世界線。夢は夢として、祈れ。', 'jackpot');
else if (b === 'エヌビディアに全力で乗り' && (c === '億り人になる' || c === '大儲けする')) set('GPUに賭けて勝つ未来。自慢していい日だ。ただし過程の血圧は知らん。', 'jackpot');
else if (b === 'ソフトバンクGに張り' && (c === '億り人になる' || c === '大儲けする')) set('大きく張って大きく勝つ世界線。心臓は持つか。', 'jackpot');
else if (b === 'レーザーテックに張り' && (c === '億り人になる' || c === '大儲けする')) set('半導体装置に張った民の勝利。逆張りが神になる日、かも。', 'jackpot');
else if (b === 'フジクラに飛び乗り' && (c === '億り人になる' || c === '大儲けする')) set('飛び乗りが正解になる世界線、来たか…！', 'jackpot');
else if (b === 'テスラに全張り' && (c === '億り人になる' || c === '大儲けする')) set('全張りが当たる夜。時差を越えて口座を見れ。', 'jackpot');
else if (b === 'キオクシアに全力で乗り' && c === '大損する') set('全力で乗った先が大損。メモリはメモリ、結果は結果だ。', 'bad');
else if (b === 'エヌビディアに全力で乗り' && c === '大損する') set('全力で乗った末路…布団が待ち受けてる。', 'bad');
else if (b === 'ソフトバンクGに張り' && c === '大損する') set('大きく張った分、物語も大きくなる。今日はチャートを閉じろ。', 'bad');
else if (b === 'レーザーテックに張り' && c === '大損する') set('装置株あるあるの急変。深呼吸して、飯を食え。', 'bad');
else if (b === 'フジクラに飛び乗り' && c === '大損する') set('飛び乗って高値掴みした未来。あるあるすぎる。', 'bad');
else if (b === 'テスラに全張り' && c === '大損する') set('夜間も動く市場に全張りしてやられた日。時差が味方しなかった。', 'bad');
else if (b === 'キオクシアに全力で乗り' && c === '含み損を抱える') set('全力の先に含み損。握力だけが試される。', 'none');
else if (b === 'エヌビディアに全力で乗り' && c === '含み損を抱える') set('乗ったはいいが含み損。塩漬けの始まりかもな。', 'none');
else if (has(STOCKS, b) && c === 'プラマイゼロ') set('流行りに乗ったのにプラマイゼロ。手数料だけが友達だ。', 'none');
else if (has(STOCKS, b) && c === '家族に怒られる') set('流行り株の話、家庭では好かれない。まず正座しろ。', 'bad');
else if (b === 'テスラに全張り' && c === 'イーロン・マスクを超える') set('全張りした先で超える。筋は通ってる、たぶん。', 'jackpot');
else if (b === 'ノーポジのまま' && c === '大統領になる') set('ノーポジなのに大統領。宝くじか、別の世界線だ。', 'jackpot');
else if (b === 'ノーポジのまま' && c === '猫になる') set('何もしてないのに猫。これが一番わからない。', 'none');
else if (b === 'ビットコインに全ブッパし' && c === '宇宙に行く') set('全ブッパの先が宇宙。理屈より先に出発だ。', 'jackpot');
else if (b === 'エヌビディアに全力で乗り' && c === '伝説になる') set('全力で乗った先が伝説。語り継がれていい。', 'jackpot');
else if (b === 'ノーポジのまま' && c === 'プラマイゼロ') set('何もしてないのにプラマイゼロ。それが一番の勝ち筋。', 'good');
else if (b === 'ノーポジのまま' && c === '億り人になる') set('ノーポジなのに億り人？宝くじか相続か、どっちだ。', 'good');
else if (b === 'ノーポジのまま' && c === '大儲けする') set('ノーポジで大儲け。現金が現金のまま増えた奇跡。', 'good');
else if (b === 'ノーポジのまま' && c === '大損する') set('ノーポジなのに大損。機会損失という名の傷だ。', 'none');
else if (b === 'ノーポジのまま' && c === '含み損を抱える') set('ポジションないのに含み損。矛盾してるのに分かる。', 'none');
else if (b === '損切りをし' && c === '大儲けする') set('損切りしたのに大儲け。その後買い直した世界線。', 'good');
else if (b === '損切りをし' && c === 'プラマイゼロ') set('損切りしてプラマイゼロ。防御は最大の攻撃。', 'none');
else if (b === '損切りをし' && c === '大損する') set('損切りしたのに大損。早かったのか、遅かったのか。', 'bad');
else if (b === '大暴騰に巻き込まれ' && c === 'プラマイゼロ') set('大暴騰なのにプラマイゼロ。利確が早すぎた口だ。', 'none');
else if (b === '大暴落に巻き込まれ' && c === 'プラマイゼロ') set('大暴落をプラマイゼロで乗り切る。守りの神。', 'good');
else if (b === '大暴騰に巻き込まれ' && c === '大損する') set('上げに飛び乗って高値掴みした未来。あるあるすぎる。', 'bad');
else if (c === '家族に怒られる') set('家族会議は避けられない。まず正座しろ。', 'bad');
else if (c === '含み損を抱える') set('塩漬けの始まり。握力だけが試される。', 'none');
else if (c === '虚無になる') set('損益の先に虚無。いったん画面を閉じて、水を飲め。', 'bad');
else if (c === '死にたくなる') set('予言はネタだ。スマホ置いて、今日は飯を食って寝ろ。', 'bad');
else if (c === '口座を見なくなる') set('見ないことは、ある種の防御。ただし放置しすぎにも注意だ。', 'none');
else if (c === '白目をむく') set('値動きに白目。深呼吸して、椅子から降りろ。', 'bad');
else if (c === '魂が抜ける') set('魂、チャートに置いてきたな。お茶一杯で回収せよ。', 'bad');
else if (c === '大統領になる') set('投資の先に大統領。過程は誰も説明できない。', 'jackpot');
else if (c === 'イーロン・マスクを超える') set('超えた先は知らん。ロケット代は自己負担だ。', 'jackpot');
else if (c === '宇宙に行く') set('損益を超えて宇宙へ。帰りの便は取りつけ。', 'jackpot');
else if (c === '伝説になる') set('損益より先に伝説になった。それが勝ちだ。', 'jackpot');
else if (c === '猫になる') set('なぜ猫。誰も理由を知らない。それが謎だ。', 'none');
else if (c === '大儲けする') set('しれっと勝ってる未来。自慢していい日だ。', 'good');
else if (c === '億り人になる') set('億り人コース。ただし過程の血圧は保証しない。', 'good');
else if (c === '大損する') set('まだ最悪じゃない。もう一回回すのもアリ。', 'none');
else if (c === 'プラマイゼロ') set('増えてない、減ってない。平常運転が勝ち。', 'none');
else if (c === '寝れなくなる') set('夜のチャート確認が日常になる未来。', 'none');

if (a === 'ボーナス支給日に' && (b === 'ビットコインに全ブッパし' || b === 'レバレッジをかけ' || has(STOCKS, b))) {
if (c === '大損する' || c === '寝れなくなる') set('ボーナスが消える未来。手取りを祈れ。', 'bad');
else if (c === '億り人になる' || c === '大儲けする') set('ボーナス全ブッパが正解になる日。家族には後で言え。', 'jackpot');
}
if (a === '月曜の朝に' && c === '寝れなくなる') set('月曜の朝から寝れなくなる。週の始まりがもう終わりだ。', 'bad');
if (a === '大発会の日に' && fx === 'jackpot') comment = '大発会から勝ち確。今年はもう勝ったも同然。';
if (a === '大発会の日に' && fx === 'bad') comment = '大発会でやらかす伝統芸。今年の運を使い切った。';
if (a === '正月早々に' && has(risky, b) && fx === 'bad') comment = '正月早々やらかした。まだ市場は休みのはずだが…。';
if (a === 'お年玉をもらった日に' && fx !== 'jackpot' && fx !== 'good' && b !== 'お年玉を全額つぎ込み') comment = 'お年玉の日から投資する大人、将来有望。結果は別として。';
if (a === '年末ギリギリに' && fx === 'bad') comment = '年末ギリギリの駆け込み損。来年に持ち越すな、忘れろ。';
if (a === '年末ギリギリに' && fx === 'jackpot') comment = '年末ギリギリで逆転。締めが良ければ全部良し。';
if (has(NEGATIVE, c) && has(hang, b)) {
if (c === '死にたくなる') set('予言はネタだ。チャートは閉じて、今日はもう寝ろ。', 'bad');
else if (c === '虚無になる') set('張りすぎた末の虚無。画面を閉じて、水を飲め。', 'bad');
else if (c === '白目をむく') set('張りすぎて白目。椅子から降りて、深呼吸だ。', 'bad');
else if (c === '魂が抜ける') set('張った分だけ魂が抜ける。お茶で回収せよ。', 'bad');
else if (c === '口座を見なくなる') set('見ない勇気が出る未来。時にはそれが防御だ。', 'none');
}
if ((a === '明日' || a === '今日の午後に') && fx === 'bad' && !has(ABSURD, c)) comment = 'もう目の前の話だ。今日は深呼吸から入れ。';
if ((a === '明日' || a === '今日の午後に') && fx === 'jackpot' && !has(ABSURD, c)) comment = 'もう目の前の勝ち。口座、今日のうちに見れ。';
if (a === '明後日' && fx === 'bad' && !has(ABSURD, c)) comment = '明後日までの話。まだ一日ある、深呼吸しろ。';
if (a === '大晦日の夜に' && fx === 'bad' && !has(ABSURD, c)) comment = '大晦日の夜にやらかす。年越しそばより先にチャートを閉じろ。';
if (a === '大晦日の夜に' && fx === 'jackpot' && !has(ABSURD, c)) comment = '大晦日の夜に逆転。年が変わる前に勝ち確だ。';
if (a === '元日の朝に' && fx === 'bad' && !has(ABSURD, c)) comment = '元日の朝からこれか。まずはおせちを食え。';
if (a === '元日の朝に' && fx === 'jackpot' && !has(ABSURD, c)) comment = '元日の朝から勝ち。おせちより先に口座を見れ。';
if (a === '3日後に' && fx === 'bad' && !has(ABSURD, c)) comment = '3日後の話。まだ余裕があるうちに、心の準備だけはしろ。';

var rank = { jackpot: '大吉', good: '吉', none: '末吉', bad: '大凶' }[fx];
return { sentence: sentence, comment: comment, fx: fx, rank: rank, ending: c };
}

var SHARE_LINE = {
jackpot: '激アツ予言きた！！🔥',
good: 'これは悪くない未来！',
none: 'まぁ、そんなもんよね',
bad: '布団かぶって寝る…'
};

/* シェア文（改訂版）: 告知ポストを引用する形。
config.json の quotePostUrl が入っていれば文末にそのURL（Xで引用表示）、サイトURLは外す。
空・読み込み失敗時は従来通りサイトURL入り。 */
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
return ['🎍2027年の投資の未来予言🎍', '「' + o.sentence + '」【' + o.rank + '】', SHARE_LINE[o.fx], HASHTAG];
}
function shareTextQuote(o) {
var lines = shareLines(o);
if (CONFIG.quotePostUrl) lines.push(CONFIG.quotePostUrl);
return lines.join('\n');
}
function shareTextPlain(o) {
var lines = shareLines(o);
if (SITE_URL) lines.push(SITE_URL);
return lines.join('\n');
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
['app','main','gl','charaDom','aura','loader','draw','counter','plateWrap','plate','plateWord','doon','doonLines','result','rank','todayBadge','rSentence','rStars','rFace','rComment','saveBtn','shareQuoteBtn','shareBtn','shareBtnLabel','againBtn','drawBtn','stopBtn','soundBtn','soundIconOff','soundIconOn','crack','flash','saveOverlay','savePreview','saveClose','debugPanel'].forEach(function(id){el[id]=$(id);});
var state={screen:'start',outcome:null,parts:null,today:false,force:null,spinning:false,stopPressed:false,drawing:false,rarity:'white'};
var scene=null,sceneFailed=false;

var MOODS=['normal','expect','joy','gloom','absurd','doya'];
var moodCanvas={},moodUrl={},moodSnap={},snapImg={},charaImg=null;
function makeMoods(img){
MOODS.forEach(function(m){
var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
var x=c.getContext('2d');x.drawImage(img,0,0);
if(m!=='normal')drawFace(x,m,c.width/320);
moodCanvas[m]=c;
if(scene)scene.setCharaCanvas(m,c);
});
}
function drawFace(x,m,s){
x.save();x.scale(s,s);
x.fillStyle='#fdf3e3';
[[122,206,30,34],[198,206,30,34]].forEach(function(e){x.beginPath();x.ellipse(e[0],e[1],e[2],e[3],0,0,Math.PI*2);x.fill();});
x.beginPath();x.ellipse(160,248,26,15,0,0,Math.PI*2);x.fill();
x.strokeStyle='#1a0f0a';x.fillStyle='#1a0f0a';x.lineWidth=6;x.lineCap='round';
var L=122,R=198,Y=206;
function dot(cx){x.beginPath();x.arc(cx,Y,7,0,Math.PI*2);x.fill();}
function arcEye(cx,up){x.beginPath();x.arc(cx,Y+(up?8:-4),17,Math.PI*(up?1.08:.12),Math.PI*(up?1.92:.88));x.stroke();}
function yen(cx){x.font='900 44px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('¥',cx,Y+2);}
function white(cx){x.fillStyle='#fff';x.beginPath();x.ellipse(cx,Y,19,23,0,0,Math.PI*2);x.fill();x.stroke();x.fillStyle='#1a0f0a';dot(cx);}
function spark(cx){x.beginPath();x.ellipse(cx,Y,17,22,0,0,Math.PI*2);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+6,Y-8,5,0,Math.PI*2);x.fill();x.fillStyle='#1a0f0a';}
if(m==='expect'){spark(L);spark(R);}
else if(m==='joy'){yen(L);yen(R);}
else if(m==='gloom'){white(L);white(R);}
else if(m==='absurd'){dot(L);dot(R);}
else if(m==='doya'){arcEye(L,false);arcEye(R,false);}
x.lineWidth=5;
if(m==='expect'||m==='joy'){x.beginPath();x.moveTo(L-18,Y-42);x.quadraticCurveTo(L,Y-54,L+18,Y-42);x.moveTo(R-18,Y-42);x.quadraticCurveTo(R,Y-54,R+18,Y-42);x.stroke();}
if(m==='gloom'){x.beginPath();x.moveTo(L-18,Y-34);x.lineTo(L+16,Y-46);x.moveTo(R+18,Y-34);x.lineTo(R-16,Y-46);x.stroke();}
if(m==='doya'){x.beginPath();x.moveTo(L-18,Y-40);x.lineTo(L+18,Y-34);x.moveTo(R-18,Y-34);x.lineTo(R+18,Y-40);x.stroke();}
x.lineWidth=5;x.beginPath();
if(m==='expect')x.arc(160,240,13,Math.PI*.1,Math.PI*.9);
else if(m==='joy')x.arc(160,236,19,Math.PI*.05,Math.PI*.95);
else if(m==='gloom')x.arc(160,262,15,Math.PI*1.15,Math.PI*1.85);
else if(m==='absurd'){x.arc(160,248,10,0,Math.PI*2);}
else if(m==='doya'){x.moveTo(142,246);x.quadraticCurveTo(166,258,182,240);}
x.stroke();
if(m==='joy'){x.fillStyle='#8e3b3b';x.beginPath();x.ellipse(160,250,16,10,0,0,Math.PI);x.fill();}
if(m==='gloom'||m==='absurd'){
x.fillStyle='#7ec8e3';x.strokeStyle='#2a1810';x.lineWidth=3;
[[66,168],[252,158]].forEach(function(p){x.beginPath();x.moveTo(p[0],p[1]-16);x.quadraticCurveTo(p[0]+13,p[1]+8,p[0],p[1]+14);x.quadraticCurveTo(p[0]-13,p[1]+8,p[0],p[1]-16);x.fill();x.stroke();});
}
if(m==='absurd'){x.fillStyle='#b81d22';x.font='900 52px sans-serif';x.textAlign='center';x.fillText('!',272,120);}
if(m==='joy'){x.fillStyle='#e8be46';x.font='900 40px sans-serif';x.textAlign='center';x.fillText('★',52,120);x.fillText('★',272,96);}
x.restore();
}
function moodFor(o){
if(has(ABSURD,o.ending)&&o.fx!=='jackpot')return 'absurd';
return {jackpot:'joy',good:'doya',none:'normal',bad:'gloom'}[o.fx];
}
function moodURL(m){
if(!moodUrl[m]&&moodCanvas[m])moodUrl[m]=moodCanvas[m].toDataURL('image/png');
return moodUrl[m];
}
function setMood(m){
if(scene)scene.setMood(m);
if(document.body.classList.contains('no-gl')&&moodURL(m))el.charaDom.src=moodUrl[m];
}

var sound={on:false,bgm:null,cache:{},
file:function(n){return 'sound/'+n+(n.indexOf('.v')>=0?'':'.v1')+'.mp3';},
play:function(n,vol,loop){
if(!this.on)return null;
try{
var a=this.cache[n];
if(!a){a=new Audio(this.file(n));a.preload='auto';a.addEventListener('error',function(){});this.cache[n]=a;}
a.loop=!!loop;a.volume=vol==null?.9:vol;
if(!loop){try{a.currentTime=0;}catch(e){}}
var p=a.play();if(p&&p.catch)p.catch(function(){});
return a;
}catch(e){return null;}
},
stop:function(n){var a=this.cache[n];if(a){try{a.pause();a.currentTime=0;}catch(e){}}},
setOn:function(v){
this.on=v;
el.soundBtn.setAttribute('aria-pressed',v?'true':'false');
el.soundIconOff.hidden=v;el.soundIconOn.hidden=!v;
if(v)this.play('bgm_newyear.v2',.45,true);
else{this.stop('bgm_newyear.v2');Object.keys(this.cache).forEach(function(k){sound.stop(k);});}
}
};
el.soundBtn.addEventListener('click',function(){sound.setOn(!sound.on);});

var RARITY_RANK={white:0,blue:1,gold:2,rainbow:3,dark:-1};
var AURA_CSS={white:'rgba(255,255,255,.8)',blue:'rgba(74,144,226,.85)',gold:'rgba(232,190,70,.9)',rainbow:'rgba(255,217,77,.95)',dark:'rgba(90,61,138,.9)'};
function rarityOf(o){
if(o.fx==='jackpot')return 'rainbow';
if(o.fx==='bad')return 'dark';
if(has(ABSURD,o.ending))return 'gold';
if(o.fx==='good')return 'blue';
return 'white';
}
function reachableMax(parts,revealed){
var best='white';
for(var i=0;i<REELS[0].length;i++)for(var j=0;j<REELS[1].length;j++)for(var k=0;k<REELS[2].length;k++){
var p=[REELS[0][i],REELS[1][j],REELS[2][k]],ok=true;
for(var r=0;r<revealed;r++)if(p[r]!==parts[r])ok=false;
if(!ok)continue;
var rar=rarityOf(buildOutcome(p[0],p[1],p[2]));
if(RARITY_RANK[rar]>RARITY_RANK[best])best=rar;
}
return best;
}
function setAura(key,intensity){
el.aura.style.setProperty('--aura',AURA_CSS[key]||AURA_CSS.white);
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
var cut=-1;
for(var i=2;i<text.length-1;i++){if('にをへでがはのと'.indexOf(text[i])>=0)cut=i+1;}
if(cut>0){elm.innerHTML='';elm.appendChild(document.createTextNode(text.slice(0,cut)));elm.appendChild(document.createElement('br'));elm.appendChild(document.createTextNode(text.slice(cut)));elm.classList.add('two');}
}
elm.style.fontSize=size+'px';
while(size>min&&elm.scrollWidth>maxW+24){size-=2;elm.style.fontSize=size+'px';}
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
function shake(hard){
document.body.classList.remove('shake','shake-hard');void document.body.offsetWidth;
document.body.classList.add(hard?'shake-hard':'shake');
setTimeout(function(){document.body.classList.remove('shake','shake-hard');},hard?280:180);
}
function flash(){
el.flash.classList.remove('go');void el.flash.offsetWidth;el.flash.classList.add('go');
}
function crackFx(big){
el.crack.classList.add('go');sound.play('se_crack');
setTimeout(function(){el.crack.classList.remove('go');},big?750:420);
}
async function spinPlate(idx,parts,rarityPlan,autoMs,opts){
opts=opts||{};
el.counter.textContent=(idx+1)+' / 3';
el.plateWrap.className='plate-wrap enter';
el.plate.className='plate spinning';
setAura(rarityPlan[idx],idx===2?1.15:.9);
await sleep(30);el.plateWrap.className='plate-wrap';
var spinSe=sound.play('se_spin',.55,true);
if(idx===2)sound.play('se_roll',.8,true);
state.spinning=true;state.stopPressed=false;
el.stopBtn.hidden=false;el.stopBtn.disabled=false;
var promoted=false,confirmed=false;
function tickWord(){
var word=REELS[idx][Math.floor(Math.random()*REELS[idx].length)];
var m=plateMetrics();fitWord(el.plateWord,word,m.maxW,m.base,m.min);
}
async function spinFor(ms){
var end=performance.now()+ms;
while(performance.now()<end){tickWord();await sleep(64);}
}
async function doPromote(){
promoted=true;crackFx(false);
await spinFor(300);sound.play('se_shatter');setAura(rarityPlan[2],1.3);
if(rarityPlan[2]==='gold'||rarityPlan[2]==='rainbow')sound.play('se_shakin',.8);
}
async function doConfirm(){
confirmed=true;crackFx(true);sound.play('se_shatter');
if(scene){scene.setRays(true);scene.burst(0xffd94d,140);}
setAura('rainbow',1.5);
await spinFor(650);
}
var t0=performance.now();
while(true){
var elapsed=performance.now()-t0;
tickWord();
if(opts.promote&&!promoted&&elapsed>1400)await doPromote();
if(opts.confirm&&!confirmed&&elapsed>autoMs-700)await doConfirm();
elapsed=performance.now()-t0;
if(state.stopPressed&&elapsed>=400)break;
if(elapsed>=autoMs)break;
await sleep(64);
}
/* 自分で止めた場合も、昇格・確定演出は止まる直前に必ず入れる */
if(opts.promote&&!promoted)await doPromote();
if(opts.confirm&&!confirmed)await doConfirm();
state.spinning=false;
el.stopBtn.hidden=true;
if(spinSe)sound.stop('se_spin');
sound.stop('se_roll');
var m2=plateMetrics();fitWord(el.plateWord,parts[idx],m2.maxW,m2.base,m2.min);
el.plate.className='plate stopped';
sound.play('se_stop');
shake(idx===2);flash();
if(state.rarity==='dark'&&idx===2){
document.body.classList.add('mono');
setTimeout(function(){document.body.classList.remove('mono');},650);
}
try{if(navigator.vibrate)navigator.vibrate(idx===2?35:18);}catch(e){}
}
async function draw(){
if(state.drawing)return;
state.drawing=true;state.stopPressed=false;
var parts=pickParts();
var outcome=buildOutcome(parts[0],parts[1],parts[2]);
state.parts=parts;state.outcome=outcome;state.today=claimToday();
var rarity=rarityOf(outcome);state.rarity=rarity;
var cap1=reachableMax(parts,1),cap2=reachableMax(parts,2);
var plan;
if(rarity==='dark')plan=['white','dark','dark'];
else if(rarity==='rainbow')plan=[cap1==='rainbow'?'gold':cap1,'gold','rainbow'];
else if(rarity==='gold')plan=['white',cap2==='white'?'white':'gold','gold'];
else if(rarity==='blue')plan=['white','blue','blue'];
else plan=['white','white','white'];
var promote=false;
if((rarity==='gold'||rarity==='rainbow')&&(state.force&&state.force.promote||Math.random()<.2)){
promote=true;
plan[1]=rarity==='rainbow'?'gold':'blue';
if(rarity==='gold')plan[0]='white';
}
var confirm=rarity==='rainbow'&&((state.force&&state.force.confirm)||Math.random()<.4);
setScreen('draw');
setMood('expect');
if(scene)scene.setPose('draw');
el.doon.hidden=true;el.plateWrap.hidden=false;el.counter.hidden=false;
sound.play('se_tap');
await sleep(200);
var showMs=600,switchMs=200;
await spinPlate(0,parts,plan,3000);
await sleep(showMs);
el.plateWrap.className='plate-wrap leave';await sleep(switchMs);
await spinPlate(1,parts,plan,3000);
await sleep(showMs);
el.plateWrap.className='plate-wrap leave';await sleep(switchMs);
var thirdMs=(rarity==='gold'||rarity==='rainbow')?3600:3000;
await spinPlate(2,parts,plan,thirdMs,{promote:promote,confirm:confirm});
if(scene)scene.setRays(false);
await sleep(300);
el.plateWrap.hidden=true;el.counter.hidden=true;
el.doon.hidden=false;
el.doonLines.innerHTML='';
var w=document.documentElement.clientWidth,base=w>=760?56:(w<360?30:36),min=26,maxW=Math.min(w*.92,760)-44;
parts.forEach(function(p){
var d=document.createElement('div');fitWord(d,p,maxW,base,min);el.doonLines.appendChild(d);
});
el.doonLines.style.borderColor=rarity==='white'?'#fff':rarity==='blue'?'#3a7bd5':rarity==='dark'?'#4a3566':'#E8BE46';
setMood(moodFor(outcome));
if(scene){scene.setPose('doon');scene.burst(rarity==='dark'?0x5a3d8a:rarity==='blue'?0x4a90e2:0xe8be46,rarity==='rainbow'?150:90);}
sound.play('se_doon');
if(rarity==='rainbow')setTimeout(function(){sound.play('se_fanfare');},260);
else if(rarity==='dark')setTimeout(function(){sound.play('se_mokugyo',.85);},260);
else if(rarity==='gold')setTimeout(function(){sound.play('se_shakin');},200);
else setTimeout(function(){sound.play('se_kira',.8);},200);
shake(true);flash();
if(rarity==='dark'){document.body.classList.add('mono');setTimeout(function(){document.body.classList.remove('mono');},900);}
await sleep(700);
finishDraw();
}
function setScreen(name){
state.screen=name;document.body.dataset.screen=name;
el.draw.hidden=name!=='draw';
el.result.hidden=name!=='result';
}
function finishDraw(){
state.drawing=false;
if(scene){scene.setAura('none',0);scene.setRays(false);scene.setPose('result');}
showResult(state.outcome,state.parts);
setScreen('result');
window.scrollTo(0,0);
}
el.drawBtn.addEventListener('click',draw);
el.againBtn.addEventListener('click',function(){revokeCard();draw();});
function requestStop(){
if(state.screen==='draw'&&state.spinning&&!state.stopPressed){
state.stopPressed=true;el.stopBtn.disabled=true;
}
}
el.stopBtn.addEventListener('pointerdown',function(e){e.preventDefault();requestStop();});
el.main.addEventListener('pointerdown',function(){requestStop();});
document.addEventListener('keydown',function(e){
if(e.code==='Space'&&state.screen==='draw'){e.preventDefault();requestStop();}
});

function starsFor(o){
var h=0,s=o.sentence;
for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;
function pick(n){h=(h*1103515245+12345)>>>0;return h%n;}
var vals;
if(o.fx==='jackpot')vals=[4+pick(2),4+pick(2),4+pick(2)];
else if(o.fx==='bad')vals=[1+pick(2),1+pick(2),1+pick(2)];
else if(has(ABSURD,o.ending)){vals=[1+pick(5),1+pick(5),1+pick(5)];vals[pick(3)]=5;}
else if(o.fx==='good')vals=[3+pick(3),3+pick(2),2+pick(3)];
else vals=[2+pick(3),2+pick(3),1+pick(4)];
return vals.map(function(v){return Math.max(1,Math.min(5,v));});
}
var STAR_LABELS=['金運','勝負運','損切り運'];
function showResult(o,parts){
el.rank.textContent=o.rank;
el.rank.className='stamp'+(o.fx==='jackpot'?' gold':o.fx==='bad'?' dark':'');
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
if(moodSnap[mood])el.rFace.src=moodSnap[mood];
else if(moodURL(mood))el.rFace.src=moodUrl[mood];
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
var mood=moodFor(o),mc=moodCanvas[mood];
var snap=snapImg[mood];
if(snap&&snap.complete&&snap.naturalWidth){
var sw=snap.naturalWidth,sh=snap.naturalHeight,side=Math.min(sw,sh);
ctx.drawImage(snap,(sw-side)/2,Math.max(0,(sh-side)/2-side*.02),side,side,52,66,362,362);
}else if(mc){var chH=430,chW=chH*mc.width/mc.height;ctx.drawImage(mc,56,44,chW,chH);}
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
else{ctx.fillStyle=PAPER;ctx.strokeStyle=RED;}
rr(ctx,-72,-56,144,112,14);ctx.fill();ctx.stroke();
ctx.font='900 52px '+FONT_STACK;ctx.textAlign='center';ctx.textBaseline='middle';
ctx.fillStyle=o.fx==='bad'?'#222':RED;ctx.fillText(o.rank,0,3);ctx.restore();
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
ctx.font='700 29px '+FONT_STACK;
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
charaImg=img;makeMoods(img);setMood('normal');
el.loader.classList.add('done');
};
img.onerror=function(){el.loader.classList.add('done');document.body.classList.add('no-gl');};
img.src='img/chara-peek.v2.webp';
function webglOK(){
try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')));}
catch(e){return false;}
}
if(webglOK()){
import('./scene.v3.js').then(function(mod){
scene=mod.createScene(el.gl);
Object.keys(moodCanvas).forEach(function(m){scene.setCharaCanvas(m,moodCanvas[m]);});
scene.setMood('normal');scene.setPose('start');
MOODS.forEach(function(m){var u=scene.snapshot(m);if(u){moodSnap[m]=u;var im=new Image();im.src=u;snapImg[m]=im;}});
scene.setMood('normal');
scene.onSlow(function(){if(scene)scene.setLite(true);});
}).catch(function(){sceneFailed=true;document.body.classList.add('no-gl');});
}else document.body.classList.add('no-gl');
setTimeout(function(){el.loader.classList.add('done');},900);

if(/[?&]debug=1/.test(location.search)){
el.debugPanel.hidden=false;
var FORCE={
jackpot:['大発会の日に','大暴騰に巻き込まれ','億り人になる'],
good:['正月早々に','ノーポジのまま','大儲けする'],
none:['夏頃に','損切りをし','プラマイゼロ'],
bad:['大発会の日に','大暴落に巻き込まれ','大損する'],
absurd:['来週に','ノーポジのまま','猫になる']
};
el.debugPanel.addEventListener('click',function(e){
var k=e.target&&e.target.dataset?e.target.dataset.force:null;
if(!k)return;
if(k==='promote')state.force={parts:FORCE.absurd,promote:true};
else if(k==='confirm')state.force={parts:FORCE.jackpot,confirm:true};
else state.force={parts:FORCE[k]};
draw();
state.force=null;
});
}
