/* 2027年 投資の未来予言スロット v2 (3D) — リール/ロジック/シェア文は現行版からそのまま引き継ぎ */
'use strict';

// ★デプロイ後にここを自分のURLに書き換える（GitHub Pages公開URL）。空ならURLなしでシェアされる。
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

/* ---------- 結果ロジック ---------- */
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

function hostSpeech(phase, o) {
  if (phase === 'idle') return 'あけおめ！2027年の運勢、占ってやるよ';
  if (phase === 'spinning') return 'ほら、好きな順で止めな！';
  if (o.ending === '大統領になる') return '大統領！？ 選挙より先に口座を見れ';
  if (o.ending === 'イーロン・マスクを超える') return '超えるのかよ…宇宙までついてくな';
  if (o.ending === '宇宙に行く') return '宇宙！？ 帰りは自己責任だぞ';
  if (o.ending === '伝説になる') return '伝説か。語り継がれる側だな';
  if (o.ending === '猫になる') return '猫！？ 謎すぎる…まあ猫は勝ちだ';
  if (o.fx === 'jackpot') return '激アツ！！これは信じた方がいいぞ';
  if (o.ending === '大損する') return 'うわ、ひでえ未来だな…布団に逃げろ';
  if (o.ending === '家族に怒られる') return '正座の準備はいいか？';
  if (o.ending === '含み損を抱える') return '塩漬けは握力勝負だぞ';
  if (o.ending === '大儲けする') return '稼いでるじゃん。いい顔すんなよ';
  if (o.ending === 'プラマイゼロ') return 'プラマイゼロか。地味だけど、それが勝ちだぞ';
  if (o.ending === '億り人になる') return '億り人！？ おごれよ？';
  if (o.ending === '寝れなくなる') return '夜な夜なチャートか…分かるよその気持ち';
  if (o.ending === '虚無になる') return '虚無か…いったん飯を食え';
  if (o.ending === '死にたくなる') return 'おい、それは冗談でも重いぞ。今日はチャート閉じて寝ろ';
  if (o.ending === '口座を見なくなる') return '見ない勇気、時にはそれも防御だ';
  if (o.ending === '白目をむく') return '白目！？ 深呼吸しろ、まだ生きてる';
  if (o.ending === '魂が抜ける') return '魂回収してこい。お茶一杯からだ';
  return '出たぞ。あとは信じるか、寝るかだ';
}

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
/* ①引用シェア: 文末に告知ポストURL（Xで引用表示）、サイトURLは入れない */
function shareTextQuote(o) {
  var lines = shareLines(o);
  if (CONFIG.quotePostUrl) lines.push(CONFIG.quotePostUrl);
  return lines.join('\n');
}
/* ②引用なしシェア: 文末にサイトURL（リンクカード表示）、引用URLは入れない */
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


/* ============================================================
   ここから v2 本体（3D演出・2Dフォールバック・音・図鑑）
   リールの回転状態は app が持ち、3D/2D どちらの表示でも同じ動きになる。
   ============================================================ */
var SPIN_SPEEDS = [14.5, 17.2, 15.8]; // セル/秒（現行版と同じ）
var CELL2D = 64, WINDOW2D = 76, ROWS2D = 7;
var PREMIUM_RATE = 0.03;

function $(id) { return document.getElementById(id); }
function itemAt(r, i) { var a = REELS[r]; return a[((i % a.length) + a.length) % a.length]; }
function planStop(offset, resultIndex, n) {
  var start = Math.ceil(offset);
  var rem = ((start % n) + n) % n;
  var target = start + ((resultIndex - rem + n) % n);
  if (target - offset < 8) target += n;
  return target + n;
}
/* ガコンと跳ね返る停止イージング（少し行き過ぎて戻る） */
function easeGakon(t) {
  var c = 1.35;
  var u = t - 1;
  return 1 + (c + 1) * u * u * u + c * u * u;
}

var el = {};
var state = {
  phase: 'idle',           // idle | spinning | result
  outcome: null,
  premium: false,
  today: false,
  reach: false,
  mode: 'loading',         // loading | 3d | 2d
  lite: false,
  force: null,             // デバッグ強制 {parts:[a,b,c], premium:bool}
  forceReach: false
};
var reels = [];
var scene = null;          // scene.v1.js のAPI（読み込めた場合）
var rafId = 0, lastTs = 0;
var autoTimers = [];

function buildReels2D() {
  var box = el.reels2d;
  box.textContent = '';
  for (var i = 0; i < 3; i++) {
    var row = document.createElement('div'); row.className = 'row2d';
    var win = document.createElement('div'); win.className = 'window2d';
    var cells = [];
    for (var k = 0; k < ROWS2D; k++) {
      var c = document.createElement('div'); c.className = 'cell2d'; c.dataset.v = '';
      win.appendChild(c); cells.push(c);
    }
    var pl = document.createElement('div'); pl.className = 'payline'; win.appendChild(pl);
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'stop2d'; btn.textContent = 'ストップ'; btn.disabled = true;
    btn.setAttribute('aria-label', (i + 1) + '番目のリールを止める');
    row.appendChild(win); row.appendChild(btn); box.appendChild(row);
    reels[i].win2d = win; reels[i].cells2d = cells; reels[i].btn2d = btn;
    (function (idx) { btn.addEventListener('click', function () { stopReel(idx); }); })(i);
  }
}
function render2D(r) {
  if (!r.cells2d) return;
  var base = Math.floor(r.offset) - 2;
  for (var k = 0; k < ROWS2D; k++) {
    var idx = base + k;
    var text = itemAt(r.i, idx);
    var cell = r.cells2d[k];
    if (cell.dataset.v !== text) {
      cell.dataset.v = text; cell.textContent = text;
      cell.style.fontSize = (text.length >= 11 ? 15 : text.length >= 8 ? 17 : 20) + 'px';
    }
    var y = (idx - r.offset) * CELL2D + WINDOW2D / 2 - CELL2D / 2;
    cell.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
  }
  r.win2d.classList.toggle('spinning', r.mode === 'spin');
  r.win2d.classList.toggle('done', r.mode === 'done');
}

function nextStopIndex() {
  for (var i = 0; i < 3; i++) if (reels[i].mode === 'spin') return i;
  return -1;
}
function refreshStopButtons() {
  var next = state.phase === 'spinning' ? nextStopIndex() : -1;
  for (var i = 0; i < 3; i++) {
    var enabled = (i === next);
    el.stopBtns[i].disabled = !enabled;
    el.stopBtns[i].classList.toggle('ready', enabled);
    if (reels[i].btn2d) reels[i].btn2d.disabled = !enabled;
  }
}
function setSpeech(text) { el.speech.textContent = text; }
function refreshShareLink() {
  var hasQuote = !!CONFIG.quotePostUrl;
  if (el.shareQuote) el.shareQuote.hidden = !hasQuote;
  if (el.share) {
    el.share.classList.toggle('main', !hasQuote);
    if (el.shareLabel) el.shareLabel.textContent = hasQuote ? '引用なしでシェア' : 'Xでシェア';
  }
  if (state.outcome) {
    if (el.shareQuote) el.shareQuote.href = shareQuoteUrl(state.outcome);
    if (el.share) el.share.href = sharePlainUrl(state.outcome);
  }
}

function tick(now) {
  var prev = lastTs || now;
  var dt = Math.min(0.05, (now - prev) / 1000);
  lastTs = now;
  var moving = false;
  for (var i = 0; i < 3; i++) {
    var r = reels[i];
    if (r.mode === 'spin') {
      var sp = r.speed * (state.reach && i === 2 ? 0.32 : 1);
      r.offset += sp * dt;
      moving = true;
    } else if (r.mode === 'stopping') {
      r.t = Math.min(1, r.t + dt / r.dur);
      r.offset = r.from + (r.to - r.from) * easeGakon(r.t);
      if (r.t >= 1) {
        r.mode = 'done'; r.offset = r.to;
        onReelDone(i);
      } else moving = true;
    }
    if (state.mode === '2d') render2D(r);
    if (scene) scene.setReel(i, r.offset, r.mode === 'spin');
  }
  if (moving) rafId = requestAnimationFrame(tick);
  else { rafId = 0; lastTs = 0; }
}
function startLoop() {
  if (rafId) cancelAnimationFrame(rafId);
  lastTs = 0;
  rafId = requestAnimationFrame(tick);
}

function clearAutoTimers() {
  autoTimers.forEach(clearTimeout);
  autoTimers = [];
}

function spinAll() {
  if (state.phase === 'spinning') return;
  clearAutoTimers();
  state.phase = 'spinning';
  state.outcome = null;
  state.premium = false;
  state.reach = false;
  state.today = claimToday();
  el.result.hidden = true;
  el.result.classList.remove('premium', 'today');
  el.stage.classList.remove('mono', 'shaking');
  el.reachVeil.hidden = true;
  el.reachLabel.hidden = true;
  el.slam.hidden = true;
  el.slam.className = 'slam';
  hideSaveOverlay();
  revokeCard();
  for (var i = 0; i < 3; i++) {
    var r = reels[i];
    r.mode = 'spin'; r.speed = SPIN_SPEEDS[i]; r.result = null; r.t = 0;
    if (state.mode === '2d') render2D(r);
  }
  el.spin.textContent = '止めていけ！';
  el.spin.disabled = true;
  el.spin.className = 'spin';
  el.hint.textContent = '左から順に、リールごとにストップ！';
  setSpeech('ほら、左から順に止めな！');
  refreshStopButtons();
  if (scene) scene.onSpin();
  sound.lever();
  sound.startBgm();
  startLoop();
  /* 放っておいても左から順に自動で止まる */
  [2600, 4000, 5400].forEach(function (ms, i) {
    autoTimers.push(setTimeout(function () {
      if (state.phase === 'spinning' && reels[i].mode === 'spin') stopReel(i);
    }, ms));
  });
  try { if (navigator.vibrate) navigator.vibrate(15); } catch (e) {}
}

function forcedResultIndex(i) {
  if (!state.force || !state.force.parts) return null;
  var idx = REELS[i].indexOf(state.force.parts[i]);
  return idx >= 0 ? idx : null;
}

function stopReel(i) {
  var r = reels[i];
  if (state.phase !== 'spinning' || r.mode !== 'spin') return;
  if (i !== nextStopIndex()) return; // 左から順に1本ずつ
  var n = REELS[i].length;
  var ri = forcedResultIndex(i);
  if (ri === null) ri = Math.floor(Math.random() * n);
  r.mode = 'stopping';
  r.from = r.offset;
  r.to = planStop(r.offset, ri, n);
  r.t = 0;
  r.dur = (state.reach && i === 2) ? 1.5 : 0.75 + i * 0.08;
  r.result = ri;
  refreshStopButtons();
  startLoop();
  try { if (navigator.vibrate) navigator.vibrate(10); } catch (e) {}
}

function onReelDone(i) {
  sound.stopReel(i);
  if (scene) scene.onReelStop(i);
  refreshStopButtons();
  var stopped = reels.filter(function (r) { return r.mode === 'done'; }).length;
  if (stopped === 2) maybeReach();
  if (stopped === 3) reveal();
}

/* 2本止まった時点で「激アツ」になり得る組み合わせならリーチ演出 */
function maybeReach() {
  var a = itemAt(0, reels[0].result);
  var b = itemAt(1, reels[1].result);
  var jackpotPossible = REELS[2].some(function (c) { return buildOutcome(a, b, c).fx === 'jackpot'; });
  if (!jackpotPossible) return;
  if (!state.forceReach && Math.random() > 0.45) return;
  state.reach = true;
  el.reachVeil.hidden = false;
  el.reachLabel.hidden = false;
  el.stage.classList.add('shaking');
  setSpeech('おいおい…これは来るか！？');
  if (scene) scene.onReach(true);
  sound.reach();
  /* リーチ中は3本目の自動停止を少し遅らせる */
  clearAutoTimers();
  autoTimers.push(setTimeout(function () {
    if (state.phase === 'spinning' && reels[2].mode === 'spin') stopReel(2);
  }, 2600));
}

function reveal() {
  clearAutoTimers();
  state.phase = 'result';
  var wasReach = state.reach;
  state.reach = false;
  el.reachVeil.hidden = true;
  el.reachLabel.hidden = true;
  el.stage.classList.remove('shaking');
  if (scene) scene.onReach(false);

  var pa = itemAt(0, reels[0].result), pb = itemAt(1, reels[1].result), pc = itemAt(2, reels[2].result);
  var o = buildOutcome(pa, pb, pc);
  o._parts = [pa, pb, pc];
  state.outcome = o;
  state.premium = state.force && state.force.premium ? true : Math.random() < PREMIUM_RATE;
  state.force = null;
  state.forceReach = false;

  el.rSentence.textContent = o.sentence;
  el.rSentence.className = 'r-sentence' + (o.sentence.length > 22 ? ' long' : '');
  el.rComment.textContent = o.comment;
  el.rank.textContent = o.rank;
  el.rank.className = 'stamp' + (o.fx === 'jackpot' ? ' big' : o.fx === 'bad' ? ' worst' : '');
  el.todayBadge.hidden = !state.today;
  el.result.classList.toggle('today', state.today);
  el.result.classList.toggle('premium', state.premium);
  refreshShareLink();
  el.hint.textContent = state.premium ? 'プレミア演出が出た！金色の結果画像を保存しよう' : '';
  el.result.hidden = false;
  el.result.classList.remove('result-in');
  void el.result.offsetWidth;
  el.result.classList.add('result-in');
  el.spin.textContent = 'もう一回';
  el.spin.disabled = false;
  el.spin.className = 'spin again';
  setSpeech(hostSpeech('result', o));
  refreshStopButtons();

  /* ランク別演出 */
  var absurd = has(ABSURD, o.ending);
  if (scene) scene.onResult(o, { premium: state.premium, absurd: absurd, reach: wasReach });
  if (o.fx === 'jackpot') {
    slamText('億り人');
    domConfetti();
    sound.fanfare();
  } else if (o.fx === 'bad') {
    el.stage.classList.add('mono');
    sound.mokugyo();
  } else if (absurd) {
    sound.absurd(o.ending);
  } else if (o.fx === 'good') {
    sound.good();
  } else {
    sound.normal();
  }
  if (state.premium) sound.premium();

  recordZukan(o, state.premium);
  prepareCard(o);
  setTimeout(function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el.result.scrollIntoView) el.result.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }, 900);
}

function slamText(text) {
  el.slam.textContent = text;
  el.slam.hidden = false;
  el.slam.className = 'slam';
  void el.slam.offsetWidth;
  el.slam.className = 'slam go';
  setTimeout(function () { el.slam.hidden = true; }, 2600);
}
function domConfetti() {
  var box = el.confetti;
  var colors = ['#e8be46', '#b81d22', '#fff8f0', '#f4d268', '#ff6b6b'];
  for (var i = 0; i < 44; i++) {
    var p = document.createElement('i');
    p.style.left = Math.random() * 100 + '%';
    p.style.background = colors[i % colors.length];
    p.style.animationDuration = (2 + Math.random() * 2) + 's';
    p.style.animationDelay = (Math.random() * 0.6) + 's';
    box.appendChild(p);
  }
  setTimeout(function () { box.textContent = ''; }, 5000);
}

/* ---------- 結果カード画像 1080x1080（2027年版） ---------- */
var CARD_W = 1080, CARD_H = 1080;
var FONT_STACK = '"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic","YuGothic",Meiryo,sans-serif';
var charaReady = null;
var lastCard = { blob: null, url: '', outcome: null, canvas: null };

function loadChara() {
  if (charaReady) return charaReady;
  charaReady = new Promise(function (resolve) {
    var img = new Image();
    img.onload = function () { resolve(img); };
    img.onerror = function () { resolve(null); };
    img.src = 'img/chara-peek.v1.webp';
  });
  return charaReady;
}
function loadFonts() {
  if (!(document.fonts && document.fonts.ready)) return Promise.resolve();
  var loads = [document.fonts.ready];
  try {
    loads.push(document.fonts.load('900 72px ' + FONT_STACK));
    loads.push(document.fonts.load('800 48px ' + FONT_STACK));
    loads.push(document.fonts.load('700 28px ' + FONT_STACK));
  } catch (e) {}
  return Promise.all(loads).then(function () {}, function () {});
}
function wrapText(ctx, text, maxWidth) {
  var lines = [], line = '';
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    if (ch === '\n') { if (line) lines.push(line); line = ''; continue; }
    var test = line + ch;
    if (line && ctx.measureText(test).width > maxWidth) { lines.push(line); line = ch; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines.length ? lines : [''];
}
function fitWrap(ctx, text, maxWidth, maxLines, startSize, minSize, weight) {
  var size = startSize, lines;
  do {
    ctx.font = weight + ' ' + size + 'px ' + FONT_STACK;
    lines = wrapText(ctx, text, maxWidth);
    if (lines.length <= maxLines) break;
    size -= 2;
  } while (size > minSize);
  if (lines.length > maxLines) {
    lines = lines.slice(0, maxLines);
    var last = lines[maxLines - 1];
    while (last.length && ctx.measureText(last + '…').width > maxWidth) last = last.slice(0, -1);
    lines[maxLines - 1] = last + '…';
  }
  return { lines: lines, size: size };
}
function rr(ctx, x, y, w, h, r) {
  if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); return; }
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function fillText(ctx, text, x, y, opts) {
  opts = opts || {};
  ctx.fillStyle = opts.fill || '#fff8f0';
  if (opts.stroke) {
    ctx.strokeStyle = opts.stroke;
    ctx.lineWidth = opts.sw || 8;
    ctx.lineJoin = 'round';
    ctx.strokeText(text, x, y);
  }
  ctx.fillText(text, x, y);
}

/* ひつじのリアクション（カード用・手描き風） */
function drawSheepFace(ctx, cx, cy, s, mood, gold) {
  var wool = gold ? '#f0c94d' : '#fff8f0';
  var face = gold ? '#e8be46' : '#f3d9b0';
  var ink = '#2a1810';
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = 7 * s; ctx.strokeStyle = ink; ctx.lineJoin = 'round';
  /* 耳 */
  ctx.fillStyle = face;
  [-1, 1].forEach(function (d) {
    ctx.beginPath();
    ctx.ellipse(d * 78 * s, -6 * s, 34 * s, 18 * s, d * 0.5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  });
  /* 角 */
  ctx.strokeStyle = gold ? '#b8963c' : '#c9a227'; ctx.lineWidth = 13 * s;
  [-1, 1].forEach(function (d) {
    ctx.beginPath();
    ctx.arc(d * 62 * s, -52 * s, 30 * s, d > 0 ? -0.4 : Math.PI + 0.4, d > 0 ? Math.PI * 1.15 : Math.PI * 1.6, d < 0);
    ctx.stroke();
  });
  ctx.strokeStyle = ink; ctx.lineWidth = 7 * s;
  /* もこもこ頭 */
  ctx.fillStyle = wool;
  var puffs = [[0,-62,46],[-48,-44,38],[48,-44,38],[-66,-4,34],[66,-4,34],[-40,30,32],[40,30,32],[0,42,36]];
  puffs.forEach(function (p) {
    ctx.beginPath(); ctx.arc(p[0] * s, p[1] * s, p[2] * s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  });
  /* 顔 */
  ctx.fillStyle = face;
  ctx.beginPath(); ctx.ellipse(0, 2 * s, 52 * s, 56 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  /* 目・口（表情） */
  ctx.fillStyle = ink; ctx.strokeStyle = ink; ctx.lineWidth = 6 * s; ctx.lineCap = 'round';
  function eye(x, kind) {
    if (kind === 'white') {
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(x * s, -12 * s, 15 * s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath(); ctx.arc(x * s, -20 * s, 5 * s, 0, Math.PI * 2); ctx.fill();
    } else if (kind === 'x') {
      ctx.beginPath();
      ctx.moveTo((x - 10) * s, -22 * s); ctx.lineTo((x + 10) * s, -2 * s);
      ctx.moveTo((x + 10) * s, -22 * s); ctx.lineTo((x - 10) * s, -2 * s);
      ctx.stroke();
    } else if (kind === 'spiral') {
      ctx.beginPath();
      for (var a = 0; a < Math.PI * 5; a += 0.35) {
        var rad = a * 2.6 * s;
        var px = x * s + Math.cos(a) * rad, py = -12 * s + Math.sin(a) * rad;
        if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else if (kind === 'happy') {
      ctx.beginPath(); ctx.arc(x * s, -6 * s, 12 * s, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(x * s, -12 * s, 6.5 * s, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (mood === 'jackpot') { eye(-24, 'white'); eye(24, 'white'); }
  else if (mood === 'bad') { eye(-24, 'x'); eye(24, 'x'); }
  else if (mood === 'absurd') { eye(-24, 'spiral'); eye(24, 'spiral'); }
  else if (mood === 'good') { eye(-24, 'happy'); eye(24, 'happy'); }
  else { eye(-24, 'normal'); eye(24, 'normal'); }
  ctx.beginPath();
  if (mood === 'jackpot' || mood === 'good') ctx.arc(0, 16 * s, 20 * s, Math.PI * 0.08, Math.PI * 0.92);
  else if (mood === 'bad') ctx.arc(0, 44 * s, 16 * s, Math.PI * 1.12, Math.PI * 1.88);
  else if (mood === 'absurd') { ctx.arc(0, 26 * s, 11 * s, 0, Math.PI * 2); }
  else { ctx.moveTo(-13 * s, 28 * s); ctx.lineTo(13 * s, 28 * s); }
  ctx.stroke();
  /* ほっぺ */
  ctx.fillStyle = 'rgba(255,120,120,.55)';
  [-40, 40].forEach(function (x) {
    ctx.beginPath(); ctx.ellipse(x * s, 14 * s, 12 * s, 8 * s, 0, 0, Math.PI * 2); ctx.fill();
  });
  if (mood === 'absurd') { /* 猫耳 */
    ctx.fillStyle = wool; ctx.strokeStyle = ink; ctx.lineWidth = 6 * s;
    [-1, 1].forEach(function (d) {
      ctx.beginPath();
      ctx.moveTo(d * 30 * s, -92 * s); ctx.lineTo(d * 58 * s, -138 * s); ctx.lineTo(d * 72 * s, -80 * s);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    });
  }
  ctx.restore();
}

function drawCard(o, parts, chara, opts) {
  opts = opts || {};
  var premium = !!opts.premium;
  var c = document.createElement('canvas');
  c.width = CARD_W; c.height = CARD_H;
  var ctx = c.getContext('2d');
  var W = CARD_W, H = CARD_H;
  var GOLD = '#e8be46', GOLD_D = '#c9a227', INK = '#2a1810', PAPER = '#f7f0e1', CREAM = '#fff8f0', RED = '#b81d22', RED_D = '#7a1218';

  var g = ctx.createLinearGradient(0, 0, 0, H);
  if (premium) { g.addColorStop(0, '#f7dc8a'); g.addColorStop(0.55, '#e8be46'); g.addColorStop(1, '#b8963c'); }
  else { g.addColorStop(0, '#8e171c'); g.addColorStop(1, '#3d080c'); }
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.strokeStyle = premium ? 'rgba(122,18,24,0.20)' : 'rgba(201,162,39,0.22)';
  ctx.lineWidth = 3;
  var i, j;
  for (i = -1; i < 16; i++) {
    for (j = -1; j < 16; j++) {
      var cx = j * 90 + (i % 2 ? 45 : 0), cy = i * 50;
      ctx.beginPath(); ctx.arc(cx, cy, 36, Math.PI, 0); ctx.stroke();
    }
  }
  ctx.restore();

  ctx.strokeStyle = premium ? '#fff6d8' : GOLD; ctx.lineWidth = 14; rr(ctx, 28, 28, W - 56, H - 56, 36); ctx.stroke();
  ctx.strokeStyle = premium ? RED_D : GOLD_D; ctx.lineWidth = 3; rr(ctx, 48, 48, W - 96, H - 96, 26); ctx.stroke();

  var paperX = 80, paperY = 340, paperW = W - 160, paperH = 600;

  if (chara) {
    var chH = 400, chW = chH * (chara.width / chara.height);
    ctx.drawImage(chara, W - 64 - chW, paperY - 238, chW, chH);
  }
  /* ひつじリアクション（左上） */
  var mood = has(ABSURD, o.ending) ? 'absurd' : o.fx;
  drawSheepFace(ctx, 168, 196, 1.05, mood, premium);

  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  var titleInk = premium ? RED_D : CREAM;
  var titleStroke = premium ? '#fff6d8' : '#4a0c10';
  ctx.font = '700 26px ' + FONT_STACK;
  fillText(ctx, premium ? '★プレミア演出★' : '謹賀新年', 300, 110, { fill: premium ? RED : GOLD });
  ctx.font = '900 64px ' + FONT_STACK;
  fillText(ctx, '2027年', 296, 188, { fill: titleInk, stroke: titleStroke, sw: 10 });
  ctx.font = '900 36px ' + FONT_STACK;
  fillText(ctx, '投資の未来予言スロット', 300, 246, { fill: premium ? RED_D : GOLD, stroke: titleStroke, sw: 8 });
  if (opts.today) {
    ctx.save();
    ctx.translate(400, 292); ctx.rotate(-2 * Math.PI / 180);
    ctx.fillStyle = RED; ctx.strokeStyle = INK; ctx.lineWidth = 4;
    rr(ctx, -110, -26, 220, 52, 26); ctx.fill(); ctx.stroke();
    ctx.font = '900 30px ' + FONT_STACK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff'; ctx.fillText('本日の予言', 0, 2);
    ctx.restore();
  }

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.28)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.fillStyle = premium ? '#fffbe9' : PAPER;
  rr(ctx, paperX, paperY, paperW, paperH, 28); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = premium ? RED_D : GOLD; ctx.lineWidth = 6;
  rr(ctx, paperX, paperY, paperW, paperH, 28); ctx.stroke();

  ctx.save();
  ctx.translate(paperX + 110, paperY + 86);
  ctx.rotate(-10 * Math.PI / 180);
  ctx.lineWidth = 8;
  if (o.fx === 'jackpot' || premium) { ctx.fillStyle = '#f0c94d'; ctx.strokeStyle = GOLD_D; }
  else if (o.fx === 'bad') { ctx.fillStyle = CREAM; ctx.strokeStyle = '#222'; }
  else { ctx.fillStyle = CREAM; ctx.strokeStyle = RED; }
  rr(ctx, -72, -48, 144, 96, 12); ctx.fill(); ctx.stroke();
  ctx.font = '900 48px ' + FONT_STACK;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = (o.fx === 'bad' && !premium) ? '#222' : RED;
  ctx.fillText(o.rank, 0, 2);
  ctx.restore();

  ctx.fillStyle = RED_D;
  ctx.font = '800 24px ' + FONT_STACK;
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillText('2027年のあなたの投資', paperX + paperW / 2, paperY + 70);

  var sentMaxW = paperW - 80;
  var lines, size, k, lineH, startY;
  if (parts && parts.length === 3) {
    size = 54;
    ctx.font = '900 ' + size + 'px ' + FONT_STACK;
    for (k = 0; k < 3; k++) {
      while (size > 32 && ctx.measureText(parts[k]).width > sentMaxW) {
        size -= 2;
        ctx.font = '900 ' + size + 'px ' + FONT_STACK;
      }
    }
    lines = parts;
  } else {
    var sent = fitWrap(ctx, o.sentence, sentMaxW, 4, 54, 32, '900');
    lines = sent.lines; size = sent.size;
  }
  ctx.font = '900 ' + size + 'px ' + FONT_STACK;
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  lineH = size * 1.32;
  startY = paperY + 196;
  for (k = 0; k < lines.length; k++) {
    ctx.fillText(lines[k], paperX + paperW / 2, startY + k * lineH);
  }

  var comY = startY + lines.length * lineH + 38;
  var com = fitWrap(ctx, o.comment, paperW - 100, 3, 28, 22, '700');
  ctx.font = '700 ' + com.size + 'px ' + FONT_STACK;
  ctx.fillStyle = INK;
  var comH = com.size * 1.5;
  for (k = 0; k < com.lines.length; k++) {
    ctx.fillText(com.lines[k], paperX + paperW / 2, comY + k * comH);
  }

  var url = (SITE_URL || '').replace(/\/$/, '') || 'anko-web3jp.github.io/anko-hikaku/yogen-slot-2027';
  url = url.replace(/^https?:\/\//, '');
  ctx.font = '800 27px ' + FONT_STACK;
  ctx.textAlign = 'center';
  fillText(ctx, HASHTAG + '　' + url, W / 2, H - 66, { fill: premium ? RED_D : GOLD });

  return c;
}

function isIOS() {
  var ua = navigator.userAgent || '';
  if (/iP(hone|ad|od)/.test(ua)) return true;
  return navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
}
function canShareFiles(file) {
  try {
    return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [file] }));
  } catch (e) { return false; }
}
function canvasToBlob(canvas) {
  return new Promise(function (resolve, reject) {
    if (canvas.toBlob) {
      canvas.toBlob(function (b) { b ? resolve(b) : reject(new Error('toBlob empty')); }, 'image/png');
    } else {
      var d = canvas.toDataURL('image/png');
      var bin = atob(d.split(',')[1]), arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      resolve(new Blob([arr], { type: 'image/png' }));
    }
  });
}
function revokeCard() {
  if (lastCard.url) { try { URL.revokeObjectURL(lastCard.url); } catch (e) {} }
  lastCard = { blob: null, url: '', outcome: null, canvas: null };
  if (el.saveBtn) el.saveBtn.disabled = true;
  if (el.shareImgBtn) el.shareImgBtn.hidden = true;
}
function prepareCard(o) {
  lastCard.outcome = o;
  var opts = { premium: state.premium, today: state.today };
  return Promise.all([loadChara(), loadFonts()]).then(function (res) {
    if (lastCard.outcome !== o) return null;
    var canvas = drawCard(o, o._parts || null, res[0], opts);
    return canvasToBlob(canvas).then(function (blob) {
      if (lastCard.outcome !== o) return null;
      if (lastCard.url) { try { URL.revokeObjectURL(lastCard.url); } catch (e) {} }
      lastCard.blob = blob;
      lastCard.url = URL.createObjectURL(blob);
      lastCard.canvas = canvas;
      el.saveBtn.disabled = false;
      var file = new File([blob], 'yogen-2027.png', { type: 'image/png' });
      el.shareImgBtn.hidden = !canShareFiles(file);
      return lastCard;
    });
  }).catch(function (err) {
    console.warn('card', err);
    return null;
  });
}
function saveCard() {
  if (!lastCard.blob) return;
  if (isIOS()) { showSaveOverlay(); return; }
  var a = document.createElement('a');
  a.href = lastCard.url;
  a.download = 'yogen-2027.png';
  document.body.appendChild(a);
  a.click();
  a.remove();
}
function showSaveOverlay() {
  el.savePreview.src = lastCard.url;
  el.saveOverlay.hidden = false;
}
function hideSaveOverlay() {
  if (!el.saveOverlay) return;
  el.saveOverlay.hidden = true;
  el.savePreview.removeAttribute('src');
}
function shareImage() {
  if (!lastCard.blob) return;
  var file = new File([lastCard.blob], 'yogen-2027.png', { type: 'image/png' });
  var data = { files: [file], text: shareText(lastCard.outcome) };
  navigator.share(data).catch(function (err) {
    if (err && err.name === 'AbortError') return;
    saveCard();
  });
}

/* ---------- 音（Web Audio合成・初期ミュート） ---------- */
var sound = (function () {
  var ctx = null, master = null, on = false, bgmTimer = 0, bgmStep = 0;
  function ensure() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
    return true;
  }
  function resume() {
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }
  function tone(freq, t0, dur, type, vol, slideTo) {
    if (!on || !ctx) return;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol || 0.2, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function noise(t0, dur, vol, freq) {
    if (!on || !ctx) return;
    var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ctx.createBufferSource(); src.buffer = buf;
    var f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq || 1200; f.Q.value = 0.8;
    var g = ctx.createGain(); g.gain.value = vol || 0.2;
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t0);
  }
  function taiko(t0, vol) {
    tone(96, t0, 0.34, 'sine', vol || 0.5, 52);
    noise(t0, 0.08, 0.12, 300);
  }
  function wood(t0, vol) { /* 木魚・拍子木 */
    tone(840, t0, 0.09, 'square', vol || 0.10, 620);
    noise(t0, 0.03, 0.08, 2600);
  }
  var SCALE = [293.66, 311.13, 392.0, 440.0, 466.16, 587.33, 622.25, 783.99]; // 都節音階っぽく
  var BGM_SEQ = [0, 2, 3, 2, 4, 3, 2, 1, 0, 2, 3, 5, 4, 3, 2, -1];
  function bgmTick() {
    if (!on || !ctx) return;
    var t0 = ctx.currentTime + 0.03;
    var idx = BGM_SEQ[bgmStep % BGM_SEQ.length];
    if (idx >= 0) tone(SCALE[idx], t0, 0.42, 'triangle', 0.10);
    if (bgmStep % 4 === 0) taiko(t0, 0.16);
    if (bgmStep % 4 === 2) wood(t0, 0.045);
    bgmStep++;
  }
  return {
    get on() { return on; },
    toggle: function () {
      on = !on;
      if (on) { if (!ensure()) { on = false; return on; } resume(); this.startBgm(); }
      else this.stopBgm();
      return on;
    },
    unlock: function () { if (on) { ensure(); resume(); } },
    startBgm: function () {
      if (!on || !ctx || bgmTimer) return;
      resume();
      bgmTick();
      bgmTimer = setInterval(bgmTick, 340);
    },
    stopBgm: function () {
      if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = 0; }
    },
    lever: function () {
      if (!on || !ctx) return;
      var t = ctx.currentTime;
      noise(t, 0.12, 0.22, 700);
      tone(180, t, 0.16, 'square', 0.10, 90);
      taiko(t + 0.1, 0.3);
    },
    stopReel: function (i) {
      if (!on || !ctx) return;
      var t = ctx.currentTime;
      wood(t, 0.16);
      tone(520 + i * 130, t, 0.18, 'triangle', 0.16);
      noise(t, 0.06, 0.14, 1800);
    },
    reach: function () {
      if (!on || !ctx) return;
      var t = ctx.currentTime;
      for (var i = 0; i < 10; i++) taiko(t + i * 0.17, 0.22 + i * 0.035);
      tone(1174.66, t + 1.75, 0.5, 'triangle', 0.14);
    },
    fanfare: function () {
      if (!on || !ctx) return;
      var t = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        tone(f, t + i * 0.13, 0.55, 'square', 0.10);
        tone(f / 2, t + i * 0.13, 0.55, 'triangle', 0.14);
      });
      taiko(t, 0.4); taiko(t + 0.39, 0.45);
      for (var i = 0; i < 8; i++) tone(1568 + Math.random() * 900, t + 0.55 + i * 0.07, 0.16, 'sine', 0.08);
    },
    good: function () {
      if (!on || !ctx) return;
      var t = ctx.currentTime;
      [659.25, 783.99, 1046.5].forEach(function (f, i) { tone(f, t + i * 0.11, 0.4, 'triangle', 0.14); });
    },
    normal: function () {
      if (!on || !ctx) return;
      var t = ctx.currentTime;
      wood(t, 0.12); wood(t + 0.16, 0.12);
      tone(587.33, t + 0.05, 0.35, 'triangle', 0.10);
    },
    mokugyo: function () {
      if (!on || !ctx) return;
      var t = ctx.currentTime;
      for (var i = 0; i < 6; i++) wood(t + i * 0.42, 0.13);
      tone(196, t, 1.6, 'sine', 0.10, 130);
    },
    absurd: function (ending) {
      if (!on || !ctx) return;
      var t = ctx.currentTime;
      if (ending === '宇宙に行く' || ending === 'イーロン・マスクを超える') {
        noise(t, 1.1, 0.20, 500);
        tone(160, t, 1.1, 'sawtooth', 0.06, 1400);
      } else if (ending === '猫になる') {
        tone(880, t, 0.28, 'sine', 0.16, 1320);
        tone(1320, t + 0.3, 0.34, 'sine', 0.16, 760);
      } else if (ending === '大統領になる') {
        [392, 523.25, 659.25, 783.99].forEach(function (f, i) { tone(f, t + i * 0.16, 0.5, 'square', 0.09); });
        taiko(t, 0.35);
      } else {
        [783.99, 987.77, 1174.66, 1567.98].forEach(function (f, i) { tone(f, t + i * 0.12, 0.6, 'sine', 0.11); });
      }
    },
    premium: function () {
      if (!on || !ctx) return;
      var t = ctx.currentTime + 0.15;
      for (var i = 0; i < 14; i++) tone(1046.5 * Math.pow(1.059, i % 8), t + i * 0.06, 0.22, 'square', 0.07);
      taiko(t, 0.45);
    }
  };
})();

/* ---------- 今年の運勢図鑑（localStorage） ---------- */
var ZUKAN_KEY = 'yogen2027-zukan-v1';
var ZUKAN_ITEMS = [
  { id: 'rank-jackpot', label: '大吉', sub: '激アツ予言' },
  { id: 'rank-good', label: '吉', sub: '悪くない未来' },
  { id: 'rank-none', label: '末吉', sub: 'まぁ、そんなもん' },
  { id: 'rank-bad', label: '大凶', sub: '布団かぶって寝る' },
  { id: 'end-president', label: '大統領になる', sub: 'ぶっ飛び' },
  { id: 'end-elon', label: 'イーロンを超える', sub: 'ぶっ飛び' },
  { id: 'end-space', label: '宇宙に行く', sub: 'ぶっ飛び' },
  { id: 'end-legend', label: '伝説になる', sub: 'ぶっ飛び' },
  { id: 'end-cat', label: '猫になる', sub: 'ぶっ飛び' },
  { id: 'premium', label: '★プレミア演出★', sub: '約3%のレア', premium: true }
];
var ENDING_TO_ZUKAN = {
  '大統領になる': 'end-president',
  'イーロン・マスクを超える': 'end-elon',
  '宇宙に行く': 'end-space',
  '伝説になる': 'end-legend',
  '猫になる': 'end-cat'
};
function loadZukan() {
  try {
    var raw = localStorage.getItem(ZUKAN_KEY);
    var data = raw ? JSON.parse(raw) : {};
    return (data && typeof data === 'object') ? data : {};
  } catch (e) { return {}; }
}
function recordZukan(o, premium) {
  var data = loadZukan();
  var ids = ['rank-' + o.fx];
  if (ENDING_TO_ZUKAN[o.ending]) ids.push(ENDING_TO_ZUKAN[o.ending]);
  if (premium) ids.push('premium');
  ids.forEach(function (id) { data[id] = (data[id] || 0) + 1; });
  try { localStorage.setItem(ZUKAN_KEY, JSON.stringify(data)); } catch (e) {}
  return data;
}
function renderZukan() {
  var data = loadZukan();
  var got = 0;
  el.zukanGrid.textContent = '';
  ZUKAN_ITEMS.forEach(function (item) {
    var count = data[item.id] || 0;
    if (count > 0) got++;
    var div = document.createElement('div');
    div.className = 'zukan-item' + (count > 0 ? '' : ' locked') + (item.premium ? ' premium-item' : '');
    div.textContent = count > 0 ? item.label : '？？？';
    var small = document.createElement('small');
    small.textContent = count > 0 ? item.sub + ' ×' + count : item.sub;
    div.appendChild(small);
    el.zukanGrid.appendChild(div);
  });
  var rate = Math.round(got / ZUKAN_ITEMS.length * 100);
  el.zukanRate.textContent = 'コンプ率 ' + rate + '%（' + got + ' / ' + ZUKAN_ITEMS.length + '）';
}

/* ---------- 本日の予言（その日最初の1回） ---------- */
var TODAY_KEY = 'yogen2027-today-v1';
function claimToday() {
  try {
    var d = new Date();
    var key = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    if (localStorage.getItem(TODAY_KEY) === key) return false;
    localStorage.setItem(TODAY_KEY, key);
    return true;
  } catch (e) { return false; }
}

/* ---------- デバッグ強制発生（?debug=1） ---------- */
var FORCE_PRESETS = {
  jackpot: { parts: ['正月早々に', '大暴騰に巻き込まれ', '億り人になる'] },
  bad: { parts: ['明日', '大暴落に巻き込まれ', '大損する'] },
  absurd: { parts: ['来週に', 'ビットコインに全ブッパし', '宇宙に行く'] },
  normal: { parts: ['春頃に', 'ノーポジのまま', 'プラマイゼロ'] },
  premium: { parts: ['元日の朝に', '大暴騰に巻き込まれ', '大儲けする'], premium: true },
  reach: { parts: ['正月早々に', '大暴騰に巻き込まれ', '億り人になる'], reach: true }
};
function setupDebug() {
  var params = new URLSearchParams(location.search);
  if (!params.has('debug')) return;
  el.debugPanel.hidden = false;
  el.debugPanel.querySelectorAll('[data-force]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var preset = FORCE_PRESETS[btn.dataset.force];
      if (!preset) return;
      state.force = { parts: preset.parts.slice(), premium: !!preset.premium };
      state.forceReach = !!preset.reach;
      spinAll();
    });
  });
  if (params.get('force') && FORCE_PRESETS[params.get('force')]) {
    var p = FORCE_PRESETS[params.get('force')];
    state.force = { parts: p.parts.slice(), premium: !!p.premium };
    state.forceReach = !!p.reach;
  }
}

/* ---------- 表示モード切替（3D / 軽量 / 2D） ---------- */
function switchTo2D(reason) {
  if (state.mode === '2d') return;
  state.mode = '2d';
  if (scene && scene.dispose) { try { scene.dispose(); } catch (e) {} }
  scene = null;
  el.stageGl.textContent = '';
  el.loader.hidden = true;
  el.fallback2d.hidden = false;
  el.stopRow.hidden = true;
  reels.forEach(render2D);
  refreshStopButtons();
  if (state.phase === 'spinning') startLoop();
  console.info('2D fallback:', reason || '');
}
function webglAvailable() {
  try {
    var c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}
function loadScene() {
  var params = new URLSearchParams(location.search);
  if (params.get('mode') === '2d' || !webglAvailable()) {
    switchTo2D(params.get('mode') === '2d' ? 'forced' : 'no-webgl');
    return;
  }
  /* 3Dは裏で読み込む。失敗したら2D版で遊べる */
  import('./scene.v1.js').then(function (mod) {
    if (state.mode === '2d') return;
    scene = mod.createScene({
      container: el.stageGl,
      reels: REELS,
      onLever: function () { spinAll(); },
      onFps: function (fps) {
        if (state.mode !== '3d') return;
        if (!state.lite && fps < 30) {
          state.lite = true;
          if (scene) scene.setLite(true);
          console.info('lite mode, fps=', fps);
        } else if (state.lite && fps < 18) {
          switchTo2D('low-fps ' + fps);
        }
      }
    });
    state.mode = '3d';
    el.loader.hidden = true;
    reels.forEach(function (r, i) { scene.setReel(i, r.offset, false); });
    if (state.phase === 'spinning') { scene.onSpin(); startLoop(); }
  }).catch(function (err) {
    console.warn('scene load failed', err);
    switchTo2D('scene-load-failed');
  });
  /* 読み込みが長引いても遊べるよう、8秒で2Dに切り替える */
  setTimeout(function () {
    if (state.mode === 'loading') switchTo2D('scene-timeout');
  }, 8000);
}

/* ---------- 初期化 ---------- */
function init() {
  el.stage = $('stage'); el.stageGl = $('stageGl'); el.loader = $('loader');
  el.fallback2d = $('fallback2d'); el.reels2d = $('reels2d');
  el.stopRow = $('stopRow');
  el.stopBtns = [$('stop0'), $('stop1'), $('stop2')];
  el.spin = $('spin'); el.hint = $('hint'); el.speech = $('speech');
  el.result = $('result'); el.rank = $('rank'); el.rSentence = $('rSentence');
  el.rComment = $('rComment'); el.share = $('shareBtn'); el.shareQuote = $('shareQuoteBtn'); el.shareLabel = $('shareBtnLabel'); el.todayBadge = $('todayBadge');
  el.saveBtn = $('saveBtn'); el.shareImgBtn = $('shareImgBtn');
  el.saveOverlay = $('saveOverlay'); el.savePreview = $('savePreview'); el.saveClose = $('saveClose');
  el.zukanBtn = $('zukanBtn'); el.zukanOverlay = $('zukanOverlay');
  el.zukanGrid = $('zukanGrid'); el.zukanRate = $('zukanRate'); el.zukanClose = $('zukanClose');
  el.soundBtn = $('soundBtn'); el.soundIconOn = $('soundIconOn'); el.soundIconOff = $('soundIconOff');
  el.reachVeil = $('reachVeil'); el.reachLabel = $('reachLabel'); el.slam = $('slam');
  el.confetti = $('confetti'); el.debugPanel = $('debugPanel');

  for (var i = 0; i < 3; i++) {
    reels.push({ i: i, offset: i * 2, mode: 'done', speed: 0, from: 0, to: 0, t: 0, dur: 1, result: null });
  }
  buildReels2D();
  reels.forEach(render2D);

  el.spin.addEventListener('click', function () { sound.unlock(); spinAll(); });
  el.stopBtns.forEach(function (btn, idx) {
    btn.addEventListener('click', function () { sound.unlock(); stopReel(idx); });
  });
  el.saveBtn.addEventListener('click', saveCard);
  el.shareImgBtn.addEventListener('click', shareImage);
  el.saveClose.addEventListener('click', hideSaveOverlay);
  el.saveOverlay.addEventListener('click', function (e) { if (e.target === el.saveOverlay) hideSaveOverlay(); });
  el.zukanBtn.addEventListener('click', function () { renderZukan(); el.zukanOverlay.hidden = false; });
  el.zukanClose.addEventListener('click', function () { el.zukanOverlay.hidden = true; });
  el.zukanOverlay.addEventListener('click', function (e) { if (e.target === el.zukanOverlay) el.zukanOverlay.hidden = true; });
  el.soundBtn.addEventListener('click', function () {
    var on = sound.toggle();
    el.soundIconOn.hidden = !on; el.soundIconOff.hidden = on;
    el.soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  document.addEventListener('pointerdown', function () { sound.unlock(); }, { passive: true });

  setSpeech(hostSpeech('idle'));
  refreshStopButtons();
  refreshShareLink();
  loadConfig();
  loadChara();
  setupDebug();
  loadScene();
}

/* 検証・外部連携用API */
window.YogenSlot = {
  REELS: REELS, STOCKS: STOCKS, NEGATIVE: NEGATIVE, ABSURD: ABSURD,
  buildOutcome: buildOutcome, shareText: shareText, shareUrl: shareUrl,
  shareTextQuote: shareTextQuote, shareTextPlain: shareTextPlain,
  shareQuoteUrl: shareQuoteUrl, sharePlainUrl: sharePlainUrl,
  drawCard: drawCard, prepareCard: prepareCard, spinAll: spinAll, stopReel: stopReel,
  get state() { return state; },
  get lastCard() { return lastCard; },
  get config() { return CONFIG; },
  setQuotePostUrl: function (url) { CONFIG.quotePostUrl = url || ''; refreshShareLink(); },
  force: function (name) {
    var p = FORCE_PRESETS[name];
    if (!p) return false;
    state.force = { parts: p.parts.slice(), premium: !!p.premium };
    state.forceReach = !!p.reach;
    spinAll();
    return true;
  },
  makeSample: function (a, b, c, opts) {
    var o = buildOutcome(a, b, c); o._parts = [a, b, c];
    return Promise.all([loadChara(), loadFonts()]).then(function (res) {
      var canvas = drawCard(o, o._parts, res[0], opts || {});
      return canvasToBlob(canvas).then(function (blob) {
        lastCard.blob = blob; lastCard.url = URL.createObjectURL(blob);
        lastCard.outcome = o; lastCard.canvas = canvas;
        return lastCard;
      });
    });
  }
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
