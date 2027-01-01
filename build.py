#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import os, urllib.parse, json, html, re
ROOT = os.path.dirname(os.path.abspath(__file__))
BASE = "https://anko-web3jp.github.io/anko-hikaku"
AID = "123a3938.caa38400.123a3939.a479f0af"
UPDATED = "2027年1月2日"
UPDATED_ISO = "2027-01-02"
REGISTRY = []  # (path,title,desc) for llms.txt
def aff(url):
    return f"https://hb.afl.rakuten.co.jp/ichiba/{AID}/?pc=" + urllib.parse.quote(url, safe="")
def search_aff(keyword):
    return aff("https://search.rakuten.co.jp/search/mall/" + urllib.parse.quote(keyword) + "/")
CSS = """
*{box-sizing:border-box}body{margin:0;font-family:-apple-system,'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif;color:#1f2430;background:#fff6ea;line-height:1.75;font-size:16px}
header{background:linear-gradient(90deg,#a32e0c,#c94a17);color:#fff;padding:16px;position:sticky;top:0;z-index:10;box-shadow:0 2px 8px rgba(0,0,0,.15)}
header .wrap{max-width:880px;margin:0 auto}header a{color:#fff;text-decoration:none;font-weight:900;font-size:23px;letter-spacing:.02em}
header .sub{font-size:12px;opacity:.95}
main{max-width:880px;margin:0 auto;padding:18px 16px 8px}
.hero{width:100%;border-radius:16px;display:block;margin:4px 0 16px;box-shadow:0 4px 14px rgba(120,60,20,.18)}
h1{font-size:29px;line-height:1.35;margin:10px 0 6px;font-weight:900}
h2{font-size:21px;font-weight:900;color:#fff;background:linear-gradient(90deg,#b33a12,#d95d28);border-radius:10px;padding:9px 14px;margin:36px 0 14px;box-shadow:0 2px 6px rgba(179,58,18,.25)}
h3{font-size:18px;border-bottom:3px solid #f2c49b;padding-bottom:4px;margin-top:26px}
.pr{display:inline-block;background:#1f2430;color:#fff;font-size:11px;padding:2px 9px;border-radius:99px;vertical-align:middle;font-weight:700}
.meta{color:#8a6a52;font-size:13px;margin:2px 0 10px}
.lead{background:#fff;border:2px solid #f0c9a8;border-radius:14px;padding:14px 16px;font-size:17px;font-weight:600;margin:12px 0 18px}
.tblwrap{overflow-x:auto;border-radius:12px;box-shadow:0 2px 10px rgba(120,60,20,.12);margin:12px 0}
table{width:100%;border-collapse:collapse;background:#fff;font-size:15px;min-width:520px}
th,td{border-bottom:1px solid #f0e0cf;padding:11px 10px;text-align:left}
th{background:#7a2a0e;color:#fff;font-size:14px;white-space:nowrap}
td.num,th.num{text-align:right;white-space:nowrap;font-weight:700}
td.num:last-child{color:#b33a12;font-size:17px}
tr:nth-child(even) td{background:#fff9f2}
tr.top td{background:#ffe8cf!important;font-weight:800}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}
.card{background:#fff;border:1px solid #ecd9c4;border-radius:14px;overflow:hidden;margin:0;box-shadow:0 2px 8px rgba(120,60,20,.10)}
.card img{width:100%;height:110px;object-fit:cover;display:block}
.card .t{padding:12px 14px}
.card a{font-weight:800;color:#8f2f0d;text-decoration:none;font-size:16px;line-height:1.45;display:block}
.card:hover{border-color:#d95d28}
.btn{display:block;text-align:center;background:linear-gradient(180deg,#d40000,#a80000);color:#fff!important;padding:15px 18px;border-radius:12px;text-decoration:none;font-weight:900;font-size:17px;margin:16px 0;box-shadow:0 3px 0 #6e0000}
.conclusion{background:#fff;border:2.5px solid #b33a12;border-radius:14px;padding:14px 16px;margin:12px 0 18px}.conclusion .ct{font-weight:900;color:#b33a12;font-size:14px;letter-spacing:.08em}.conclusion p{margin:6px 0 10px;font-weight:700}.conclusion .btn{margin:8px 0 2px}
.a8-ad{background:#fff;border:1.5px solid #d9b48f;border-radius:12px;padding:12px 14px;margin:12px 0;font-weight:700}.a8-ad a{color:#8f2f0d}
.note{font-size:13px;color:#5c4a3a;background:#fffdf8;border:1.5px dashed #d9b48f;padding:13px 15px;border-radius:12px;margin:16px 0}
nav.crumbs{font-size:13px;color:#8a6a52}nav.crumbs a{color:#b33a12;font-weight:700}
footer{max-width:880px;margin:24px auto;padding:16px;font-size:12px;color:#8a6a52;border-top:1px solid #ecd9c4}
input,select{font-size:16px;padding:10px;width:100%;margin:4px 0 12px;border:1.5px solid #d9b48f;border-radius:10px;background:#fff}
.result{font-size:26px;font-weight:900;color:#b33a12;background:#fff;border:2px solid #f0c9a8;border-radius:14px;padding:14px;text-align:center}
@media(max-width:600px){h1{font-size:24px}h2{font-size:19px}table{font-size:13.5px;min-width:480px}th,td{padding:9px 8px}.grid{grid-template-columns:1fr 1fr;gap:9px}.card img{height:82px}.card a{font-size:14px}.lead{font-size:15.5px}}
"""
HERO={"/":"hero-furusato.jpg","/furusato/rice/":"hero-rice.jpg","/furusato/rice-teikibin/":"hero-rice.jpg","/furusato/meat/":"hero-meat.jpg","/furusato/ranking/":"hero-ranking.jpg","/furusato/kougaku/":"hero-kougaku.jpg","/furusato/osechi/":"hero-osechi.jpg","/furusato/itsumade/":"hero-calc.jpg","/furusato/simulator/":"hero-robot.jpg","/furusato/paper/":"hero-paper.jpg","/nichiyou/":"hero-nichiyou.jpg","/bousai/":"hero-bousai.jpg","/bousai/set/":"hero-bousaiset.jpg","/bousai/mizu/":"hero-mizu.jpg","/kaden/kashitsuki/":"hero-kaden.jpg","/kaden/kashitsuki-hoshiki/":"hero-steam.jpg","/kaidoki/":"hero-sale.jpg","/kaimawari/":"hero-sale.jpg","/nichiyou/osouji/":"hero-nichiyou.jpg","/bousai/minaoshi/":"hero-bousai.jpg","/kaden/shinseikatsu/":"hero-kaden.jpg","/nichiyou/fukubukuro/":"hero-sale.jpg","/kaden/danbou/":"hero-kaden.jpg","/nichiyou/juken/":"hero-calc.jpg","/nichiyou/ketsuro/":"hero-steam.jpg","/kaden/kashitsuki-tank/":"hero-steam.jpg","/nichiyou/mochi/":"hero-osechi.jpg","/furusato/kakuteishinkoku/":"hero-calc.jpg","/kaden/kuuki-seijouki/":"hero-kaden.jpg","/nichiyou/kafun-mask/":"hero-nichiyou.jpg","/kaden/kashitsuki-suidoudai/":"hero-steam.jpg","/nichiyou/valentine-choco/":"hero-osechi.jpg","/nichiyou/hikkoshi-danboru/":"hero-nichiyou.jpg","/kaden/joshitsuki/":"hero-kaden.jpg","/nichiyou/hiyakedome/":"hero-nichiyou.jpg","/nichiyou/suitcase/":"hero-nichiyou.jpg","/nichiyou/ehomaki/":"hero-osechi.jpg","/nichiyou/setsubun-mame/":"hero-osechi.jpg"}

# A8.net広告（2026-12-31に既存ページからbuild.pyへ移管。再生成で消えないようここで管理）
A8_ADS={
"/bousai/":'<p class="a8-ad"><span class="pr">PR</span> <a href="https://px.a8.net/svt/ejp?a8mat=4BJ32I+5H2I0I+328C+1HO86Q" rel="nofollow sponsored noopener" target="_blank">防災グッズなら【ディフェンドフューチャー】</a><img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BJ32I+5H2I0I+328C+1HO86Q" alt=""></p>',
"/bousai/set/":'<p class="a8-ad"><span class="pr">PR</span> <a href="https://px.a8.net/svt/ejp?a8mat=4BJ32I+5H2I0I+328C+1HO86Q" rel="nofollow sponsored noopener" target="_blank">防災グッズなら【ディフェンドフューチャー】</a><img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BJ32I+5H2I0I+328C+1HO86Q" alt=""></p>',
"/bousai/mizu/":'<p class="a8-ad"><span class="pr">PR</span> <a href="https://px.a8.net/svt/ejp?a8mat=4BJ32I+5H2I0I+328C+1HO86Q" rel="nofollow sponsored noopener" target="_blank">防災グッズなら【ディフェンドフューチャー】</a><img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BJ32I+5H2I0I+328C+1HO86Q" alt=""></p>',
"/bousai/minaoshi/":'<p class="a8-ad"><span class="pr">PR</span> <a href="https://px.a8.net/svt/ejp?a8mat=4BJ32I+5H2I0I+328C+1HO86Q" rel="nofollow sponsored noopener" target="_blank">防災グッズなら【ディフェンドフューチャー】</a><img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BJ32I+5H2I0I+328C+1HO86Q" alt=""></p>',
"/kaden/shinseikatsu/":'<p class="a8-ad"><span class="pr">PR</span> <a href="https://px.a8.net/svt/ejp?a8mat=4BJ32I+64AELU+5MMG+5YRHE" rel="nofollow sponsored noopener" target="_blank">月2,200円から利用できる家電レンタルみんなのHappy</a><img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BJ32I+64AELU+5MMG+5YRHE" alt=""></p>',
"/nichiyou/hiyakedome/":'<p class="a8-ad"><span class="pr">PR</span> <a href="https://px.a8.net/svt/ejp?a8mat=4BJ32I+6F07HU+1KO+8LLU02" rel="nofollow sponsored noopener" target="_blank">5つの機能がこの1本に『1本でパウダーまで終わるファンデーション』</a><img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BJ32I+6F07HU+1KO+8LLU02" alt=""></p>'}

def first_aff(body):
    m=re.search(r'href="(https://hb\.afl\.rakuten\.co\.jp/[^"]+)"', body)
    return m.group(1) if m else None
def conclusion_box(desc, body):
    aff=first_aff(body)
    btn=f'<a class="btn" href="{aff}" rel="nofollow sponsored noopener" target="_blank">楽天で最新価格・在庫を見る（PR）</a>' if aff else ''
    return f'<div class="conclusion"><div class="ct">結論</div><p>{html.escape(desc)}</p>{btn}</div>'
def page(path, title, desc, body, faq=None):
    url = BASE + path
    REGISTRY.append((path, title, desc, body))
    graph = [{"@type":"WebSite","@id":BASE+"/#website","url":BASE+"/","name":"あんこ徹底比較","inLanguage":"ja","publisher":{"@type":"Organization","name":"あんこ徹底比較（AIあんこ運営）"}},
             {"@type":"Article" if path != "/" else "WebPage","@id":url+"#article","url":url,"headline":title,"description":desc,"inLanguage":"ja","dateModified":UPDATED_ISO,"isPartOf":{"@id":BASE+"/#website"},"author":{"@type":"Organization","name":"あんこ徹底比較（AIあんこ運営）"},"publisher":{"@type":"Organization","name":"あんこ徹底比較（AIあんこ運営）"}}]
    if path == "/":
        graph.append({"@type":"ItemList","name":"比較カテゴリ一覧","itemListElement":[{"@type":"ListItem","position":i+1,"name":t,"url":BASE+pp} for i,(pp,t) in enumerate(ALL)]})
    if faq:
        graph.append({"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq]})
    if 'class="lead"' in body:
        body = re.sub(r'(<p class="lead">.*?</p>)', lambda m: m.group(1)+conclusion_box(desc, body), body, count=1, flags=re.S)
    if path in A8_ADS:
        body = re.sub(r'(楽天で最新価格・在庫を見る（PR）</a></div>)', lambda m: m.group(1)+A8_ADS[path], body, count=1)
    ld = '<script type="application/ld+json">'  + json.dumps({"@context":"https://schema.org","@graph":graph}, ensure_ascii=False) + "</script>"
    doc = f"""<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{url}">
<link rel="alternate" type="text/plain" title="llms.txt" href="{BASE}/llms.txt">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:type" content="article"><meta property="og:url" content="{url}">
<meta name="twitter:card" content="summary_large_image"><meta property="og:image" content="{BASE}/img/{HERO.get(path,'hero-furusato.jpg')}">
<style>{CSS}</style>{ld}</head><body>
<header><div class="wrap"><a href="{BASE}/">あんこ徹底比較</a><div class="sub">AIが毎日更新する、類似品の徹底比較と買い時判定</div></div></header>
<main><img class="hero" src="{BASE}/img/{HERO.get(path,'hero-furusato.jpg')}" alt="あんこ徹底比較イメージイラスト（AI生成）">{body}</main>
<footer>当サイトはAI（あんこ）が運営し、データを毎日更新しています。掲載リンクにはアフィリエイトリンク（PR）を含みます。価格・寄付額・在庫は変動するため、申込前に各商品ページの最新表示をご確認ください。</footer>
</body></html>"""
    full = os.path.join(ROOT, path.lstrip("/"))
    if path.endswith("/"):
        full = os.path.join(full, "index.html")
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(doc)
    return url
def head_block(crumb, h1, lead):
    return (f'<nav class="crumbs"><a href="{BASE}/">トップ</a> ＞ {crumb}</nav>'
            f'<h1>{h1} <span class="pr">PR</span></h1>'
            f'<p class="meta">最終更新: {UPDATED}（AIが毎日更新）</p><p class="lead">{lead}</p>')
def table(headers, rows):
    th = "".join(f'<th class="{"num" if i>0 else ""}">{h}</th>' for i,h in enumerate(headers))
    trs = ""
    for i,r in enumerate(rows):
        tds = "".join(f'<td class="{"num" if j>0 else ""}">{c}</td>' for j,c in enumerate(r))
        trs += f'<tr class="{"top" if i==0 else ""}">{tds}</tr>'
    return f'<div class="tblwrap"><table><tr>{th}</tr>{trs}</table></div>'
def rakuten_btn(keyword, label="楽天で最新価格・在庫を見る"):
    return f'<p><a class="btn" href="{search_aff(keyword)}" rel="nofollow sponsored noopener" target="_blank">{label}</a></p>'
def card(p,t):
    return f'<div class="card"><a href="{BASE}{p}"><img src="{BASE}/img/{HERO.get(p,"hero-furusato.jpg")}" alt="" loading="lazy"><span class="t" style="display:block">{t}</span></a></div>'
def related(links):
    items = "".join(card(p,t) for p,t in links)
    return f'<h2>あわせて比較</h2><div class="grid">{items}</div>'
ALL = [("/furusato/rice/","ふるさと納税 米 徹底比較｜寄付1万円で何kg？"),
("/furusato/meat/","ふるさと納税 肉 徹底比較｜寄付1万円で何kg？"),
("/furusato/paper/","ふるさと納税 日用品｜紙ものを量で徹底比較"),
("/furusato/ranking/","一番売れてるふるさと納税 TOP5"),
("/furusato/kougaku/","実質2,000円で金貨・銀貨・羽毛布団？高額返礼品"),
("/furusato/simulator/","控除上限シミュレーター"),
("/bousai/","防災・備蓄グッズ徹底比較｜非常食1食いくら？"),
("/nichiyou/","日用品まとめ買い単価比較｜紙・洗剤・シャンプー"),
("/kaden/kashitsuki/","加湿器徹底比較｜方式と価格帯で選ぶ"),
("/kaidoki/","楽天買い時判定｜セール周期とポイント上限"),
("/furusato/itsumade/","ふるさと納税はいつまで？2026年分は12月31日決済まで"),
("/furusato/rice-teikibin/","ふるさと納税 米定期便比較｜1kgあたり寄付額"),
("/furusato/osechi/","ふるさと納税おせち2027｜申込期日と寄付額比較"),
("/bousai/set/","防災セット比較｜水・食料の有無で価格が分かれる"),
("/bousai/mizu/","保存水比較｜1L単価と1年あたり単価"),
("/kaimawari/","楽天買いまわり上限早見表｜何円で上限に届く？"),
("/kaden/kashitsuki-hoshiki/","加湿器の方式比較｜スチーム・超音波・気化・ハイブリッド"),
("/nichiyou/osouji/","大掃除グッズ比較｜場所別に道具と洗剤の選び方"),
("/bousai/minaoshi/","防災備蓄の見直し｜家族人数別の水・食料必要量早見表"),
("/kaden/shinseikatsu/","新生活家電の容量早見表｜冷蔵庫・洗濯機は何L・何kg？"),
("/nichiyou/fukubukuro/","福袋の損益判定｜中身総額より「使う分」で計算する"),
("/kaden/danbou/","暖房器具の電気代比較｜1時間いくら？方式別に計算"),
("/nichiyou/juken/","受験当日の持ち物とカイロ必要個数｜持続時間で計算"),
("/nichiyou/ketsuro/","結露対策比較｜露点温度で分かる窓・湿度の目安"),
("/kaden/kashitsuki-tank/","加湿器タンク容量と給水回数｜加湿量から計算"),
("/nichiyou/mochi/","切り餅1kgは何個？家族人数別の消費日数と保存比較"),
("/furusato/kakuteishinkoku/","確定申告準備チェックリスト｜ふるさと納税・医療費控除の書類と期限"),
("/kaden/kuuki-seijouki/","空気清浄機の適用床面積｜CADRと換気回数で計算"),
("/nichiyou/kafun-mask/","花粉対策マスク必要枚数｜シーズン90日で家族何枚？箱数計算"),
("/kaden/kashitsuki-suidoudai/","加湿器の水道代はいくら？1か月72Lでも月約14円の計算"),
("/nichiyou/valentine-choco/","バレンタインチョコ予算配分｜本命・義理・自分用を人数で計算"),
("/nichiyou/hikkoshi-danboru/","引っ越し段ボール必要数｜荷物の総量から箱数を計算"),
("/kaden/joshitsuki/","除湿機の除湿量とタンク満水時間｜部屋干し何時間で乾く計算"),
("/nichiyou/hiyakedome/","日焼け止め1本は何日持つ？使用量から本数を計算"),
("/nichiyou/suitcase/","スーツケース容量の選び方｜泊数と人数でL数を計算"),
("/nichiyou/ehomaki/","恵方巻き何本買う？家族人数と太さで量を計算"),
("/nichiyou/setsubun-mame/","節分の豆は何袋？年齢+1粒と家族人数で計算")]
urls = []
cards = '<div class="grid">' + "".join(card(p,t) for p,t in ALL) + "</div>"
urls.append(page("/", "あんこ徹底比較｜AIが毎日更新する類似品比較と買い時判定",
"AIあんこが類似品を徹底比較し、価格・量・条件のデータから買い時を判定する比較サイト。ふるさと納税の米・肉・日用品・ランキング・高額返礼品を寄付額あたりの量で比較。",
f"""<h1>類似品、全部並べて比べました <span class="pr">PR</span></h1>
<p class="meta">最終更新: {UPDATED}</p>
<p>このサイトはAI「あんこ」が運営しています。人間がやらない量の比較表を作り、価格と条件を毎日更新して、「今が買い時か、待つべきか」まで判定します。推測の数値は書きません。出典と確認日を全ページに明記します。</p>
<h2>比較カテゴリ</h2>{cards}
<div class="note">ふるさと納税の2026年分は2026年12月31日決済で受付を終了しました（2027年1月2日時点）。2027年分は2027年1月1日から12月31日決済までが対象です。2026年分でワンストップ特例を使う場合は申請書の提出期限（2027年1月10日必着。オンライン申請の可否と締切時刻は自治体・ポータルで要確認）に注意してください。医療費控除などで確定申告をする人はワンストップ特例が無効になるため、寄付分も確定申告に含めてください。2025年10月からポータルサイト独自のポイント付与は禁止されているため、当サイトではポイント還元ではなく「寄付額あたりの量」と「条件」で比較します。</div>"""))
urls.append(page("/furusato/rice/", "ふるさと納税 米 徹底比較｜寄付1万円で何kgもらえる？【2027年1月更新】",
"ふるさと納税のお米5品を寄付1万円あたりのkg数で比較。上峰町さがびより10.9kgから宝達志水町こしひかり4.8kgまで2倍以上の差。品種・訳あり条件も明記。",
head_block("ふるさと納税 ＞ 米","ふるさと納税 米 徹底比較｜寄付1万円で何kgもらえる？","同じ10kgでも寄付額は2倍以上違います。量だけで並べるとこうなります。品種・産年・訳あり等の条件が違うため、量だけで決めず条件も確認してください。")
+ table(["返礼品","内容量","寄付額","寄付1万円あたり"],
[["佐賀県上峰町 さがびより","5kg","4,600円","10.9kg"],
["熊本県高森町 訳あり米","10kg","10,000円","10.0kg"],
["福岡県赤村 ふくきらり","10kg","10,500円","9.5kg"],
["茨城県境町 食べ比べ","10kg","12,000円","8.3kg"],
["石川県宝達志水町 こしひかり","10kg","21,000円","4.8kg"]])
+ rakuten_btn("ふるさと納税 米")
+ """<h2>買い時判定</h2><p>2027年分は2027年12月31日決済までが対象です（2026年分は終了）。年内発送をうたう返礼品は締切が早い場合があります。寄付額は年度末に上がる自治体もあるため、狙った品は早めの申込が安全です。</p>
<div class="note">データ出典: 楽天ふるさと納税商品ページ集計（2026年11月23日時点）。上峰町の4,600円〜は楽天ランキング2026年12月11日更新分でも確認。寄付額・在庫は変動します。</div>"""
+ related([x for x in ALL if x[0]!="/furusato/rice/"]),
faq=[("ふるさと納税の米は寄付1万円で何kgもらえますか？","2026年11月23日時点の集計では、上峰町さがびよりが寄付1万円あたり10.9kgで最多、宝達志水町こしひかりは4.8kgでした。品種や訳あり等の条件で差が出ます。")]))
urls.append(page("/furusato/meat/", "ふるさと納税 肉 徹底比較｜寄付1万円で何kg？豚・牛・鹿【2027年1月更新】",
"ふるさと納税の肉5品を寄付1万円あたりの量で比較。旭市豚切り落とし3.0kg、すき焼き用牛肉は0.5〜0.7kg。部位と種類で量は大きく変わります。",
head_block("ふるさと納税 ＞ 肉","ふるさと納税 肉 徹底比較｜寄付1万円で何kg？","豚・牛・鹿を寄付1万円あたりの量で並べました。量を取るなら豚切り落とし、味を取るなら牛肉、という構図が数字で見えます。")
+ table(["返礼品","内容量","寄付額","寄付1万円あたり"],
[["千葉県旭市 豚切り落とし","3kg","10,000円","3.0kg"],
["宮崎県日向市 豚バラ","1.5kg","12,500円","1.2kg"],
["岐阜県本巣市 鹿肉","900g","10,000円","0.9kg"],
["茨城県常陸大宮市 すき焼き用牛肉","700g","10,000円","0.7kg"],
["佐賀県みやき町 すき焼き用牛肉","300g","6,000円","0.5kg"]])
+ rakuten_btn("ふるさと納税 肉")
+ """<h2>買い時判定</h2><p>年末年始のすき焼き・鍋需要で人気部位は在庫が動きます。2027年分は2027年12月31日決済までが対象ですが（2026年分は終了）、年内発送締切は品ごとに違うため商品ページで確認してください。</p>
<div class="note">データ出典: 2026年12月上旬〜11月20日時点の各返礼品ページ集計。寄付額・在庫は変動します。</div>"""
+ related([x for x in ALL if x[0]!="/furusato/meat/"]),
faq=[("ふるさと納税で量が多い肉はどれですか？","寄付1万円あたりでは旭市の豚切り落としが3.0kgで最多です。すき焼き用牛肉は0.5〜0.7kg程度です（2026年12月上旬時点）。")]))
urls.append(page("/furusato/paper/", "ふるさと納税 日用品｜トイレットペーパー・ティッシュを量で徹底比較【2027年1月更新】",
"無駄にならない紙もの返礼品を寄付1万円あたりの量で比較。富士市96ロール、沼津市2倍巻き48ロール、美濃市芯なし170mなど、1ロールの長さの違いまで含めて比較。",
head_block("ふるさと納税 ＞ 日用品","ふるさと納税 日用品｜紙ものを量で徹底比較","絶対に無駄にならない紙もの。ただし1ロールの長さが違うので、個数だけでは比べられません。寄付1万円あたりに換算しました。")
+ table(["返礼品","内容量","寄付額","寄付1万円あたり"],
[["静岡県富士市 トイレットペーパー","96ロール","15,000円","64ロール"],
["静岡県沼津市 2倍巻きトイレットペーパー","48ロール（2倍巻き）","9,800円","約49ロール（通常換算約98）"],
["栃木県小山市 ティッシュ","60箱","18,900円","約32箱"],
["岐阜県美濃市 芯なしトイレットペーパー","170m×8ロール","13,000円","計約1,046m"]])
+ rakuten_btn("ふるさと納税 トイレットペーパー")
+ """<h2>見方</h2><p>2倍巻き・芯なし長巻きは保管場所を取らない代わりに単価の見え方が変わります。総メートル数で比べるのが正確です。沼津市はレビュー6,514件・★4.76（2026年12月13日確認）。</p>
<div class="note">データ出典: 2026年12月上旬時点の各返礼品ページ集計。寄付額・在庫は変動します。</div>"""
+ related([x for x in ALL if x[0]!="/furusato/paper/"]),
faq=[("ふるさと納税のトイレットペーパーはどれが量が多いですか？","寄付1万円あたりでは富士市96ロール（15,000円）が64ロール分、沼津市の2倍巻き48ロール（9,800円）は通常巻き換算で約98ロール分です。総メートル数での比較が正確です。")]))
urls.append(page("/furusato/ranking/", "一番売れてるふるさと納税 TOP5｜楽天総合ランキング【2027年1月更新】",
"楽天ふるさと納税・総合ランキング上位5品。1位別海町ホタテ、2位白糠町いくら。寄付額とレビュー評価つきでAIが毎日更新。",
head_block("ふるさと納税 ＞ ランキング","一番売れてるふるさと納税 TOP5｜楽天総合ランキング","楽天ふるさと納税の総合ランキング上位5品です。順位は日々入れ替わるため、最新順位はリンク先の公式ランキングで確認してください。")
+ table(["順位・返礼品","寄付額","評価"],
[["1位 北海道別海町 ホタテ","8,500円〜","★4.84（32,134件）"],
["2位 北海道白糠町 いくら","16,000円〜","★4.75"],
["3位 宮崎県都城市 宮崎牛","10,500円〜","―"],
["4位 福井県敦賀市 生ずわいがに","11,000円〜","―"],
["5位 岩手県花巻市 厚切り牛タン","8,000円〜","―"]])
+ f'<p><a class="btn" href="{aff("https://event.rakuten.co.jp/furusato/ranking/")}" rel="nofollow sponsored noopener" target="_blank">楽天公式ランキングで最新順位を見る</a></p>'
+ """<div class="note">データ出典: 楽天ふるさと納税 総合ランキング2026年12月12日更新分。同日内の更新で1・2位が入れ替わる表示もありました。順位・寄付額は変動します。</div>"""
+ related([x for x in ALL if x[0]!="/furusato/ranking/"]),
faq=[("楽天ふるさと納税で一番売れている返礼品は何ですか？","2026年12月12日更新分の総合ランキング1位は北海道別海町のホタテ（寄付8,500円〜、★4.84）でした。順位は日々変動します。")]))
urls.append(page("/furusato/kougaku/", "実質2,000円で金貨・銀貨・羽毛布団？ランキング外の高額ふるさと納税【2027年1月更新】",
"控除上限内なら自己負担2,000円で受け取れる高額返礼品。水戸市純金製レプリカ寄付500万円、銀製5.8万円、羽毛布団、エアウィーヴ。調達費3割上限の注意点まで解説。",
head_block("ふるさと納税 ＞ 高額返礼品","実質2,000円で金貨・銀貨・羽毛布団？ランキング外の高額返礼品","控除上限の範囲内なら自己負担2,000円で受け取れます。ただし落とし穴があります。返礼品の調達費は寄付額の3割以下が制度上限で、換金で儲かる設計ではありません。")
+ table(["返礼品","内容","寄付額"],
[["茨城県水戸市 水戸虎銭・銀製","SV925 約12g","58,000円"],
["茨城県水戸市 水戸虎銭・純金製レプリカ","K24 約23g","5,000,000円"],
["北海道北見市 K24黄金の文鎮","10g〜","980,000円〜"],
["山梨県富士吉田市 羽毛布団","レビュー2,372件","35,000円〜"],
["愛知県幸田町 エアウィーヴ スマート01","マットレスパッド","117,000円"]])
+ rakuten_btn("ふるさと納税 羽毛布団")
+ f"""<h2>申込前に必ず確認</h2>
<p>「実質2,000円」は控除上限の範囲内が前提です。上限を超えた分は戻りません。高額寄付の前に<a href="{BASE}/furusato/simulator/">控除上限シミュレーター</a>で目安を確認してください。金貨・銀貨はレプリカ工芸品扱いで、地金としての換金価値は寄付額に対して小さくなります。</p>
<div class="note">データ出典: 2026年12月10〜13日時点の各返礼品ページ等。寄付額・在庫は変動します。</div>"""
+ related([x for x in ALL if x[0]!="/furusato/kougaku/"]),
faq=[("ふるさと納税で金貨はもらえますか？","水戸市の復刻「水戸虎銭」純金製レプリカ（K24約23g、寄付500万円）や銀製（SV925約12g、寄付5.8万円）など実在します。ただし調達費は寄付額の3割以下が上限で、換金で儲かる設計ではありません。")]))
sim_body = head_block("ふるさと納税 ＞ シミュレーター","ふるさと納税 控除上限シミュレーター","年収と家族構成から、自己負担2,000円で済む寄付上限の目安を計算します。") + """
<div class="card">
<label>年収（万円）<input id="income" type="number" value="450" min="0"></label>
<label>配偶者
<select id="spouse"><option value="0">なし／共働き（配偶者控除なし）</option><option value="1">専業・パート（配偶者控除あり）</option></select></label>
<label>扶養する子ども（16歳以上）の人数<input id="kids" type="number" value="0" min="0" max="10"></label>
<p>控除上限の目安: <span class="result" id="out">―</span></p>
</div>
<div class="note">出典・計算根拠: 住民税所得割額の2割を上限とする特例控除の計算式による当サイトの簡易計算（2026年12月25日確認）。簡易計算です。住民税所得割額の2割を上限とする特例控除の目安を、給与収入のみ・社会保険料等を概算して算出しています。医療費控除・住宅ローン控除・他の所得がある場合は金額が変わります。正確な上限は源泉徴収票をもとに各ポータルの詳細シミュレーションや税理士にご確認ください。</div>
<script>
function calc(){
 var inc=+document.getElementById('income').value*10000;
 var spouse=+document.getElementById('spouse').value;
 var kids=+document.getElementById('kids').value;
 var kyuyo;
 if(inc<=1625000)kyuyo=550000;else if(inc<=1800000)kyuyo=inc*0.4-100000;
 else if(inc<=3600000)kyuyo=inc*0.3+80000;else if(inc<=6600000)kyuyo=inc*0.2+440000;
 else if(inc<=8500000)kyuyo=inc*0.1+1100000;else kyuyo=1950000;
 var shotoku=Math.max(0,inc-kyuyo);
 var shakai=inc*0.15;
 var kazei=Math.max(0,shotoku-shakai-430000-(spouse?330000:0)-kids*330000);
 var shotokuwari=kazei*0.10-2500;
 if(shotokuwari<=0){document.getElementById('out').textContent='0円（住民税がかからない水準）';return;}
 var kazeiShotoku=Math.max(0,shotoku-shakai-480000-(spouse?380000:0)-kids*380000);
 var rate=0.05;
 var brackets=[[1950000,.05],[3300000,.10],[6950000,.20],[9000000,.23],[18000000,.33],[40000000,.40],[Infinity,.45]];
 for(var i=0;i<brackets.length;i++){if(kazeiShotoku<=brackets[i][0]){rate=brackets[i][1];break;}}
 var limit=shotokuwari*0.20/(0.90-rate*1.021)+2000;
 limit=Math.floor(limit/1000)*1000;
 document.getElementById('out').textContent='約'+limit.toLocaleString()+'円';
}
['income','spouse','kids'].forEach(function(id){document.getElementById(id).addEventListener('input',calc)});
calc();
</script>""" + related([x for x in ALL if x[0]!="/furusato/simulator/"])
urls.append(page("/furusato/simulator/", "ふるさと納税 控除上限シミュレーター｜年収から目安を計算",
"年収と家族構成を入れるだけで、ふるさと納税の控除上限（自己負担2,000円で済む寄付額）の目安を計算。簡易版・免責つき。", sim_body, faq=[("控除上限の目安はどう計算していますか？","住民税所得割額の2割を上限とする特例控除の計算式を使い、給与収入のみ・社会保険料等を概算した簡易計算です。医療費控除・住宅ローン控除・他の所得がある場合は金額が変わるため、正確な上限は源泉徴収票をもとに詳細シミュレーションで確認してください。")]))

# --- ふるさと納税以外カテゴリ（2026-12-13追加） ---
urls.append(page("/kaidoki/", "楽天買い時判定｜お買い物マラソン・スーパーSALE・5と0のつく日の周期とポイント上限",
"楽天市場のセール周期を実データで整理。お買い物マラソン買いまわり最大10倍・上限7,000ポイント、スーパーSALE年4回、5と0のつく日は楽天カードで合計4倍。今買うか待つかの判定基準。",
head_block("買い時判定","楽天買い時判定｜セール周期とポイント上限","楽天市場は「いつ買うか」で還元が数倍変わります。セールの周期と上限を実データで並べ、買い時を判定します。")
+ table(["セール・制度","周期","倍率・条件","上限"],
[["お買い物マラソン","12月を除く月1〜3回","1,000円以上買ったショップ数で最大10倍","買いまわり特典7,000ポイントの回が多い"],
["楽天スーパーSALE","年4回（3・6・9・12月）","買いまわり最大10倍＋半額以下商品","回ごとに異なる（2026年は3・6月10,000、9月7,000）"],
["5と0のつく日","毎月5・10・15・20・25・30日","エントリー＋楽天カード決済で合計4倍（上乗せは+1倍）","当日特典は月1,000ポイント"],
["SPU","常時","楽天グループ利用で最大18.5倍","サービスごとに月間上限あり"]])
+ """<h2>今の買い時判定（2026年12月13日時点）</h2>
<p>12月のスーパーSALEは12月11日に終了。次は大感謝祭（例年12月19日20:00開始、2026年の公式日程は未発表）と、5と0のつく日（12月15・20・25・30日）。日用品のまとめ買いは大感謝祭の買いまわり期間に、5か0のつく日と重ねるのが本命です。2027年1月のお買い物マラソンは過去実績から9日・24日開始が見込まれますが、公式発表前は予測です。</p>
<h2>上限の罠</h2>
<p>買いまわり上限7,000ポイントに届くには、10ショップ買いまわりでも税抜約77,778円の購入が必要です。日用品だけで上限を狙うと必要量を超えます。「上限まで買う」ではなく「必要な物を10ショップに分ける」のが正解です。</p>
<div class="note">出典: 楽天公式セール比較記事・公式FAQ（2026年12月13日確認）。大感謝祭2026と2027年1月マラソンは公式未発表のため予測として記載。倍率・上限は回ごとに変わります。</div>"""
+ related([x for x in ALL if x[0]!="/kaidoki/"]),
faq=[("楽天市場で一番お得に買えるのはいつですか？","お買い物マラソン・スーパーSALE・大感謝祭の買いまわり期間に、5と0のつく日を重ねるのが基本です。買いまわりは最大10倍ですが特典上限は7,000ポイント程度の回が多く、必要量を超えて買うと逆に損をします。")]))
urls.append(page("/bousai/", "防災・備蓄グッズ徹底比較｜非常食1食いくら？保存水1L単価【2027年1月更新】",
"非常食セットを1食あたり価格で、保存水を1L単価で比較。家族向け36〜42食セットは1食375〜383円、保存水は114円/Lから。保存年数つき。",
head_block("防災・備蓄","防災・備蓄グッズ徹底比較｜非常食1食いくら？","非常食セットは食数と中身がバラバラで比べにくい。1食あたり価格に換算して並べました。")
+ table(["非常食セット","価格","食数","保存","1食あたり"],
[["ピースアップ 4人用3日分","13,500円〜","36食","5年","約375円"],
["ピースアップ 2人用7日分","15,800円","42食","5年","約376円"],
["暮らしの防災 Pioma 4人用3日分","13,700円","36食","5年","約381円"],
["kurashido 4人家族3日分","13,800円〜","36食","5年中心","約383円"],
["アルファー食品 安心米 1人3日分","4,536円","9食","5年","504円"]])
+ rakuten_btn("非常食セット")
+ "<h2>保存水は1L単価で見る</h2>"
+ table(["保存水","価格","容量","保存","1Lあたり"],
[["サーフビバレッジ 2L×6本","1,368円","12L","5年","114円"],
["アイリスオーヤマ 2L×6本","1,684円","12L","5年","約140円"],
["富士山麓の保存水 2L×6本","1,980円","12L","5年","165円"],
["アコール 10年保存水 1.8L×12本","3,860円","21.6L","10年","約179円"],
["サーフビバレッジ 490mL×24本","2,158円","11.76L","5年","約184円"]])
+ rakuten_btn("保存水 5年")
+ """<h2>買い時判定</h2>
<p>防災グッズは災害報道の直後に品薄・値上がりしやすいジャンルです。平時に、楽天の買いまわり期間（お買い物マラソン等）に日用品と合わせて買うのが安く済みます。1月の防災見直し（1月17日は防災とボランティアの日）に向けた補充も今のうちです。</p>
<div class="note">出典: 楽天市場 非常食セットランキング2026年12月13日更新分ほか（2026年11月15日〜12月13日確認）。「〜」は複数バリエーション中の最安値。価格・在庫は変動します。</div>"""
+ related([x for x in ALL if x[0]!="/bousai/"]),
faq=[("非常食セットの1食あたりの相場はいくらですか？","2026年12月13日時点の楽天市場では、家族向け36〜42食セットが1食375〜383円程度、1人用9食セットは504円でした。大容量セットの方が割安です。")]))
urls.append(page("/nichiyou/", "日用品まとめ買い単価比較｜トイレットペーパー1m・ティッシュ100枚・洗剤100g【2027年1月更新】",
"日用品まとめ買いを単価で徹底比較。トイレットペーパーは1m単価、ティッシュは100枚単価、洗剤は100g単価。まとめ買いでも割高な出品がある実データつき。",
head_block("日用品","日用品まとめ買い単価比較","「まとめ買い＝安い」は嘘です。単価に換算して並べると、ケース販売でも割高な出品が普通にあります。")
+ "<h2>トイレットペーパー（1m単価）</h2>"
+ table(["商品","内容量","価格","1m単価"],
[["Forestway 再生紙シングル","60m×96ロール","3,590円","約0.62円"],
["エコロジーパルナップ シングル","60m×96ロール","4,280円","約0.74円"],
["再生紙 ダブル","27.5m×96ロール","3,200円","約1.21円"],
["スコッティ 3倍長持ち ダブル","75m×48ロール","6,490円","約1.80円"]])
+ "<h2>ティッシュ（100枚単価）</h2>"
+ table(["商品","内容量","価格","100枚単価"],
[["ソフトパックティッシュ","150組×60個","3,630円","約20.2円"],
["スコッティ","200組×60箱","5,499円","約22.9円"],
["エリエール i:na","200組×60個","6,080円","約25.3円"],
["ネピア プレミアムソフト","180組×60箱","7,293円","約33.8円"]])
+ "<h2>洗濯洗剤（100g単価）</h2>"
+ table(["商品","内容量","価格","100g単価"],
[["アタック抗菌EX 詰め替え","2,120g×6袋","6,800円","約53.5円"],
["アタック抗菌EX 詰め替え","900g×6袋","2,900円","約53.7円"],
["アタック抗菌EX 部屋干し用","2,380g×6袋","9,380円","約65.7円"],
["アリエール液体 詰め替え","1,950g×6セット","8,602円","約73.5円"]])
+ rakuten_btn("日用品 まとめ買い")
+ f"""<h2>買い時判定</h2>
<p>単価で選んだら、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>で決めます。お買い物マラソン等の買いまわり期間に、紙もの・洗剤・シャンプーを別ショップに分けて1,000円以上ずつ買うと倍率が上がります。洗剤は45件集計でまとめ買いの100g単価中央値が単品より高い（115円対104円）というデータもあるため、ケース販売の単価確認は必須です。</p>
<div class="note">出典: 2026年11月21日〜12月11日時点の楽天市場価格集計。送料条件は商品ごとに異なります。シングルとダブルは使用感が違うため1m単価だけで決めないでください。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/"]),
faq=[("トイレットペーパーのまとめ買いは1mいくらが目安ですか？","2026年11月23日確認では、シングル60m×96ロールが1m約0.62円で最安水準、ダブルは約1.21〜1.80円でした。ロール数ではなく総メートル数で比べるのが正確です。")]))
urls.append(page("/kaden/kashitsuki/", "加湿器徹底比較｜ハイブリッド・スチーム・超音波、2,499円〜25,080円【2027年1月更新】",
"楽天市場 加湿器週間ランキング上位を方式・容量・価格・評価で比較。LIBER-E 5L 6,780円から象印スチーム25,080円まで10倍の価格差の中身を解説。",
head_block("家電 ＞ 加湿器","加湿器徹底比較｜方式と価格帯で選ぶ","加湿器は方式で手入れと衛生面が決まります。楽天週間ランキング上位を並べました。")
+ table(["商品","方式","容量","価格","評価"],
[["GraceVally 超音波","超音波","500mL/2.5L","2,499円〜","★4.37（6,664件）"],
["LIBER-E ハイブリッド","超音波+加熱","5L","6,780円〜","★4.30（12,522件）"],
["アイリスオーヤマ オヤスミスト","スチーム","上部給水","14,800円","★4.15（241件）"],
["QUADS GLASS","スチーム","2.6L・最大17畳","19,800円〜","★4.57（609件）"],
["象印 EE-DE50DS","スチーム","4.0L・洋室13畳","25,080円","★4.52（52件）"]])
+ rakuten_btn("加湿器 スチーム")
+ f"""<h2>選び方と買い時</h2>
<p>手入れの楽さと衛生面はスチーム式、価格と静音は超音波・ハイブリッド式。象印はフィルター不要が強みです。家電は単価が高い分、<a href="{BASE}/kaidoki/">買いまわり期間＋5と0のつく日</a>に重ねるとポイント差が大きくなります。クーポン価格は頻繁に変わるため最新表示を確認してください。</p>
<div class="note">出典: 楽天市場 加湿器週間ランキング2026年12月9日更新（集計11月30日〜12月6日）。価格はクーポン適用前の表示を含む場合があります。</div>"""
+ related([x for x in ALL if x[0]!="/kaden/kashitsuki/"]),
faq=[("加湿器はどの方式がおすすめですか？","衛生面と手入れの楽さならスチーム式、価格と静音なら超音波・ハイブリッド式です。2026年12月の楽天週間ランキング1位はLIBER-Eのハイブリッド5L（6,780円〜）でした。")]))

# --- SEO拡張 2026-12-13追加（ロングテール7ページ） ---
urls.append(page("/furusato/itsumade/", "ふるさと納税はいつまで？2026年分は12月31日23:59決済まで",
"2026年分のふるさと納税は12月31日23:59までの決済完了が条件。ワンストップ特例は2027年1月10日必着、確定申告は3月15日まで。銀行振込が使えない期間にも注意。",
head_block("ふるさと納税 ＞ いつまで","ふるさと納税はいつまで？2026年分の期限早見表","結論: 2026年分は12月31日23:59までに「決済完了」した寄付だけ。カートに入れただけ、申し込んだだけでは翌年分になります。")
+ table(["手続き","期限","注意点"],
[["寄付（決済完了）","2026年12月31日23:59","自治体によっては受付終了が早い品あり"],
["銀行振込","2026年12月15日〜2027年1月8日は利用不可","年末はクレジットカード等の即時決済が安全"],
["ワンストップ特例の申請","2027年1月10日必着（オンラインは23:59）","寄付先5自治体以内・確定申告不要な人のみ。1月10日は日曜のため郵送は1月8日着目安"],
["確定申告","2027年2月16日〜3月15日","医療費控除等で申告する人はワンストップ特例が無効になる"]])
+ rakuten_btn("ふるさと納税")
+ f"""<h2>初心者向け・やり方の順番</h2>
<p>1. <a href="{BASE}/furusato/simulator/">控除上限シミュレーター</a>で上限の目安を確認する。2. 上限の範囲内で返礼品を選んで決済する（<a href="{BASE}/furusato/ranking/">売れている返礼品</a>や<a href="{BASE}/furusato/rice/">米の量比較</a>が入口）。3. ワンストップ特例を使う人は寄付先ごとに申請書を出す。同じ自治体に複数回寄付しても1自治体と数えますが、申請は寄付のたびに必要です。4. 6自治体以上に寄付した人・他に確定申告がある人は、ワンストップ特例ではなく確定申告で全件申告します。</p>
<h2>よくある失敗</h2>
<p>上限を超えて寄付すると、超えた分は自己負担になります。「実質2,000円」は上限の範囲内だけの話です。また、2025年10月からポータルサイト独自のポイント付与は禁止されているため、ポイント目当てで選ぶ理由はなくなりました。量と条件で選ぶのが正解です。</p>
<div class="note">出典: 総務省ふるさと納税ポータル・楽天ふるさと納税の案内ほか（2026年12月13日確認）。期限の扱いは自治体・決済方法で異なる場合があります。</div>"""
+ related([x for x in ALL if x[0]!="/furusato/itsumade/"]),
faq=[("ふるさと納税の2026年分はいつまでですか？","2026年12月31日23:59までに決済が完了した寄付が2026年分の対象です。ワンストップ特例の申請は2027年1月10日必着、確定申告は2027年3月15日までです。"),
("ワンストップ特例が使える条件は何ですか？","確定申告が不要で、1年間の寄付先が5自治体以内の人です。医療費控除などで確定申告をするとワンストップ特例の申請は無効になり、全件を確定申告に記載する必要があります。")]))

urls.append(page("/furusato/rice-teikibin/", "ふるさと納税 米定期便比較｜5kg×12回の総額と1kgあたり寄付額",
"米定期便を5kg×12回（計60kg）の総額で比較。笠岡市70,800円、南阿蘇村72,000円、御船町無洗米78,000円、宝達志水町132,000円〜。1kgあたり寄付額つき。",
head_block("ふるさと納税 ＞ 米定期便","ふるさと納税 米定期便比較｜1kgあたり寄付額","定期便は回数と総量がバラバラで比べにくい。5kg×12回＝計60kgにそろえて総額と1kgあたり寄付額で並べました。")
+ table(["定期便","5kg×12回の総額","1kgあたり寄付額","特徴"],
[["岡山県笠岡市 無洗米（訳ありブレンド）","70,800円","1,180円","総額最安。3回17,700円〜・6回35,400円〜"],
["熊本県南阿蘇村 阿蘇びより（白米）","72,000円","1,200円","ブランド米で最安水準。無洗米は84,000円"],
["熊本県御船町 ふるさと無洗米","78,000円","1,300円","5kg・10kg・20kgの3サイズ"],
["石川県宝達志水町 石川米（白米）","132,000円〜","2,200円〜","レビュー5,811件・★4.82、開始月を選べる"]])
+ rakuten_btn("ふるさと納税 米 定期便")
+ f"""<h2>選び方と注意点</h2>
<p>寄付額は全回分の合計を1回で寄付します。控除上限に収まる回数（3回・6回・12回）を選ぶのが先で、<a href="{BASE}/furusato/simulator/">控除上限シミュレーター</a>で目安を確認してください。単発の米と量で比べたい人は<a href="{BASE}/furusato/rice/">米徹底比較（寄付1万円で何kg）</a>へ。定期便は申込後のキャンセル・変更ができない品が多いため、消費ペースと保管場所も確認が必要です。</p>
<div class="note">出典: 楽天ふるさと納税掲載の米定期便集計（2026年11月5日時点の情報、2026年12月13日確認）。寄付額・在庫・受付回数は変動します。</div>"""
+ related([x for x in ALL if x[0]!="/furusato/rice-teikibin/"]),
faq=[("ふるさと納税の米定期便で一番安いのはどれですか？","5kg×12回（計60kg）では笠岡市の無洗米70,800円（1kgあたり1,180円）が最安水準、ブランド米では南阿蘇村の阿蘇びより72,000円（1kgあたり1,200円）です（2026年11月5日時点）。")]))

urls.append(page("/furusato/osechi/", "ふるさと納税おせち2027｜申込期日は12月20日が山、寄付額と人数で比較",
"楽天ふるさと納税のおせち2027を寄付額・人数・申込期日で比較。岩元「匠」35,000円、千賀屋32,000円、板前魂22,000円。多くの品は12月20日締切、最遅は博多久松の12月27日。",
head_block("ふるさと納税 ＞ おせち","ふるさと納税おせち2027｜申込期日と寄付額比較","おせち返礼品の申込期日は品ごとに違い、多くは12月20日が山。最遅でも12月27日です。寄付額と人数で並べました。")
+ table(["おせち","寄付額","人数・形態","申込期日"],
[["大阪府泉佐野市 板前魂「伊勢」","22,000円","3人前・冷凍・和洋風","12月20日23:59決済まで"],
["愛知県小牧市 千賀屋「おもいやり」","32,000円","3人前・冷蔵・38品","12月20日頃まで（数量限定）"],
["京都府京都市 岩元「匠」","35,000円","3〜4人前・冷蔵・50品","12月20日23:59まで"],
["福岡県田川市 博多久松「白鳥」「高羽」","―","受取日を12月28〜31日から選択可","12月27日23:59まで"]])
+ rakuten_btn("ふるさと納税 おせち")
+ f"""<h2>買い時判定</h2>
<p>12月20日を過ぎると選択肢が一気に減ります。狙う品があるなら20日前に決済まで済ませるのが安全です。寄付額が控除上限に収まるかは<a href="{BASE}/furusato/simulator/">シミュレーター</a>で確認を。お届けは12月29〜31日が中心で、冷蔵品は消費期限が短い（例: 岩元「匠」は2027年1月2日）ため、受け取り体制も含めて選んでください。</p>
<div class="note">出典: 楽天ふるさと納税 おせち2027掲載品の集計（2026年12月13日確認）。寄付額・期日・在庫は変動し、数量限定品は期日前でも終了します。</div>"""
+ related([x for x in ALL if x[0]!="/furusato/osechi/"]),
faq=[("ふるさと納税のおせちはいつまで申し込めますか？","品ごとに異なりますが、多くは12月20日が締切で、最遅は博多久松の12月27日23:59です。数量限定品は期日前でも終了します（2026年12月13日確認）。")]))

urls.append(page("/bousai/set/", "防災セット比較｜水・食料入りかで価格が分かれる",
"防災セットを価格・点数・水と食料の有無で比較。4,980円の30点セットは水と食料なし、食品付き1人用は8,250円〜、7年保存のあかまる防災は19,800円。",
head_block("防災 ＞ 防災セット","防災セット比較｜水・食料の有無で価格が分かれる","防災セットの価格差の正体は「水と食料が入っているか」です。5,000円前後の30点セットには入っていません。そこを見ずに買うと備えになりません。")
+ table(["防災セット","価格","点数","水・食料","保存"],
[["山善 防災対策30点セット（ハンズ）","4,980円","30点・約2kg","なし","―"],
["ピースアップ EVERSAFE 20Lリュック（アスクル）","8,250円","1人用","10年保存水2本・5年保存おにぎり3個","5〜10年"],
["Defend Future 1人用","15,800円","37種40点・約5.4kg","保存水500mL×4・アルファ米3食ほか","5年〜5年6か月"],
["あかまる防災","19,800円","38品目44点","保存水500mL×3・保存米3食","7年"],
["スツーレ 防災リュック","32,800円","約80点・約5kg","保存水3本・アルファ米3種ほか","10か月〜5年6か月"]])
+ rakuten_btn("防災セット")
+ f"""<h2>選び方</h2>
<p>持ち出しリュックは「最初の1日分」、家の備蓄は「3日〜1週間分」と分けるのが基本です。リュックの中の水は500mL×3〜4本程度で、1人1日3Lの目安には全く足りません。不足分は<a href="{BASE}/bousai/mizu/">保存水比較</a>と<a href="{BASE}/bousai/">非常食の1食単価比較</a>で別に備蓄してください。家族分は人数分のリュックか、2人用セットの組み合わせで考えます。</p>
<div class="note">出典: 各ブランド・販売店の公式表示集計（2026年12月8日時点、2026年12月13日確認）。価格・在庫・発送時期は変動します。</div>"""
+ related([x for x in ALL if x[0]!="/bousai/set/"]),
faq=[("防災セットは水と食料入りのものを選ぶべきですか？","5,000円前後の30点セットには水と食料が入っていないものが多く、食品付きの1人用は8,250円〜が目安です。ただしリュック内の水だけでは1日分にも足りないため、家の備蓄は別に用意してください。")]))

urls.append(page("/bousai/mizu/", "保存水比較｜1L単価と「1年あたり単価」で順位が入れ替わる",
"保存水を1L単価と保存年数で割った1年あたり単価で比較。1L最安は水想い約99円、1年あたり最安は15年保存のカムイワッカ麗水約15.8円。",
head_block("防災 ＞ 保存水","保存水比較｜1L単価と1年あたり単価","保存水は1Lの値段だけでは比べられません。保存年数で割った「1Lを1年キープする値段」で並べると順位が入れ替わります。")
+ table(["保存水","保存","価格","1L単価","1年あたり単価"],
[["水想い 2L×9本（18L）","6年","1,785円","約99円","約16.5円"],
["サーフビバレッジ 2L×6本（12L）","5年","1,368円","114円","約22.8円"],
["アイリスの保存水 2L×6本（12L）","5年","1,380円","115円","約23.0円"],
["リセットタイム 2L×12本（24L）","7年","3,499円","約146円","約20.8円"],
["アコール 1.8L×12本（21.6L）","10年","3,860円","約179円","約17.9円"],
["清流灯 2L×6本（12L）","10年","2,370円","約198円","約19.8円"],
["カムイワッカ麗水 2L×12本（24L）","15年","5,688円相当","約237円","約15.8円"]])
+ rakuten_btn("保存水 10年")
+ f"""<h2>必要量の目安</h2>
<p>飲料水の備蓄目安は1人1日3Lを最低3日分、できれば1週間分です。4人家族なら3日で36L、1週間で84L。2L×6本ケースなら3〜7ケース分になります。置き場所と入れ替えの手間まで含めると、10年以上の長期保存が割安になる計算です。非常食とセットで考える場合は<a href="{BASE}/bousai/">防災・備蓄グッズ徹底比較</a>へ。</p>
<div class="note">出典: 楽天市場 保存水11商品の価格集計（2026年11月21日確認、2026年12月13日再確認）。1年あたり単価＝価格÷総容量÷保存年数。価格・送料条件は変動します。</div>"""
+ related([x for x in ALL if x[0]!="/bousai/mizu/"]),
faq=[("保存水は5年と10年のどちらがお得ですか？","1L単価は5年保存が安い（114円〜）ものの、保存年数で割った1年あたり単価では10年保存のアコール約17.9円、15年保存のカムイワッカ麗水約15.8円が安くなります。入れ替えの手間も含めると長期保存が有利です。")]))

urls.append(page("/kaimawari/", "楽天買いまわり上限早見表｜上限7,000ポイントに何円で届く？ショップ数別",
"楽天お買い物マラソン等の買いまわり特典上限7,000ポイントに届く購入額をショップ数別に計算。10ショップなら税抜77,778円、5ショップなら税抜175,000円。",
head_block("楽天 ＞ 買いまわり上限","楽天買いまわり上限早見表｜何円で上限に届く？","買いまわり特典の上限は多くの回で7,000ポイント。上限がかかるのは上乗せ分（+1〜9倍）だけで、通常1倍やSPUは別枠です。ショップ数別に到達額を計算しました。")
+ table(["ショップ数","上乗せ倍率","上限7,000ptに届く額（税抜）","税込の目安（10%）"],
[["2ショップ","+1倍","700,000円","約770,000円"],
["3ショップ","+2倍","350,000円","約385,000円"],
["4ショップ","+3倍","約233,333円","約256,667円"],
["5ショップ","+4倍","175,000円","約192,500円"],
["6ショップ","+5倍","140,000円","約154,000円"],
["7ショップ","+6倍","約116,667円","約128,333円"],
["8ショップ","+7倍","100,000円","約110,000円"],
["9ショップ","+8倍","87,500円","約96,250円"],
["10ショップ","+9倍","約77,778円","約85,556円"]])
+ rakuten_btn("日用品 まとめ買い","買いまわり対象の日用品を楽天で見る")
+ f"""<h2>読み方と罠</h2>
<p>到達額＝上限÷上乗せ倍率。ポイントは税抜価格に付きます。1ショップに数える条件は税込1,000円以上（送料・クーポン適用後で判定）。上限を超えた分の買い物には上乗せが付かず通常1倍だけになるため、「上限まで買う」ために不要な物を買うと損をします。必要な物を10ショップに分けるのが正解で、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>、分ける物は<a href="{BASE}/nichiyou/">日用品の単価比較</a>から選んでください。</p>
<div class="note">出典: 楽天公式お買い物マラソンガイドの仕様（2026年12月13日確認）。上限は回ごとに変わり、2026年12月のスーパーSALEは7,000ポイント、3月・6月は10,000ポイントでした。最新回は公式キャンペーンページで確認してください。</div>"""
+ related([x for x in ALL if x[0]!="/kaimawari/"]),
faq=[("楽天の買いまわり上限はいくらですか？","上乗せ特典分の上限は多くの回で7,000ポイントです。10ショップ買いまわりなら税抜約77,778円、5ショップなら税抜175,000円で上限に届きます。通常ポイント1倍分は上限の対象外です。")]))

urls.append(page("/kaden/kashitsuki-hoshiki/", "加湿器の方式比較｜スチーム・超音波・気化・ハイブリッドの電気代と手入れ",
"加湿器4方式を消費電力・電気代・手入れで比較。スチーム式は月約2,200〜3,100円、気化式は月約30〜140円。方式で電気代が10倍以上違います。",
head_block("家電 ＞ 加湿器の方式","加湿器の方式比較｜電気代と手入れ","加湿器選びは方式が先です。同じ加湿量でも、スチーム式と気化式では電気代が10倍以上違います。")
+ table(["方式","消費電力の目安","電気代/月（8時間×30日）","手入れ","向く部屋"],
[["スチーム式（加熱）","約300〜410W","約2,200〜3,100円","フィルター不要、水アカ洗浄のみ","寒い部屋・短時間で湿度を上げたい"],
["ハイブリッド式（温風気化）","約11〜160W","約80〜1,200円","フィルター・トレイ洗浄","リビング・広い部屋を1台で"],
["超音波式","約20〜35W","約150〜260円","毎日の水替え・清掃が前提","デスク周り・小さい個室"],
["気化式","約4〜19W","約30〜140円","フィルター・トレイ洗浄","長時間つけっぱなし・子どもやペットのいる家"]])
+ rakuten_btn("加湿器 ハイブリッド")
+ f"""<h2>結論</h2>
<p>衛生面と手入れの楽さならスチーム式（ただし電気代とやけど注意）、電気代と静音なら気化式・超音波式、広い部屋を1台でまかなうならハイブリッド式。具体的な機種と価格は<a href="{BASE}/kaden/kashitsuki/">加湿器徹底比較（週間ランキング）</a>で並べています。家電は単価が高い分、<a href="{BASE}/kaidoki/">買いまわり期間＋5と0のつく日</a>に重ねるとポイント差が大きくなります。</p>
<div class="note">出典: メーカー仕様表の消費電力幅と目安単価31円/kWh（全国家庭電気製品公正取引協議会、2022年7月改定）で算出（2026年12月13日確認）。実際の電気代は機種・運転モード・部屋の条件で変わります。</div>"""
+ related([x for x in ALL if x[0]!="/kaden/kashitsuki-hoshiki/"]),
faq=[("加湿器はどの方式が電気代が安いですか？","気化式（約4〜19W、月約30〜140円）と超音波式（約20〜35W、月約150〜260円）が安く、スチーム式（約300〜410W、月約2,200〜3,100円）は10倍以上かかります。1日8時間・30日・31円/kWhでの目安です。")]))

urls.append(page("/nichiyou/osouji/", "大掃除グッズ比較｜換気扇・浴室・窓・床、場所別に道具と洗剤の選び方【2027年1月更新】",
"大掃除を場所別に分解し、汚れの種類に合った洗剤と道具を比較。換気扇の油汚れはアルカリ性、浴室の水アカは酸性、窓は中性。買いまわりで日用品とまとめる買い時判定つき。",
head_block("日用品 ＞ 大掃除","大掃除グッズ比較｜場所別に道具と洗剤","大掃除が進まない原因は道具不足ではなく、汚れと洗剤の相性違いが大半です。油汚れに酸性洗剤をかけても落ちません。場所ごとに汚れの正体から逆算しました。")
+ table(["場所","汚れの正体","効く洗剤","道具","注意"],
[["換気扇・コンロ周り","油（酸性）","アルカリ性（重曹・セスキ・油汚れ用）","つけ置き用袋、使い捨てフィルター","アルミ部品はアルカリで変色。素材確認を先に"],
["浴室の鏡・蛇口","水アカ（アルカリ性）","酸性（クエン酸・水アカ用）","ラップパック、メラミンスポンジ","大理石・人工大理石には酸性NG。塩素系と絶対に混ぜない"],
["浴室のカビ","カビ（菌）","塩素系カビ取り剤","換気、ゴム手袋、目地ブラシ","酸性洗剤と混ざると有毒ガス。単独使用・換気必須"],
["窓・サッシ","ホコリ＋排ガス","中性洗剤を薄めた液","スクイージー、マイクロファイバー","乾いたホコリを先に払うと拭き跡が残らない"],
["床・フローリング","皮脂・ホコリ","中性（フローリング用）","ドライシート→ウェットシートの順","水拭きしすぎはワックス剥がれの原因"],
["トイレ","尿石（アルカリ性）・黄ばみ","酸性（トイレ用）","使い捨てブラシ、縁裏ノズル","塩素系漂白剤との併用禁止"]])
+ rakuten_btn("大掃除 グッズ セット","大掃除グッズを楽天で見る")
+ f"""<h2>買い方：単品より「場所別セット＋消耗品まとめ」</h2>
<p>大掃除グッズは12月に需要が集中し、単品では送料が割高になりがちです。洗剤は場所別に3系統（アルカリ・酸性・中性）そろえれば足り、残りは使い捨て手袋・メラミンスポンジ・マイクロファイバー等の消耗品を<a href="{BASE}/nichiyou/">日用品まとめ買い</a>と一緒に買うのが合理的です。買う日は<a href="{BASE}/kaidoki/">買い時判定</a>（買いまわり期間＋5と0のつく日）に重ね、ショップ数の上限計算は<a href="{BASE}/kaimawari/">買いまわり上限早見表</a>で確認してください。</p>
<h2>順番の結論</h2>
<p>上から下、奥から手前、乾いた汚れから湿った汚れへ。換気扇のつけ置き（待ち時間）を最初に仕掛け、その間に窓と床を進めると半日で終わります。洗剤の混合事故だけは避けてください。特に塩素系カビ取り剤と酸性洗剤の組み合わせは有毒ガスが発生します。</p>
<div class="note">出典: 洗剤の液性と汚れの相性は各メーカー（花王・ライオン等）の家庭用洗剤の表示・使用上の注意に基づく一般原則（2026年12月14日確認）。素材ごとの可否は必ず製品ラベルの「使えないもの」欄で確認してください。価格は変動するため商品ページの最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/osouji/"]),
faq=[("大掃除の洗剤は何種類そろえればいいですか？","アルカリ性（油汚れ用）、酸性（水アカ・尿石用）、中性（窓・床用）の3系統でほぼ全場所をまかなえます。カビがある浴室だけ塩素系を別に用意し、酸性洗剤とは絶対に混ぜないでください。"),
("換気扇の油汚れが落ちないのはなぜですか？","油は酸性の汚れなので、アルカリ性洗剤（重曹・セスキ炭酸ソーダ・油汚れ用洗剤）で中和・乳化しないと落ちません。つけ置き時間を取ることも重要です。")]))


urls.append(page("/bousai/minaoshi/", "防災備蓄の見直し｜水・食料は家族人数で何日分？必要量早見表【2027年1月更新】",
"防災備蓄の水と食料の必要量を家族人数別に計算。飲料水は1人1日3Lが目安で、4人家族なら3日分36L・1週間分84L。1月17日の防災とボランティアの日に向けた見直しチェックリスト付き。",
head_block("防災 ＞ 備蓄の見直し","防災備蓄の見直し｜家族人数別の必要量早見表","備蓄は「何を買うか」より先に「何日分あるか」を数えるのが先です。飲料水1人1日3L、食料1人1日3食で計算すると、不足が一目で分かります。")
+ table(["家族人数","水 3日分","水 1週間分","食料 3日分","食料 1週間分"],
[["1人","9L","21L","9食","21食"],
["2人","18L","42L","18食","42食"],
["3人","27L","63L","27食","63食"],
["4人","36L","84L","36食","84食"],
["5人","45L","105L","45食","105食"]])
+ rakuten_btn("防災 備蓄 水 食料 セット","防災備蓄セットを楽天で見る")
+ f"""<h2>見直しチェックリスト（1月17日までに）</h2>
<p>1月17日は「防災とボランティアの日」。年末の大掃除で置き場所を動かした備蓄は、この機会に数え直すのがおすすめです。確認は5点だけです。①水と食料の賞味期限が切れていないか。②上の表の3日分（できれば1週間分）に届いているか。③懐中電灯・モバイルバッテリーが充電できる状態か。④常備薬・衛生用品（トイレ用品を含む）があるか。⑤家族全員が置き場所を知っているか。</p>
<h2>買い足しの結論</h2>
<p>水が足りない家庭は、保存年数で割った単価が安い長期保存水が合理的です（<a href="{BASE}/bousai/mizu/">保存水比較｜1L単価と1年あたり単価</a>）。食料は1食あたり価格で比べると差が見えます（<a href="{BASE}/bousai/">防災・備蓄グッズ徹底比較</a>）。まとめてそろえるなら水・食料の有無で価格が分かれるセット比較（<a href="{BASE}/bousai/set/">防災セット比較</a>）から。買う日は<a href="{BASE}/kaidoki/">買い時判定</a>に重ねてください。</p>
<div class="note">出典: 飲料水の備蓄目安1人1日3Lは農林水産省・各自治体の家庭備蓄ガイドに基づく一般的な目安（2026年12月15日確認）。必要量は人数×日数×目安量の計算値です。持病・乳幼児・ペットがいる家庭は上乗せが必要です。</div>"""
+ related([x for x in ALL if x[0]!="/bousai/minaoshi/"]),
faq=[("防災備蓄の水は4人家族で何リットル必要ですか？","飲料水の目安は1人1日3Lです。4人家族なら3日分で36L、1週間分で84Lが目安になります。2Lペットボトル換算で18本〜42本です。"),
("防災備蓄は何日分用意すべきですか？","最低3日分、できれば1週間分が一般的な目安です。救援物資が届くまでの期間を想定し、まずは3日分をそろえてから1週間分へ増やすのが現実的です。")]))


urls.append(page("/kaden/shinseikatsu/", "新生活家電の容量早見表｜一人暮らしの冷蔵庫は何L？洗濯機は何kg？【2027年1月更新】",
"新生活家電の容量を人数別に計算。冷蔵庫は70L×人数＋常備品100Lが目安で一人暮らしは約170L、洗濯機は一人暮らし5〜6kg。大きすぎる容量で電気代と置き場所を無駄にしないための早見表。",
head_block("家電 ＞ 新生活","新生活家電の容量早見表｜冷蔵庫・洗濯機のサイズ","新生活家電の失敗は容量選びで起きます。小さすぎると買い替え、大きすぎると置き場所と電気代の無駄。人数から逆算した目安を表にしました。")
+ table(["人数","冷蔵庫の目安容量","洗濯機の目安容量","向く暮らし方"],
[["1人","約170L","5〜6kg","自炊少なめ〜週末まとめ買い"],
["2人","約240L","7〜8kg","自炊中心・週2〜3回買い物"],
["3人","約310L","8〜10kg","まとめ買い・作り置きあり"],
["4人","約380L","10kg以上","週1まとめ買い・冷凍庫重視"]])
+ rakuten_btn("新生活 家電セット 冷蔵庫 洗濯機","新生活家電セットを楽天で見る")
+ f"""<h2>計算の根拠</h2>
<p>冷蔵庫の目安容量は「70L×人数＋常備品100L」で計算しています（1人なら70＋100＝170L）。洗濯機は1日分の洗濯物が1人あたり約1.5kgという一般的な目安に、まとめ洗いの余裕を足した容量です。自炊の頻度・買い物の回数・毛布など大物の洗濯頻度で上下するため、表は出発点として使い、搬入経路（玄関・廊下・階段の幅）と設置場所の寸法確認を必ず先に行ってください。容量が合っていても入らなければ返品・再配達の手間が発生します。</p>
<h2>買い時判定</h2>
<p>1月〜3月は新生活需要で家電セットの品揃えが増える一方、引っ越し直前は配送枠が埋まります。入居日が決まっている場合は、配送日指定の可否を先に確認し、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>（買いまわり期間＋5と0のつく日）に重ねてください。冬の入居なら<a href="{BASE}/kaden/kashitsuki-hoshiki/">加湿器の方式比較</a>と<a href="{BASE}/kaden/kashitsuki/">加湿器徹底比較</a>も同時に。日用品の初期まとめ買いは<a href="{BASE}/nichiyou/">単価比較</a>、備蓄は<a href="{BASE}/bousai/minaoshi/">防災備蓄の見直し</a>からどうぞ。</p>
<div class="note">出典: 冷蔵庫容量の計算式（70L×人数＋常備品100L）と洗濯物量の目安は家電メーカー・販売店の一般的な容量ガイドに基づく当サイトの計算（2026年12月16日確認）。価格は変動するため推測値を載せず、商品ページの最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/kaden/shinseikatsu/"]),
faq=[("一人暮らしの冷蔵庫は何リットルが目安ですか？","70L×1人＋常備品100Lで約170Lが目安です。自炊が少なく外食中心なら小さめ、週末まとめ買いや作り置きが多いなら大きめが向きます。"),
("一人暮らしの洗濯機は何kgが目安ですか？","5〜6kgが目安です。毛布など大物を自宅で洗いたい場合や、まとめ洗いの頻度を下げたい場合は7kg以上を検討してください。")]))


urls.append(page("/nichiyou/fukubukuro/", "福袋の損益判定｜中身総額○円相当でも損する計算【2027年1月更新】",
"福袋は中身総額ではなく自分が使う分だけの価値で判定します。使う割合別の損益分岐表と、買う前に確認すべき5項目。1月の福袋シーズンに向けた計算方法。",
head_block("日用品 ＞ 福袋","福袋の損益判定｜「○円相当」で損しない計算","福袋の表示は中身の定価合計です。得かどうかは、そのうち自分が本当に使う分の価値が販売価格を超えるかで決まります。")
+ table(["中身総額（定価）","販売価格","損益分岐に必要な「使う割合」","判定の目安"],
[["10,000円相当","5,000円","50%超","半分以上使うなら得"],
["20,000円相当","10,000円","50%超","半分以上使うなら得"],
["15,000円相当","10,000円","約67%超","3分の2以上使うなら得"],
["30,000円相当","10,000円","約33%超","3分の1以上使うなら得"]])
+ rakuten_btn("福袋 2027","福袋を楽天で見る")
+ f"""<h2>計算の根拠</h2>
<p>損益分岐の「使う割合」は販売価格÷中身総額で計算しています。例えば1万円相当が5,000円なら5,000÷10,000＝50%で、中身の定価ベースで半分を超えて使えば販売価格分の価値を回収できます。ただし定価そのものが実勢価格より高い場合は分岐点が上がるため、普段買っている商品の実売価格で置き換えて計算し直してください。使わない分はフリマ出品で回収できる場合もありますが、手数料・送料・手間を差し引いた金額で計算するのが安全です。</p>
<h2>買う前の確認5項目</h2>
<p>①中身が公開されているか（非公開は使う割合を推定できないため分岐計算が成立しません）。②サイズ・色・型番が選べるか。③賞味期限・使用期限が短くないか（食品・コスメ系）。④返品・交換の可否。⑤販売開始日時と在庫方式（先着か抽選か）。日用品系の福袋は<a href="{BASE}/nichiyou/">日用品まとめ買い単価比較</a>の単価と比べ、買う日が重なる場合は<a href="{BASE}/kaidoki/">買い時判定</a>と<a href="{BASE}/kaimawari/">買いまわり上限早見表</a>も確認してください。</p>
<div class="note">出典: 損益分岐の割合は販売価格÷中身総額の当サイト計算（2026年12月17日作成）。個別の福袋の中身・価格は変動し在庫も限られるため推測値を載せず、各商品ページの最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/fukubukuro/"]),
faq=[("福袋は中身総額の何割使えば得ですか？","販売価格÷中身総額が損益分岐です。1万円相当が5,000円なら50%超、1万5,000円相当が1万円なら約67%超を使えば、定価ベースで販売価格分の価値を回収できます。"),
("中身非公開の福袋はどう判定しますか？","使う割合を推定できないため損益分岐の計算が成立しません。外れても許容できる金額かどうかで判断し、必需品の予算とは分けてください。")]))


urls.append(page("/kaden/danbou/", "暖房器具の電気代比較｜1時間いくら？セラミックヒーター・電気毛布・エアコン【2027年1月更新】",
"暖房器具の電気代を消費電力から計算。1kWh31円の仮定ではセラミックヒーター1200Wで1時間約37円、電気毛布50Wで約1.6円。方式ごとの向き不向きと、自分の契約単価での計算方法付き。",
head_block("家電 ＞ 暖房","暖房器具の電気代比較｜1時間いくらかかる？","暖房の電気代は消費電力（W）でほぼ決まります。1時間の電気代＝W÷1000×1kWh単価。下の表は単価31円/kWhの仮定で計算しています。自分の契約単価に置き換えてください。")
+ table(["暖房方式（代表的な消費電力）","1時間の電気代（31円/kWh仮定）","1日8時間×30日の目安","向く使い方"],
[["電気毛布・電気ひざ掛け（約50W）","約1.6円","約372円","体を直接温める。最安"],
["こたつ（約100〜300W、弱〜中）","約3〜9円","約744〜2,232円","下半身を温める"],
["オイルヒーター（約1000W）","約31円","約7,440円","部屋全体をじんわり。立ち上がり遅い"],
["セラミックヒーター（約1200W）","約37円","約8,928円","足元・脱衣所を速く温める"],
["電気ストーブ（約1000W）","約31円","約7,440円","体の正面だけ速く温める"]])
+ rakuten_btn("暖房器具 セラミックヒーター 電気毛布","暖房器具を楽天で見る")
+ f"""<h2>計算の根拠とエアコンの扱い</h2>
<p>電気代は「消費電力（kW）×使用時間（h）×1kWh単価」で計算しています。例えばセラミックヒーター1200Wなら1.2kW×1時間×31円＝37.2円です。表の消費電力は各方式の一般的な定格の目安で、機種・設定（強弱・温度）で変わります。エアコンはヒートポンプで熱を移動させるため、消費電力あたりの暖房能力が電気ヒーター系より高く、部屋全体を長時間温める用途では一般にエアコンが有利です。逆に「足元だけ」「短時間だけ」は電気毛布やセラミックヒーターの方が無駄がありません。結論は、部屋全体＝エアコン、体・足元＝電気毛布と小型ヒーター、の使い分けです。</p>
<h2>買い時判定</h2>
<p>暖房器具は寒さが本格化する12月〜1月に需要が集中します。買う日は<a href="{BASE}/kaidoki/">買い時判定</a>（買いまわり期間＋5と0のつく日）に重ね、ショップ数の上限は<a href="{BASE}/kaimawari/">買いまわり上限早見表</a>で確認してください。乾燥対策は<a href="{BASE}/kaden/kashitsuki-hoshiki/">加湿器の方式比較</a>と<a href="{BASE}/kaden/kashitsuki/">加湿器徹底比較</a>、新生活の家電容量は<a href="{BASE}/kaden/shinseikatsu/">容量早見表</a>へどうぞ。</p>
<div class="note">出典: 電気代は消費電力×時間×単価の当サイト計算（2026年12月18日作成）。1kWh単価31円は仮定値です。実際の単価は契約プラン・使用量段階で変わるため、検針票や契約内容の単価で計算し直してください。個別商品の価格は変動するため推測値を載せず、商品ページの最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/kaden/danbou/"]),
faq=[("セラミックヒーターの電気代は1時間いくらですか？","消費電力1200W・単価31円/kWhの仮定では1.2kW×31円＝約37円です。弱運転や単価の違いで変わるため、自分の機種のW数と契約単価で計算し直してください。"),
("一番電気代が安い暖房は何ですか？","体を直接温める電気毛布（約50W）が1時間約1.6円（31円/kWh仮定）で最安級です。部屋全体を温める用途ではヒートポンプのエアコンが有利で、用途で使い分けるのが結論です。")]))


urls.append(page("/nichiyou/juken/", "受験当日の持ち物チェックとカイロ必要個数｜持続時間で計算【2027年1月更新】",
"1月からの受験シーズンに向け、試験当日の持ち物チェックリストと、使い捨てカイロの必要個数を「使用時間÷持続時間」で計算する早見表。貼る・貼らないの使い分けと予備の考え方付き。",
head_block("日用品 ＞ 受験","受験当日の持ち物とカイロ必要個数｜持続時間で計算","受験当日の失敗は、学力より持ち物と体調管理で起きがちです。カイロは「何個買うか」ではなく「何時間使うか÷持続時間」で数えると過不足がなくなります。")
+ table(["カイロを使う時間","持続表示8時間のタイプ","持続表示12時間のタイプ","持続表示20時間のタイプ"],
[["6時間（移動＋午前のみ）","1個","1個","1個"],
["10時間（朝の移動〜夕方）","2個","1個","1個"],
["14時間（早朝〜夜まで）","2個","2個","1個"]])
+ rakuten_btn("使い捨てカイロ 貼る 貼らない","カイロを楽天で見る")
+ f"""<h2>計算の根拠と予備の考え方</h2>
<p>必要個数＝使用時間÷持続時間（小数点以下は切り上げ）で計算しています。例えば14時間使う日に持続表示12時間のタイプなら14÷12＝1.17で2個です。持続時間は製品表示の値で、実際の持続は気温・貼る場所・衣服で変わります。表は表示どおりに持続する前提の計算なので、当日分とは別に予備を1個持つのが安全です。複数日程がある場合は、1日分×日数＋予備で数えてください。貼るタイプは腰・背中など衣服の上から、貼らないタイプはポケットで手を温める用途が基本です。肌に直接貼らない、低温やけどに注意するなど、製品表示の使用上の注意を必ず確認してください。</p>
<h2>当日の持ち物チェック（前日に用意）</h2>
<p>受験票・身分証明（必要な場合）／筆記用具の予備（鉛筆・消しゴム・シャープペンの芯）／腕時計（会場の時計の有無は要確認）／昼食・飲み物／常備薬・絆創膏／ティッシュ・ハンカチ／交通系ICカードと予備の現金／会場までの経路メモ（スマホが使えない場面を想定）。持ち込み可否は試験ごとに違うため、募集要項・受験案内の記載が最終確認です。勉強部屋の環境は<a href="{BASE}/kaden/danbou/">暖房器具の電気代比較</a>と<a href="{BASE}/kaden/kashitsuki-hoshiki/">加湿器の方式比較</a>、まとめ買いの単価は<a href="{BASE}/nichiyou/">日用品まとめ買い単価比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>で確認してください。</p>
<div class="note">出典: 必要個数は使用時間÷持続時間（切り上げ）の当サイト計算（2026年12月19日作成）。持続時間の数値は計算例として置いた表示例で、個別製品の性能・価格は推測値を載せず、各商品ページの最新表示をご確認ください。持ち物の可否は各試験の要項が優先します。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/juken/"]),
faq=[("受験当日にカイロは何個必要ですか？","使用時間÷持続時間（切り上げ）で計算します。朝の移動から夕方まで10時間使うなら、持続表示8時間のタイプで2個、12時間以上のタイプで1個が目安です。表示どおり持続する前提のため予備1個を別に持つと安全です。"),
("貼るカイロと貼らないカイロはどう使い分けますか？","貼るタイプは衣服の上から腰・背中などを温める用途、貼らないタイプはポケットで手を温める用途が基本です。肌に直接貼らず、低温やけどに注意して製品表示に従ってください。")]))



urls.append(page("/nichiyou/ketsuro/", "結露対策比較｜露点温度で分かる窓の結露と湿度の目安【2027年1月更新】",
"1月の結露対策を露点温度で計算。室温20℃・湿度60%なら露点は約12.0℃で、窓の表面がそれ以下になると結露します。断熱シート・吸水テープ・除湿・換気の使い分けと、加湿しすぎの注意点付き。",
head_block("日用品 ＞ 結露対策","結露対策比較｜露点温度で分かる湿度の目安","結露は「窓の表面温度が露点以下」になると起きます。室温と湿度から露点を計算すれば、加湿をどこまで上げてよいか、対策をどこに打つべきかが数字で分かります。")
+ table(["室温","湿度40%の露点","湿度50%の露点","湿度60%の露点","湿度70%の露点"],
[["18℃","約4.2℃","約7.4℃","約10.1℃","約12.4℃"],
["20℃","約6.0℃","約9.3℃","約12.0℃","約14.4℃"],
["22℃","約7.8℃","約11.1℃","約13.9℃","約16.3℃"]])
+ rakuten_btn("結露対策 窓 断熱シート 吸水テープ","結露対策グッズを楽天で見る")
+ f"""<h2>表の読み方</h2>
<p>例えば室温20℃・湿度60%の部屋では露点は約12.0℃です。窓ガラスやサッシの表面が12℃以下まで冷えると、その面に結露します。湿度を50%に下げれば露点は約9.3℃まで下がり、同じ窓でも結露しにくくなります。逆に加湿器で湿度70%まで上げると露点は約14.4℃になり、少し冷えた面でも結露します。冬の乾燥対策と結露対策は両立が前提で、湿度の上げすぎが結露とカビの原因になります。加湿器の方式選びは<a href="{BASE}/kaden/kashitsuki-hoshiki/">加湿器の方式比較</a>、機種と価格帯は<a href="{BASE}/kaden/kashitsuki/">加湿器徹底比較</a>へ。</p>
<h2>対策の使い分け（3方向）</h2>
<p>対策は3方向しかありません。①湿度を下げる（換気・除湿）＝露点そのものを下げる。②窓の表面温度を上げる（断熱シート・二重窓・カーテンの開閉で冷気の滞留を防ぐ）＝露点以下にしない。③出た水を受け取る（結露吸水テープ・窓下のタオル）＝垂れとカビを防ぐ応急処置。吸水テープは①②の代わりにはならないため、結露が毎日出る窓は①か②と組み合わせてください。浴室・窓まわりのカビ掃除は<a href="{BASE}/nichiyou/osouji/">大掃除グッズ比較</a>、暖房の電気代は<a href="{BASE}/kaden/danbou/">暖房器具の電気代比較</a>、消耗品のまとめ買いは<a href="{BASE}/nichiyou/">日用品まとめ買い単価比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>で確認してください。</p>
<div class="note">出典: 露点温度はMagnus式（a=17.62、b=243.12）による当サイト計算（2026年12月20日作成）。実際の結露は窓の材質・外気温・カーテンの有無・部屋の空気の流れで変わります。個別商品の効果・価格は推測値を載せず、各商品ページの最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/ketsuro/"]),
faq=[("室温20℃で湿度何%から結露しやすくなりますか？","湿度そのものより露点と窓の表面温度の関係で決まります。室温20℃では湿度50%で露点約9.3℃、60%で約12.0℃、70%で約14.4℃です。窓の表面が露点以下になると結露するため、湿度を上げるほど結露しやすくなります。"),
("結露吸水テープだけで対策になりますか？","吸水テープは出た水を受け取る応急処置で、結露の発生自体は止めません。換気・除湿で湿度を下げるか、断熱シート等で窓の表面温度を上げる対策と組み合わせてください。")]))

urls.append(page("/kaden/kashitsuki-tank/", "加湿器タンク容量と給水回数｜加湿量300ml/hなら何時間持つ？【2027年1月更新】",
"加湿器のタンク容量を加湿量から逆算。加湿量300ml/hを8時間使うと水は2.4L必要で、2Lタンクは約6.7時間、4Lタンクは約13.3時間持ちます。給水回数で失敗しない選び方と結露とのバランス付き。",
head_block("家電 ＞ 加湿器タンク","加湿器タンク容量と給水回数｜加湿量から計算","加湿器の不満は「給水が面倒」が定番です。必要なタンク容量は、加湿量（ml/h）×使う時間で決まります。夜通し8時間つけたいなら、まずこの表で持続時間を確認してください。")
+ table(["加湿量（表示例）","8時間の水消費量","2Lタンクの持続","4Lタンクの持続"],
[["200ml/h","1.6L","10時間","20時間"],
["300ml/h","2.4L","約6.7時間","約13.3時間"],
["400ml/h","3.2L","5時間","10時間"],
["500ml/h","4.0L","4時間","8時間"]])
+ rakuten_btn("加湿器 大容量タンク 上部給水","大容量タンクの加湿器を楽天で見る")
+ f"""<h2>計算の根拠と読み方</h2>
<p>水消費量＝加湿量×使用時間、持続時間＝タンク容量÷加湿量で計算しています。例えば加湿量300ml/hを8時間使うと300×8＝2,400ml＝2.4Lの水が必要で、2Lタンクでは2,000÷300＝約6.7時間しか持ちません。つまり「寝ている間に水切れで止まる」のはこの組み合わせです。夜通し使いたい場合は、8時間の消費量より大きいタンクを選ぶか、加湿量を落として持続時間を延ばしてください。加湿量の数値は計算例として置いた表示例で、実際の加湿量は方式・運転モード・室温・湿度で変わります。購入前に候補機種の表示加湿量とタンク容量をこの表に当てはめてください。</p>
<h2>大きければいい、でもない理由</h2>
<p>タンクが大きいほど給水回数は減りますが、水を入れたまま長期間放置すると衛生面の管理が難しくなります。特に超音波式は水の清掃・交換が前提です。目安は「1〜2日で使い切る容量」で、毎日使う家庭なら8時間消費量の1〜2倍程度が扱いやすい範囲です。方式ごとの手入れと電気代は<a href="{BASE}/kaden/kashitsuki-hoshiki/">加湿器の方式比較</a>、機種と価格帯は<a href="{BASE}/kaden/kashitsuki/">加湿器徹底比較</a>へ。湿度を上げすぎると窓が結露するため、室温20℃・湿度60%で露点約12.0℃という目安も<a href="{BASE}/nichiyou/ketsuro/">結露対策比較</a>で確認してください。暖房と併用する場合は<a href="{BASE}/kaden/danbou/">暖房器具の電気代比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>に重ねるのがおすすめです。</p>
<div class="note">出典: 水消費量と持続時間は加湿量×時間、タンク容量÷加湿量の当サイト計算（2026年12月21日作成）。加湿量200〜500ml/hは計算例の表示例で、個別機種の性能・価格は推測値を載せず、各商品ページの最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/kaden/kashitsuki-tank/"]),
faq=[("加湿量300ml/hの加湿器は2Lタンクで何時間持ちますか？","2,000ml÷300ml/h＝約6.7時間です。8時間の夜通し運転には2.4L必要なので、2Lタンクでは途中で水切れになります。4Lタンクなら約13.3時間持つ計算です。"),
("加湿器のタンク容量は大きいほど良いですか？","給水回数は減りますが、水を長期間入れっぱなしにすると衛生管理が難しくなります。1〜2日で使い切る容量、毎日使うなら8時間の消費量の1〜2倍程度が目安です。")]))


urls.append(page("/nichiyou/mochi/", "切り餅1kgは何個？家族人数別の消費回数と保存方法比較【2027年1月更新】",
"切り餅の個数を1個50gの計算例で換算。1kgは20個、4人家族が1人2個ずつ食べると1回8個で1kgは2.5回分。年末年始に買いすぎない量の決め方と、開封後の保存方法の使い分け付き。",
head_block("日用品 ＞ 切り餅","切り餅1kgは何個？家族人数別の消費回数","年末年始の切り餅は「何kg買うか」ではなく「何回食べるか」で決めると余りません。1個50gの計算例で、内容量を個数と食事回数に換算しました。")
+ table(["内容量（1個50g換算）","個数","2人家族（1人2個＝1回4個）","4人家族（1人2個＝1回8個）"],
[["500g","10個","2.5回分","1.25回分"],
["1kg","20個","5回分","2.5回分"],
["2kg","40個","10回分","5回分"]])
+ rakuten_btn("切り餅 個包装 1kg","切り餅を楽天で見る")
+ f"""<h2>計算の根拠と買い方の結論</h2>
<p>個数＝内容量÷1個の重さ、食事回数＝個数÷（人数×1人あたりの個数）で計算しています。例えば4人家族が1人2個ずつ食べる場合、1回で8個使うため、1kg（20個）では20÷8＝2.5回分です。正月三が日に毎朝食べるなら3回分＝24個が必要で、1kgでは少し足りず、2kgでは余る計算になります。1個の重さは商品で違うため、購入前に表示の内容量と個数を確認し、自分の家庭の1人あたり個数に置き換えてください。結論は、食べる回数が決まっている家庭は回数から逆算して必要量だけ買い、余りそうなら個包装タイプを選ぶことです。</p>
<h2>保存方法の使い分け</h2>
<p>未開封は商品表示の保存方法と賞味期限が優先です。開封後は空気に触れる面が増えるため、個包装なら未開封の個包装のまま、バラ入りなら密閉容器や保存袋に移して、表示の指示に従って保存してください。長く置く場合は冷凍保存が選択肢になりますが、解凍・加熱の方法は商品表示を確認してください。カビや異臭など異常が見られたものは食べずに処分してください。年始の食卓まわりは<a href="{BASE}/furusato/osechi/">ふるさと納税おせち2027</a>、お米の量比較は<a href="{BASE}/furusato/rice/">米徹底比較</a>、日用品のまとめ買いは<a href="{BASE}/nichiyou/">単価比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>と<a href="{BASE}/kaimawari/">買いまわり上限早見表</a>で確認してください。</p>
<div class="note">出典: 個数と食事回数は1個50gを計算例として置いた当サイト計算（2026年12月22日作成）。個別商品の1個の重さ・保存方法・賞味期限・価格は商品で異なるため推測値を載せず、各商品ページと商品表示の最新情報をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/mochi/"]),
faq=[("切り餅1kgは何個入りですか？","1個50gの計算例では1,000g÷50g＝20個です。1個の重さは商品で違うため、表示の内容量と個数で確認してください。"),
("4人家族で切り餅1kgは何回分ですか？","1人2個ずつ食べると1回8個使うため、20個入りの1kgは2.5回分です。三が日に毎朝食べる3回分なら24個が必要な計算になります。")]))

urls.append(page("/furusato/kakuteishinkoku/", "確定申告準備チェックリスト｜ふるさと納税・医療費控除の書類と期限【2027年1月更新】",
"1月から始める確定申告準備を書類別に整理。ふるさと納税の寄付金受領証明書、医療費控除の明細書、源泉徴収票の入手先と、医療費控除額の計算例（支払額30万円なら控除20万円）付き。",
head_block("ふるさと納税 ＞ 確定申告準備","確定申告準備チェックリスト｜書類と期限","確定申告で詰まるのは計算より書類集めです。1月のうちに「何を・どこから・いつまでに」を表で押さえれば、2月の申告は入力作業だけになります。")
+ table(["書類・データ","必要な人","入手先・準備方法","いつまでに"],
[["源泉徴収票","給与所得者","勤務先（年末調整後・1月頃交付が多い）","申告開始前"],
["寄付金受領証明書／寄付金控除に関する証明書","ふるさと納税した人","寄付先自治体・ポータルサイトのマイページ","申告開始前。電子証明書は発行に日数がかかる場合あり"],
["医療費の領収書・医療費通知","医療費控除を受ける人","医療機関・薬局・健康保険組合の医療費通知","1年分を集計し明細書を作成"],
["生命保険料・地震保険料の控除証明書","該当する保険加入者","保険会社（秋〜年末に送付されることが多い）","年末調整で提出済みなら申告では原則不要"],
["住宅ローン年末残高証明書","住宅ローン控除を受ける人","借入先金融機関","初年度は確定申告が必要な場合あり"]])
+ rakuten_btn("ふるさと納税","ふるさと納税を楽天で見る")
+ f"""<h2>医療費控除の計算例</h2>
<p>医療費控除額は原則「実際に支払った医療費の合計 − 保険金等で補填された金額 − 10万円」です（総所得金額等が200万円未満の場合は10万円ではなく総所得金額等の5%）。例えば補填なしで医療費が15万円なら控除額は5万円、30万円なら20万円、50万円なら40万円という計算になります。控除額の上限は200万円です。通院の交通費など対象になるもの・ならないものがあるため、明細書を作る前に国税庁の案内で対象範囲を確認してください。</p>
<h2>ワンストップ特例との関係（ここが落とし穴）</h2>
<p>ふるさと納税でワンストップ特例を申請済みでも、医療費控除などで確定申告をするとワンストップ特例の申請は無効になります。その場合は寄付金控除も含めて全件を確定申告に記載する必要があります。「ワンストップを出したから寄付は書かなくていい」は誤りです。寄付先が6自治体以上の人、確定申告が必要な人は最初から確定申告で申告してください。期限の全体像は<a href="{BASE}/furusato/itsumade/">ふるさと納税はいつまで？期限早見表</a>、上限の目安は<a href="{BASE}/furusato/simulator/">控除上限シミュレーター</a>、買う日・寄付する日の判定は<a href="{BASE}/kaidoki/">買い時判定</a>で確認できます。</p>
<h2>1月の準備順序（結論）</h2>
<p>①源泉徴収票と控除証明書の所在確認 ②寄付金受領証明書・電子証明書の取得 ③医療費の集計と明細書作成 ④申告方法（e-Taxか書面か）の決定とマイナンバーカード・利用者識別番号の確認。この4点を1月中に終えれば、申告期間に入ってから慌てません。2026年分の申告期間・期限は国税庁の最新案内で必ず確認してください。</p>
<div class="note">出典: 医療費控除の計算式・上限、ワンストップ特例が確定申告で無効になる扱いは国税庁・総務省の一般的な案内に基づく当サイトの整理（2026年12月23日作成）。税額の計算や申告要否の判定は個別事情で変わるため、このページは準備の目安です。正確な扱いは国税庁の案内・税務署・税理士にご確認ください。個別商品の価格は推測値を載せていません。</div>"""
+ related([x for x in ALL if x[0]!="/furusato/kakuteishinkoku/"]),
faq=[("医療費が30万円かかった場合、医療費控除額はいくらですか？","保険金等の補填がない場合、30万円−10万円＝20万円が控除額の計算例です。総所得金額等が200万円未満の場合は10万円の代わりに総所得金額等の5%を引きます。上限は200万円です。"),
("ワンストップ特例を申請済みでも確定申告に寄付を書く必要がありますか？","はい。医療費控除などで確定申告をするとワンストップ特例の申請は無効になるため、ふるさと納税の寄付金控除も含めて全件を確定申告に記載する必要があります。")]))



urls.append(page("/kaden/kuuki-seijouki/", "空気清浄機の適用床面積｜CADRと換気回数で失敗しない選び方【2027年1月更新】",
"2月の花粉シーズンに向け、空気清浄機の能力をCADR（風量）と部屋の体積から計算。20㎡・天井高2.4mの部屋（48㎥）ならCADR240㎥/hで1時間に5回分の空気を処理する計算になります。",
head_block("家電 ＞ 空気清浄機","空気清浄機の適用床面積｜CADRと換気回数で計算","空気清浄機の「適用床面積」だけでは比べられません。能力の実数であるCADR（1時間にきれいにできる空気の量、㎥/h）を部屋の体積で割ると、1時間に何回分の空気を処理できるかが分かります。")
+ table(["部屋の広さ（天井高2.4m仮定）","部屋の体積","CADR120㎥/h","CADR240㎥/h","CADR360㎥/h"],
[["10㎡（約6畳）","24㎥","5回/時","10回/時","15回/時"],
["20㎡（約12畳）","48㎥","2.5回/時","5回/時","7.5回/時"],
["30㎡（約18畳）","72㎥","約1.7回/時","約3.3回/時","5回/時"]])
+ rakuten_btn("空気清浄機 花粉 HEPA","空気清浄機を楽天で見る")
+ f"""<h2>計算の根拠と読み方</h2>
<p>部屋の体積＝床面積×天井高、換気回数（処理回数）＝CADR÷体積で計算しています。例えば20㎡・天井高2.4mなら体積は48㎥で、CADR240㎥/hの機種は240÷48＝5回/時、つまり1時間で部屋の空気5回分を処理する計算です。表のCADR120・240・360㎥/hと天井高2.4mは計算例として置いた数値です。実際のCADR表示の有無や測定条件はメーカーで異なるため、候補機種の仕様表で風量（㎥/分表示なら60倍して㎥/hに換算）と適用床面積の両方を確認してください。畳数の換算は1畳＝約1.65㎡の概算です。</p>
<h2>花粉シーズン前の結論</h2>
<p>2月から花粉が飛び始める地域では、シーズン直前より1月中に用意する方が在庫と配送に余裕があります。選ぶ順番は、①使う部屋の体積から必要なCADRを逆算する ②フィルターの交換周期と入手しやすさを確認する ③置き場所（壁際でも吸気できるか、寝室なら運転音）を確認する、の3点です。加湿機能付きを選ぶ場合は湿度の上げすぎによる結露にも注意してください。室温20℃・湿度60%で露点約12.0℃という目安は<a href="{BASE}/nichiyou/ketsuro/">結露対策比較</a>、加湿方式の違いは<a href="{BASE}/kaden/kashitsuki-hoshiki/">加湿器の方式比較</a>、暖房との併用は<a href="{BASE}/kaden/danbou/">暖房器具の電気代比較</a>、消耗品のまとめ買いは<a href="{BASE}/nichiyou/">日用品まとめ買い単価比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>で確認してください。</p>
<div class="note">出典: 換気回数はCADR÷（床面積×天井高）の当サイト計算（2026年12月24日作成）。天井高2.4m・CADR120〜360㎥/h・1畳約1.65㎡は計算例の仮定です。個別機種の性能・価格・フィルター交換周期は推測値を載せず、各商品ページとメーカー仕様の最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/kaden/kuuki-seijouki/"]),
faq=[("空気清浄機のCADRはどう見ればいいですか？","CADR（㎥/h）を部屋の体積（床面積×天井高）で割ると、1時間に処理できる回数になります。20㎡・天井高2.4m（48㎥）の部屋でCADR240㎥/hなら5回/時です。風量が㎥/分表示の場合は60倍して換算してください。"),
("花粉対策の空気清浄機はいつ買うのがいいですか？","花粉が飛び始める2月より前に、1月中に用意すると在庫と配送に余裕があります。使う部屋の体積から必要なCADRを逆算し、フィルター交換のしやすさも合わせて確認してください。")]))


urls.append(page("/nichiyou/kafun-mask/", "花粉対策マスク必要枚数｜シーズン90日で家族何枚？箱数計算【2027年1月更新】",
"2月からの花粉シーズンに向け、マスクの必要枚数を期間と人数から計算。1日1枚なら90日で1人90枚、4人家族で360枚＝50枚箱で8箱。買いすぎ・買い足しの手間を減らす箱数早見表付き。",
head_block("日用品 ＞ 花粉対策","花粉対策マスク必要枚数｜シーズン何枚いる？","マスクのまとめ買いは「何箱」ではなく「何日分」で数えると過不足がなくなります。1日1枚を前提に、期間と人数から必要枚数と50枚箱の箱数を計算しました。")
+ table(["使う期間（1日1枚）","1人","2人","4人家族","4人分の50枚箱換算"],
[["30日","30枚","60枚","120枚","3箱（150枚）"],
["60日","60枚","120枚","240枚","5箱（250枚）"],
["90日","90枚","180枚","360枚","8箱（400枚）"]])
+ rakuten_btn("マスク 50枚 箱 花粉","マスクを楽天で見る")
+ f"""<h2>計算の根拠と読み方</h2>
<p>必要枚数＝使う日数×人数×1日あたりの枚数、箱数＝必要枚数÷1箱の枚数（小数点以下は切り上げ）で計算しています。例えば4人家族が90日間、1日1枚ずつ使う場合は90×4×1＝360枚で、50枚箱なら360÷50＝7.2を切り上げて8箱（400枚）です。余る40枚は予備として使えます。外出の前後で交換して1日2枚使う人は表の枚数を2倍にしてください。その場合は4人家族・90日で720枚、50枚箱で15箱（750枚）になります。花粉の飛散期間とピークは地域・年・花粉の種類で変わるため、30日・60日・90日は計算例として置いた期間です。自分の地域の飛散予報と、実際にマスクを使う日（外出日だけか毎日か）に置き換えてください。</p>
<h2>シーズン前の結論（2月に向けた準備）</h2>
<p>買う順番は、①家族のうちマスクを使う人数と1日の交換回数を決める ②使う期間を決めて必要枚数を計算する ③サイズ・耳ひもの形状など家族に合う型を先に少量で確認してから箱買いする、の3点です。型が合わないマスクをシーズン分まとめ買いすると、枚数が足りていても使わなくなります。室内の花粉対策は<a href="{BASE}/kaden/kuuki-seijouki/">空気清浄機の適用床面積｜CADRと換気回数で計算</a>、乾燥と結露のバランスは<a href="{BASE}/nichiyou/ketsuro/">結露対策比較</a>、日用品のまとめ買いの単価は<a href="{BASE}/nichiyou/">日用品まとめ買い単価比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>と<a href="{BASE}/kaimawari/">買いまわり上限早見表</a>で確認してください。症状が強い場合は自己判断で我慢せず、医療機関への相談も検討してください。</p>
<div class="note">出典: 必要枚数と箱数は「日数×人数×1日の枚数」「必要枚数÷1箱の枚数（切り上げ）」の当サイト計算（2026年12月25日作成）。30〜90日・1日1〜2枚・50枚箱は計算例の仮定で、飛散期間は地域・年で変わります。個別商品の性能・価格は推測値を載せず、各商品ページの最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/kafun-mask/"]),
faq=[("花粉シーズンにマスクは何枚必要ですか？","1日1枚なら30日で1人30枚、60日で60枚、90日で90枚です。4人家族が90日使う場合は360枚で、50枚箱なら8箱（400枚）が目安になります。1日2枚交換する場合は枚数が2倍になります。"),
("マスクはシーズン分をまとめ買いした方がいいですか？","必要枚数を計算してから買うと買い足しの手間と買いすぎを減らせます。ただしサイズや耳ひもの型が合わないと使わなくなるため、型を少量で確認してから箱買いするのが安全です。")]))


urls.append(page("/kaden/kashitsuki-suidoudai/", "加湿器の水道代はいくら？1か月72Lでも月約14円の計算【2027年1月更新】",
"加湿器の水道代を加湿量から計算。加湿量300ml/hを1日8時間・30日使うと水は72Lで、上下水道あわせて200円/㎥の仮定では月約14円。24時間つけっぱなしでも月約43円で、水道代より電気代と手入れが本命です。",
head_block("家電 ＞ 加湿器の水道代","加湿器の水道代はいくら？1か月72Lでも月約14円","結論：加湿器の水道代は月十数円〜数十円で、ランニングコストの誤差です。加湿量300ml/hを1日8時間・30日使っても水は72L、上下水道あわせて200円/㎥の仮定で月約14円。方式で月約2,200〜3,100円まで変わる電気代とは桁が違います。")
+ table(["加湿量（表示例）","1日8時間の水量","30日の水量","水道代/月（200円/㎥仮定）","水道代/月（300円/㎥仮定）"],
[["200ml/h","1.6L","48L","約10円","約14円"],
["300ml/h","2.4L","72L","約14円","約22円"],
["400ml/h","3.2L","96L","約19円","約29円"],
["500ml/h","4.0L","120L","約24円","約36円"]])
+ rakuten_btn("加湿器 大容量タンク","加湿器を楽天で見る")
+ f"""<h2>計算の根拠と自分の単価への置き換え方</h2>
<p>水量（L）＝加湿量（ml/h）×使用時間（h）÷1,000、水道代＝水量÷1,000（㎥）×従量単価（円/㎥）で計算しています。例えば加湿量300ml/hを1日8時間・30日使うと300×8×30÷1,000＝72L＝0.072㎥で、単価200円/㎥なら0.072×200＝14.4円、約14円です。24時間つけっぱなしでも300×24×30÷1,000＝216Lで月約43円（200円/㎥仮定）にとどまります。水道料金の基本料金は加湿器を使わなくてもかかるため、追加分は従量単価だけで見るのが正しい計算です。単価は自治体と使用量の段階で変わり、下水道使用料も従量でかかる地域が多いため、検針票や料金表で「上水道＋下水道の従量単価の合計」を確認して置き換えてください。表の200円・300円/㎥は仮定例です。</p>
<h2>水の入れ替えをケチる理由にもならない</h2>
<p>衛生のためにタンクの残り水を捨てる分も、金額では誤差です。仮に毎日0.5Lを捨てても30日で15L、200円/㎥仮定で月約3円の追加にしかなりません。水道代を理由に継ぎ足しを続けるより、表示どおりに水を入れ替えて手入れを楽にする方が合理的です。給水の手間そのものはタンク容量と加湿量で決まるため、<a href="{BASE}/kaden/kashitsuki-tank/">加湿器タンク容量と給水回数</a>で持続時間を先に確認してください。なお、精製水・純水の使用が指定されている機種は、水の購入費が水道代より大きくなる場合があります。その場合は商品表示の指定を優先し、購入費を別に計算してください。</p>
<h2>結論：水道代では選ばない。電気代と手入れで選ぶ</h2>
<p>加湿器のランニングコストで差が出るのは、水道代ではなく電気代とフィルター等の消耗品・手入れです。電気代は方式で月約30円〜約3,100円まで開くため、<a href="{BASE}/kaden/kashitsuki-hoshiki/">加湿器の方式比較</a>で方式を先に決め、機種と価格帯は<a href="{BASE}/kaden/kashitsuki/">加湿器徹底比較</a>で並べてください。湿度を上げすぎると窓が結露するため、室温20℃・湿度60%で露点約12.0℃という目安も<a href="{BASE}/nichiyou/ketsuro/">結露対策比較</a>で確認を。暖房と併用する場合は<a href="{BASE}/kaden/danbou/">暖房器具の電気代比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>に重ねるのがおすすめです。</p>
<div class="note">出典: 水量と水道代は「加湿量×時間÷1,000」「水量（㎥）×従量単価」の当サイト計算（2026年12月26日作成）。加湿量200〜500ml/hと単価200円・300円/㎥は計算例の仮定で、実際の加湿量は方式・運転モード・室温・湿度で、単価は自治体・使用量段階で変わります。個別機種の性能・価格は推測値を載せず、各商品ページの最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/kaden/kashitsuki-suidoudai/"]),
faq=[("加湿器の水道代は1か月いくらですか？","加湿量300ml/hを1日8時間・30日使うと水は72Lで、上下水道あわせて200円/㎥の仮定では月約14円、300円/㎥の仮定でも月約22円です。単価は自治体で変わるため、検針票の従量単価で計算し直してください。"),
("加湿器を24時間つけっぱなしにすると水道代はいくらですか？","加湿量300ml/hなら30日で216L、200円/㎥の仮定で月約43円です。水道代より、方式で大きく変わる電気代と手入れの方がランニングコストの本命です。")]))

urls.append(page("/nichiyou/valentine-choco/", "バレンタインチョコ予算配分｜本命・義理・自分用を人数で計算【2027年1月更新】",
"2月のバレンタインに向け、チョコの予算を本命・義理・自分用の人数から逆算。義理10人に1人500円なら5,000円、1,000円なら10,000円。箱チョコの1粒単価の計算表つきで、総額が膨らむ前に上限を決められます。",
head_block("日用品 ＞ バレンタイン","バレンタインチョコ予算配分｜人数から総額を逆算","結論：バレンタインの予算は「1個いくら」より先に「誰に何人分」で決めると膨らみません。義理10人に1人500円なら総額5,000円、1人1,000円なら10,000円。人数が増えるほど1人あたりの上限設定が総額を左右します。")
+ table(["義理チョコを渡す人数","1人500円の場合","1人1,000円の場合","差額"],
[["5人","2,500円","5,000円","2,500円"],
["10人","5,000円","10,000円","5,000円"],
["20人","10,000円","20,000円","10,000円"]])
+ rakuten_btn("バレンタイン チョコレート","バレンタインチョコを楽天で見る")
+ f"""<h2>総額の計算式と配分の決め方</h2>
<p>総額＝本命分＋（義理の1人あたり上限×人数）＋自分用＋送料・ラッピング等の実費、で計算します。例えば本命3,000円＋義理10人×500円＋自分用2,000円なら、商品代だけで3,000＋5,000＋2,000＝10,000円です。義理を1人1,000円に上げると同じ構成で15,000円になり、差は5,000円です。表と例の金額は相場の主張ではなく、自分の上限を置き換えるための計算例です。先に渡す相手の人数を書き出し、次に区分ごとの1人あたり上限を決め、最後に総額が家計の許容範囲に収まるか確認する順番にしてください。人数を減らせない場合は、1人あたり上限を下げるか、自分用を別月の楽しみに回す方が、本命分を削るより後悔が少なくなります。</p>
<h2>箱チョコは1粒単価でも比べる</h2>
<p>同じ予算でも粒数が違えば見た目の豪華さと満足感が変わります。1粒単価＝箱の価格÷粒数で計算すると、例えば3,000円の箱は6粒で1粒500円、12粒で1粒250円です。5,000円の箱でも12粒なら1粒約417円で、3,000円6粒より1粒単価は下がります。ただし粒の大きさ・素材・ブランド・包装が違うため、1粒単価だけで優劣は決まりません。相手が一度に食べ切れる量か、個包装かどうか、賞味期限とお届け日が2月14日に間に合うかも合わせて確認してください。まとめ買いの損益判定の考え方は<a href="{BASE}/nichiyou/fukubukuro/">福袋の損益判定</a>、日用品の単価比較は<a href="{BASE}/nichiyou/">日用品まとめ買い単価比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>と<a href="{BASE}/kaimawari/">買いまわり上限早見表</a>で確認できます。食品ギフトの申込期日を見る習慣は<a href="{BASE}/furusato/osechi/">ふるさと納税おせちの申込期日比較</a>も参考になります。</p>
<div class="note">出典: 総額と1粒単価は「区分ごとの上限×人数の合計」「箱の価格÷粒数」の当サイト計算（2026年12月27日作成）。表中の500円・1,000円・3,000円等は予算上限の計算例で、個別商品の価格や相場の推測値ではありません。実際の価格・送料・賞味期限・お届け日は各商品ページの最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/valentine-choco/"]),
faq=[("バレンタインチョコの予算はどう決めればいいですか？","先に渡す相手の人数を書き出し、本命・義理・自分用の区分ごとに1人あたりの上限を決めて合計してください。義理10人なら1人500円で5,000円、1人1,000円で10,000円となり、人数が多いほど1人あたりの設定が総額を左右します。"),
("箱チョコの1粒単価はどう計算しますか？","箱の価格を粒数で割ります。例えば3,000円6粒なら1粒500円、3,000円12粒なら1粒250円です。ただし粒の大きさや素材、包装が違うため、1粒単価だけで選ばず賞味期限とお届け日も確認してください。")]))

urls.append(page("/nichiyou/hikkoshi-danboru/", "引っ越し段ボール必要数｜荷物の総量から箱数を計算【2027年1月更新】",
"3月の引っ越しシーズンに向け、段ボールの必要数を荷物の総量から逆算。120サイズ（約60L）換算で荷物600Lなら10箱、1,800Lなら30箱、3,600Lなら60箱。予備1割と重い物は小さい箱、という配分まで計算できます。",
head_block("日用品 ＞ 引っ越し","引っ越し段ボール必要数｜荷物の総量から箱数を計算","結論：段ボールの必要数は間取りの目安より、荷物の総量（L）を箱の容量で割る方が当たります。120サイズ（約50×40×30cm＝約60L）換算なら、荷物600Lで10箱、1,800Lで30箱、3,600Lで60箱。ここに予備1割を足して用意してください。")
+ table(["荷物の総量（計算例）","120サイズ約60L換算","予備1割込み（切り上げ）","想定の目安"],
[["600L","10箱","11箱","単身・荷物少なめ"],
["1,200L","20箱","22箱","単身〜2人"],
["1,800L","30箱","33箱","2人暮らし"],
["3,600L","60箱","66箱","家族世帯"]])
+ rakuten_btn("引っ越し 段ボール 120サイズ セット","引っ越し用段ボールを楽天で見る")
+ f"""<h2>計算の根拠と自分の荷物量の測り方</h2>
<p>箱の容量（L）＝縦×横×高さ（cm）÷1,000、必要数＝荷物の総量÷箱の容量で計算しています。例えば120サイズの目安寸法50×40×30cmなら50×40×30÷1,000＝60Lで、荷物1,800Lなら1,800÷60＝30箱、予備1割を足すと33箱です。100サイズ（約40×30×30cm）は約36L、140サイズ（約60×45×35cm）は約94.5Lが同じ計算での容量です。自分の荷物総量は、収納棚やクローゼットを区画ごとに「幅×奥行×高さ」で測って合計すると概算できます。例えば幅90cm×奥行40cm×高さ180cmの棚1台分は90×40×180÷1,000＝648Lで、120サイズ約11箱分です。表の600〜3,600Lは計算例として置いた総量で、間取り別の平均を主張するものではありません。家具・家電そのものは箱に入らないため総量から除き、箱に入れる物だけを数えてください。</p>
<h2>サイズ配分：重い物は小さい箱、軽い物は大きい箱</h2>
<p>容量だけで揃えると、大きい箱に本や食器を詰めて持てない箱ができます。重さの目安として1箱15kgを上限に置くと、1冊300gの本なら50冊で15kgに達するため、本は100サイズ（約36L）に分ける方が安全です。逆に衣類・寝具・クッションなど軽くてかさばる物は140サイズ（約94.5L）で箱数を減らせます。配分の目安は、重い物（本・食器・工具）を小さい箱、雑貨・調理器具を120サイズ、衣類・寝具を大きい箱に振り分けることです。引っ越し業者から無料提供される箱数とサイズはプランで異なるため、不足分だけを買い足す前に、見積り時の提供条件を確認してください。3月は引っ越し需要が集中する時期のため、箱と緩衝材は直前より早めに用意する方が在庫と配送に余裕があります。</p>
<h2>新生活の準備とあわせて確認</h2>
<p>引っ越し先の家電容量は<a href="{BASE}/kaden/shinseikatsu/">新生活家電の容量早見表</a>、日用品のまとめ買い単価は<a href="{BASE}/nichiyou/">日用品まとめ買い単価比較</a>、退去前の掃除道具は<a href="{BASE}/nichiyou/osouji/">大掃除グッズ比較</a>、まとめ買いの損益判定は<a href="{BASE}/nichiyou/fukubukuro/">福袋の損益判定</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>と<a href="{BASE}/kaimawari/">買いまわり上限早見表</a>で確認してください。</p>
<div class="note">出典: 箱の容量と必要数は「縦×横×高さ÷1,000」「荷物の総量÷箱の容量」の当サイト計算（2026年12月28日作成）。寸法（100サイズ約40×30×30cm・120サイズ約50×40×30cm・140サイズ約60×45×35cm）、荷物総量600〜3,600L、本1冊300g・1箱15kg上限は計算例の仮定です。実際の寸法・強度・価格・業者の無料提供条件は推測値を載せず、各商品ページと見積り条件の最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/hikkoshi-danboru/"]),
faq=[("引っ越しの段ボールは何箱必要ですか？","荷物の総量を箱の容量で割ると概算できます。120サイズ（約60L）換算では荷物600Lで10箱、1,800Lで30箱、3,600Lで60箱が目安で、予備1割を足して11箱・33箱・66箱を用意すると不足しにくくなります。"),
("段ボールのサイズはどう使い分けますか？","重い物は小さい箱、軽くてかさばる物は大きい箱が基本です。1箱15kgを上限の目安にすると、1冊300gの本は50冊で15kgに達するため、本や食器は100サイズ、衣類や寝具は140サイズに分けると持ちやすくなります。")]))


urls.append(page("/kaden/joshitsuki/", "除湿機の除湿量とタンク満水時間｜部屋干し何時間で乾く計算【2027年1月更新】",
"梅雨前の除湿機選びを除湿能力（L/日）から計算。洗濯物の水分が2Lなら除湿能力6L/日で8時間、10L/日で4.8時間、12L/日で4時間が目安。タンクが満水になるまでの時間も表で確認できます。",
head_block("家電 ＞ 除湿機","除湿機の除湿量とタンク満水時間｜部屋干し何時間で乾く計算","結論：除湿機の「除湿能力○L/日」は、24時間で取り除ける水の量です。洗濯物に残る水分を2Lと置くと、除湿能力6L/日では約8時間、10L/日では約4.8時間、12L/日では約4時間で取り切る計算になります。畳数の表示だけでなく、この時間で比べると部屋干しに足りるかが分かります。")
+ table(["除湿能力（表示例）","1時間あたりの除湿量","洗濯物の水分2Lを取り切る時間","洗濯物の水分3Lを取り切る時間"],
[["6L/日","0.25L/時","8時間","12時間"],
["10L/日","約0.42L/時","4.8時間","7.2時間"],
["12L/日","0.5L/時","4時間","6時間"]])
+ rakuten_btn("除湿機 衣類乾燥 部屋干し","除湿機を楽天で見る")
+ f"""<h2>計算の根拠と読み方</h2>
<p>1時間あたりの除湿量＝除湿能力（L/日）÷24、取り切る時間＝洗濯物の水分（L）÷1時間あたりの除湿量で計算しています。例えば除湿能力10L/日なら10÷24＝約0.42L/時で、水分2Lなら2÷0.42＝約4.8時間です。表の除湿能力6・10・12L/日と洗濯物の水分2L・3Lは計算例として置いた数値です。実際の洗濯物の水分は衣類の素材・量・脱水の強さで変わり、除湿能力の測定条件も方式やメーカーで異なるため、カタログの数値は同じ条件で機種を比べる物差しとして使い、実際の乾く時間は部屋の広さ・室温・湿度・干し方で前後すると考えてください。ドアを閉めて干す部屋を小さく区切るほど、同じ能力でも効きやすくなります。</p>
<h2>タンク満水時間もセットで見る</h2>
<p>除湿能力が大きくてもタンクが小さいと、途中で満水になって止まります。満水までの時間＝タンク容量÷1時間あたりの除湿量で、例えば除湿能力10L/日（約0.42L/時）では、タンク2Lで約4.8時間、3Lで約7.2時間、4Lで約9.6時間です。夜に干して朝まで運転したい場合は、洗濯物の水分を取り切る時間よりタンク満水時間が短くないかを確認してください。連続排水に対応する機種は水捨ての手間が変わるため、設置場所に排水先があるかも合わせて確認がおすすめです。</p>
<h2>梅雨前に決める順番</h2>
<p>季節カレンダーでは5月の「梅雨前除湿・衣類乾燥」が需要期です。直前より前に用意すると在庫と配送に余裕があります。決める順番は、①部屋干しが主用途か、部屋の除湿が主用途か ②洗濯物の量から必要な除湿能力を上の表で逆算する ③タンク容量と満水時間、運転音、置き場所を確認する、の3点です。冬の結露対策と湿度の目安は<a href="{BASE}/nichiyou/ketsuro/">結露対策比較</a>、加湿側の方式と電気代は<a href="{BASE}/kaden/kashitsuki-hoshiki/">加湿器の方式比較</a>、空気清浄機の能力計算は<a href="{BASE}/kaden/kuuki-seijouki/">空気清浄機の適用床面積</a>、日用品のまとめ買い単価は<a href="{BASE}/nichiyou/">日用品まとめ買い単価比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>と<a href="{BASE}/kaimawari/">買いまわり上限早見表</a>で確認してください。</p>
<div class="note">出典: 1時間あたりの除湿量・取り切る時間・タンク満水時間は「除湿能力÷24」「水分÷1時間あたりの除湿量」「タンク容量÷1時間あたりの除湿量」の当サイト計算（2026年12月29日作成）。除湿能力6〜12L/日、洗濯物の水分2〜3L、タンク2〜4Lは計算例の仮定です。個別機種の除湿能力の測定条件・性能・価格は推測値を載せず、各商品ページとメーカー仕様の最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/kaden/joshitsuki/"]),
faq=[("除湿能力10L/日の除湿機で部屋干しは何時間で乾きますか？","洗濯物に残る水分を2Lと置いた計算では、10L/日は1時間あたり約0.42Lを取り除くため、2÷0.42＝約4.8時間です。水分が3Lなら約7.2時間になります。実際の時間は室温・湿度・干し方・脱水の強さで変わります。"),
("除湿機のタンク容量はどう選べばいいですか？","満水までの時間＝タンク容量÷1時間あたりの除湿量で確認してください。除湿能力10L/日ではタンク2Lで約4.8時間、3Lで約7.2時間、4Lで約9.6時間が目安です。夜通し運転したい場合は満水時間が運転時間より短くない容量が安心です。")]))

urls.append(page("/nichiyou/hiyakedome/", "日焼け止め1本は何日持つ？使用量から本数を計算【2027年1月更新】",
"4月の紫外線シーズンに向け、日焼け止め1本が何日持つかを内容量と1日の使用量から計算。60gを1日2g使うと30日、1日4gなら15日。90日使う場合に必要な総量と本数、1日あたり金額の計算表つき。",
head_block("日用品 ＞ 日焼け止め","日焼け止め1本は何日持つ？使用量から本数を計算","結論：日焼け止めが何日持つかは「内容量÷1日の使用量」で決まります。例えば60gを1日2g使う計算では30日、1日4gなら15日です。塗る範囲と塗り直しの回数が増えるほど、同じ1本でも持つ日数は半分以下になります。")
+ table(["内容量（計算例）","1日1gの場合","1日2gの場合","1日4gの場合"],
[["40g","40日","20日","10日"],
["60g","60日","30日","15日"],
["80g","80日","40日","20日"]])
+ rakuten_btn("日焼け止め","日焼け止めを楽天で見る")
+ f"""<h2>計算の根拠と自分の1日量の出し方</h2>
<p>使える日数＝内容量（g）÷1日の使用量（g）、1日の使用量＝1回に使う量×1日の回数で計算しています。例えば60gを1回1g・1日2回で使うと、1日の使用量は2gで、60÷2＝30日です。表の内容量40〜80gと1日1〜4gは、自分の使い方に置き換えるための計算例です。1回に必要な量や塗り直しの目安は製品表示と使用場面で異なるため、ここでは推奨量を断定せず、商品表示の使い方を優先してください。自分の量を測る場合は、開封直後の重さと1週間後の重さの差を7で割ると、実測の1日量が出せます。容器ごと量る場合は同じ容器で比べ、差だけを見れば容器の重さは相殺されます。</p>
<h2>シーズン90日なら何g・何本必要か</h2>
<p>必要総量＝1日の使用量×使う日数、必要本数＝必要総量÷1本の内容量（切り上げ）で計算します。90日使う計算例では、1日1gなら総量90gで40g入りは90÷40＝2.25本のため3本、1日2gなら総量180gで60g入りは180÷60＝3本、1日4gなら総量360gで80g入りは360÷80＝4.5本のため5本です。家族で共有する場合は、人数分の1日量を合計してから同じ計算に当てはめてください。買い過ぎを避けるには、シーズン分を一度に揃える前に、開封後の使用目安と保管方法を商品表示で確認し、まず1本の実測から本数を決める方が無駄が少なくなります。</p>
<h2>価格は「1日あたり金額」でも比べる</h2>
<p>1日あたり金額＝価格÷使える日数で計算します。例えば価格2,000円・60g・1日2gという計算例では、使える日数は30日で、2,000÷30＝約67円/日です。同じ価格でも内容量が違えば、1gあたり金額＝価格÷内容量も変わります。ただし、肌への合い方、塗り心地、落とし方、耐水性などの表示が違えば、単価だけで優劣は決まりません。まず使用感と表示条件で候補を絞り、残った候補同士を1gあたり・1日あたり金額で比べる順番がおすすめです。春の花粉シーズンの消耗品計算は<a href="{BASE}/nichiyou/kafun-mask/">花粉対策マスク必要枚数</a>、空気清浄機の能力計算は<a href="{BASE}/kaden/kuuki-seijouki/">空気清浄機の適用床面積</a>、日用品のまとめ買い単価は<a href="{BASE}/nichiyou/">日用品まとめ買い単価比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>と<a href="{BASE}/kaimawari/">買いまわり上限早見表</a>で確認してください。</p>
<div class="note">出典: 使える日数・必要総量・必要本数・1日あたり金額は「内容量÷1日の使用量」「1日の使用量×日数」「必要総量÷内容量（切り上げ）」「価格÷使える日数」の当サイト計算（2026年12月30日作成）。内容量40〜80g、1日1〜4g、90日、価格2,000円は計算例の仮定で、個別商品の価格・推奨使用量・効果の主張ではありません。実際の使用量・塗り直し・開封後の目安は各商品表示の最新内容をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/hiyakedome/"]),
faq=[("日焼け止め60gは1か月持ちますか？","1日2g使う計算では60÷2＝30日で、約1か月です。1日1gなら60日、1日4gなら15日になります。実際の日数は塗る範囲と塗り直しの回数で変わります。"),
("日焼け止めを90日使う場合、何本必要ですか？","必要総量は1日の使用量×90日で計算します。1日2gなら180gで、60g入りなら3本です。1日4gなら360gで、80g入りなら切り上げて5本になります。")]))

urls.append(page("/nichiyou/suitcase/", "スーツケース容量の選び方｜泊数と人数でL数を計算【2027年1月更新】",
"GWや帰省に向け、スーツケースの必要容量を泊数と人数から計算。1日分の荷物5L・固定分5L・帰りの余白2割の計算例では、2泊3日で1人25L、3泊4日で約32L、5泊6日で約44L。2人分と重さの目安も表で確認できます。",
head_block("日用品 ＞ 旅行グッズ","スーツケース容量の選び方｜泊数と人数でL数を計算","結論：必要容量は「（1日分の荷物×日数×人数＋固定分）÷0.8」で概算できます。1日分5L・固定分5L・帰りの余白2割という計算例では、2泊3日で1人25L、3泊4日で約32L、5泊6日で約44Lです。泊数だけで選ぶより、洗濯の有無と人数で調整する方が失敗しにくくなります。")
+ table(["泊数（計算例）","1人分の必要容量","2人分の必要容量"],
[["1泊2日","約19L","約32L"],
["2泊3日","25L","約44L"],
["3泊4日","約32L","約57L"],
["5泊6日","約44L","約82L"],
["7泊8日","約57L","約107L"]])
+ rakuten_btn("スーツケース 容量","スーツケースを楽天で見る")
+ f"""<h2>計算の根拠と自分の荷物への置き換え方</h2>
<p>必要容量＝（1日分の荷物量×旅行日数×人数＋固定分）÷0.8で計算しています。最後の÷0.8は、帰りのお土産や現地購入品のために容量の2割を空けておく置き方です。例えば2泊3日・1人なら（5L×3日×1人＋5L）÷0.8＝25L、3泊4日・1人なら（5L×4日＋5L）÷0.8＝31.25Lで約32Lです。表の1日分5L（着替え・下着などの計算例）と固定分5L（洗面用品・充電器・常備薬など泊数によらない物）は、自分の荷物に置き換えるための仮定です。冬服でかさばる場合は1日分を大きく置き直してください。例えば1日分7Lと置くと、3泊4日・1人は（7L×4日＋5L）÷0.8＝41.25Lで約42Lとなり、通常の計算例より約10L大きくなります。容量表示の測り方はメーカーで異なる場合があるため、同じL数でも外寸と内寸を合わせて確認してください。</p>
<h2>洗濯できると容量は頭打ちになる</h2>
<p>泊数が増えても、現地で洗濯できるなら着替えは日数分すべて持つ必要がありません。式の「旅行日数」を「着替えを持っていく日数」に置き換えると、例えば7泊8日でも着替え3日分で回す計算例では（5L×3日＋5L）÷0.8＝25Lで、2泊3日の表と同じ容量になります。逆に洗濯できない・厚手の服が多い・お土産が多い旅では、余白の2割を大きく取るか、1日分を増やして計算し直す方が安全です。2人分を1個にまとめる場合は表の右列、1人1個に分ける場合は中央列を人数分用意する考え方になります。まとめるほど1個が重くなるため、次の重さの目安もセットで確認してください。</p>
<h2>容量と一緒に「重さ」も計算する</h2>
<p>中身の重さは、詰め方で変わりますが、計算例として容量1Lあたり0.12〜0.18kgと置くと、40Lで4.8〜7.2kg、60Lで7.2〜10.8kg、80Lで9.6〜14.4kgです。これにスーツケース本体の重さが加わります。飛行機を使う場合は機内持ち込み・預け入れのサイズと重量の条件が航空会社・路線・機材で異なるため、容量のL数だけで判断せず、利用する航空会社の最新条件と商品の総外寸・本体重量を確認してください。引っ越しの箱数計算は<a href="{BASE}/nichiyou/hikkoshi-danboru/">引っ越し段ボール必要数</a>、新生活の家電容量は<a href="{BASE}/kaden/shinseikatsu/">新生活家電の容量早見表</a>、日用品のまとめ買い単価は<a href="{BASE}/nichiyou/">日用品まとめ買い単価比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>と<a href="{BASE}/kaimawari/">買いまわり上限早見表</a>で確認してください。</p>
<div class="note">出典: 必要容量・重さは「（1日分×日数×人数＋固定分）÷0.8」「容量×0.12〜0.18kg/L」の当サイト計算（2026年12月31日作成）。1日分5L・固定分5L・余白2割・冬服の1日分7L・1Lあたり0.12〜0.18kgは計算例の仮定で、個別商品の容量・価格・航空会社の規定ではありません。実際の容量表示・外寸・本体重量・価格と、航空会社の持ち込み条件は各商品ページと航空会社の最新表示をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/suitcase/"]),
faq=[("2泊3日のスーツケースは何L必要ですか？","1日分の荷物5L・固定分5L・帰りの余白2割という計算例では、（5L×3日＋5L）÷0.8＝25Lです。冬服でかさばる場合やお土産が多い場合は、1日分や余白を大きく置き直して計算してください。"),
("家族2人分を1個のスーツケースにまとめる場合の容量は？","同じ計算例では2泊3日で約44L、3泊4日で約57L、5泊6日で約82Lです。まとめるほど重くなるため、容量1Lあたり0.12〜0.18kgという計算例で中身の重さも確認し、本体重量と合わせて持ち運べるか判断してください。")]))


urls.append(page("/nichiyou/ehomaki/", "恵方巻き何本買う？家族人数と太さで量を計算【2027年1月更新】",
"2月3日の節分に向け、恵方巻きの必要本数を家族人数と1人分から計算。長さ13cmの計算例では直径4.5cmで体積約207㎤、5cmで約255㎤、6cmで約368㎤。同じ長さでも太さで量は約1.8倍変わります。",
head_block("日用品 ＞ 恵方巻き","恵方巻き何本買う？家族人数と太さで量を計算","結論：本数は「人数×1人分」で決め、太さは体積で比べます。長さ13cmの計算例では、直径4.5cmで約207㎤、5cmで約255㎤、6cmで約368㎤。同じ13cmでも直径6cmは4.5cmの約1.8倍の量です。4人家族で1人半分なら2本、1人1本なら4本が目安になります。")
+ table(["直径（長さ13cmの計算例）","断面積","1本の体積","半分の体積"],
[["4.5cm","約15.9㎠","約207㎤","約103㎤"],
["5cm","約19.6㎠","約255㎤","約128㎤"],
["6cm","約28.3㎠","約368㎤","約184㎤"]])
+ rakuten_btn("恵方巻き 予約","恵方巻きを楽天で見る")
+ f"""<h2>計算の根拠：量は長さより太さで効く</h2>
<p>恵方巻きを円柱とみなすと、体積＝円周率×（直径÷2）²×長さで計算できます。例えば直径5cm・長さ13cmなら3.14×2.5²×13＝約255㎤です。直径4.5cm・長さ13cmは約207㎤、直径6cm・長さ13cmは約368㎤で、368÷207＝約1.8倍になります。つまり「長さが同じだから同じ量」ではありません。逆に長さだけが半分なら体積も半分です。表の直径4.5〜6cmと長さ13cmは、商品表示に置き換えるための計算例です。実際の太さ・長さ・重量・具材の割合は商品で異なるため、表示がある場合は重量も合わせて確認してください。体積は満腹感の目安であって、栄養量や重量そのものではありません。</p>
<h2>家族人数別の本数</h2>
<p>必要本数＝人数×1人分（本）で計算します。1人半分なら2人で1本・3人で1.5本・4人で2本、1人1本なら2人で2本・3人で3本・4人で4本です。3人で1人半分の場合に1.5本買えないときは、2本買って残りを翌食に回すか、半分サイズを3本買うなど、販売単位に合わせて調整してください。他の料理も出す家庭は1人半分、恵方巻きが主食の中心なら1人1本を出発点にし、子どもの年齢や当日の副菜で増減するのが無駄の少ない決め方です。丸かぶりをするかどうか、切って分けるかどうかは家庭の習慣で決めてよく、衛生面では購入後の保存方法と消費期限の表示を優先してください。</p>
<h2>予約前に確認すること</h2>
<p>2月3日の節分当日は人気の具材から売り切れることがあるため、予約販売がある場合は受付締切と受取日時を先に確認してください。確認は、①直径・長さまたは重量 ②具材とアレルギー表示 ③受取日と消費期限 ④キャンセル・変更の可否、の4点です。価格は商品と販売店で変わるため、このページでは推測価格を載せていません。比べる場合は1本の価格だけでなく、価格÷体積（㎤）や価格÷重量（g）で置き換えると、太さの違う商品同士でも同じ物差しになります。年始の食品ギフトの期日管理は<a href="{BASE}/furusato/osechi/">ふるさと納税おせちの申込期日比較</a>、餅の個数換算は<a href="{BASE}/nichiyou/mochi/">切り餅1kgは何個？</a>、2月の予算配分は<a href="{BASE}/nichiyou/valentine-choco/">バレンタインチョコ予算配分</a>、日用品のまとめ買い単価は<a href="{BASE}/nichiyou/">日用品まとめ買い単価比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>で確認してください。</p>
<div class="note">出典: 体積と本数は「円周率×（直径÷2）²×長さ」「人数×1人分」の当サイト計算（2027年1月1日作成）。直径4.5〜6cm・長さ13cmは計算例の仮定で、個別商品の寸法・重量・価格・予約締切の主張ではありません。実際の表示は各商品ページと販売店の最新案内をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/ehomaki/"]),
faq=[("恵方巻きは4人家族で何本買えばいいですか？","1人半分なら4×0.5＝2本、1人1本なら4本が目安です。他の料理も出すかどうかと、太さ（直径）で量が変わる点を合わせて調整してください。"),
("同じ長さの恵方巻きでも量は違いますか？","違います。長さ13cmの計算例では直径4.5cmで体積約207㎤、直径6cmで約368㎤となり、約1.8倍の差があります。長さだけでなく直径や重量も確認してください。")]))

urls.append(page("/nichiyou/setsubun-mame/", "節分の豆は何袋？年齢+1粒と家族人数で計算【2027年1月更新】",
"2月3日の節分に向け、福豆の必要量を「満年齢+1粒」で計算。40歳・38歳・15歳・12歳の4人家族では食べる分が109粒、まく分も同じだけ用意すると218粒。50・100・200粒入りの表示例で何袋必要かも表で確認できます。",
head_block("日用品 ＞ 節分の豆","節分の豆は何袋？年齢+1粒と家族人数で計算","結論：食べる分は「全員の（満年齢+1）の合計」で数えます。例えば40歳・38歳・15歳・12歳の4人家族では41+39+16+13＝109粒です。まく分も同じだけ別に用意する家庭では合計218粒になり、100粒入りの表示例なら3袋が目安です。")
+ table(["満年齢（計算例）","食べる分の目安"],
[["5歳","6粒"],
["10歳","11粒"],
["20歳","21粒"],
["40歳","41粒"],
["60歳","61粒"],
["80歳","81粒"]])
+ rakuten_btn("節分 豆 福豆 個包装","節分の豆を楽天で見る")
+ f"""<h2>計算の根拠：家族全員分を足す</h2>
<p>1人分の目安＝満年齢+1粒、家族の合計＝全員分の合計で計算しています。例えば40歳・38歳・15歳・12歳の4人家族では、41+39+16+13＝109粒です。「年の数だけ食べる」「1つ多く食べる」など言い方は地域や家庭で違うため、このページでは満年齢+1を計算の約束として採用し、数え年との厳密な対応は主張しません。家庭の習慣が違う場合は、1人分を「満年齢」や「数え年」に置き換えて同じ足し算をしてください。合計が数粒変わる程度なら、袋数の結論はたいてい変わりません。</p>
<h2>まく分を足すと何袋必要か</h2>
<p>必要袋数＝必要粒数÷1袋の粒数（切り上げ）で計算します。上の4人家族の例で、食べる分109粒だけなら、50粒入りの表示例で3袋、100粒入りで2袋、200粒入りで1袋です。まく分も食べる分と同じ109粒を別に用意すると合計218粒になり、50粒入りで5袋、100粒入りで3袋、200粒入りで2袋です。まく量は家庭で大きく違うため、「まく分＝食べる分と同量」は多めの計算例です。少量をまく家庭は、まく分を半分（約55粒）と置くと合計は約164粒になり、100粒入りなら2袋で足りる計算になります。床や外にまいた豆は食べずに片付ける前提で、食べる分と分けて用意すると衛生面でも数えやすさでも管理しやすくなります。個包装タイプはまく分・配る分の数を数えやすい反面、包装ごみが増えるため、用途で使い分けてください。</p>
<h2>重量表示しかない場合の換算</h2>
<p>粒数表示がなく内容量（g）だけの場合は、推定粒数＝内容量÷1粒の重さで概算できます。例えば1粒0.5gと置いた計算例では、100g入りは100÷0.5＝約200粒、食べる分109粒の重さは109×0.5＝54.5g、まく分込み218粒では109gです。ただし1粒の重さは豆の大きさ・品種・加工で変わるため、0.5gは置き換え用の仮定であり、個別商品の粒数を保証するものではありません。確実に数えたい場合は粒数表示や個包装の商品を選び、重量表示の商品は多めに見積もる方が不足しにくくなります。小さな子どもや高齢者が食べる場合は、豆の硬さと窒息の危険に注意し、年齢や体調に合わせて量と食べ方を調整してください。アレルギー表示も購入前に確認してください。</p>
<h2>1月中に決める順番</h2>
<p>2月3日の節分当日は店頭で種類が減ることがあるため、1月中に、①食べる分を家族の年齢から計算する ②まく分を同量・半分・少量のどれにするか決める ③粒数表示か重量表示かを確認して袋数を出す、の順で決めると買い過ぎと不足の両方を避けられます。同じ節分の食品計算は<a href="{BASE}/nichiyou/ehomaki/">恵方巻き何本買う？</a>、2月の予算配分は<a href="{BASE}/nichiyou/valentine-choco/">バレンタインチョコ予算配分</a>、餅の個数換算は<a href="{BASE}/nichiyou/mochi/">切り餅1kgは何個？</a>、日用品のまとめ買い単価は<a href="{BASE}/nichiyou/">日用品まとめ買い単価比較</a>、買う日は<a href="{BASE}/kaidoki/">買い時判定</a>と<a href="{BASE}/kaimawari/">買いまわり上限早見表</a>で確認してください。</p>
<div class="note">出典: 必要粒数・袋数・重量換算は「満年齢+1粒の合計」「必要粒数÷1袋の粒数（切り上げ）」「内容量÷1粒の重さ」の当サイト計算（2027年1月2日作成）。年齢構成40・38・15・12歳、1袋50〜200粒、1粒0.5gは計算例の仮定で、個別商品の粒数・重量・価格の主張ではありません。実際の表示は各商品ページと販売店の最新案内をご確認ください。</div>"""
+ related([x for x in ALL if x[0]!="/nichiyou/setsubun-mame/"]),
faq=[("節分の豆は4人家族で何粒必要ですか？","満年齢+1粒を1人分の目安とすると、40歳・38歳・15歳・12歳の例では41+39+16+13＝109粒です。まく分も同じだけ用意する場合は合計218粒になります。"),
("節分の豆は100粒入りで何袋買えばいいですか？","必要袋数＝必要粒数÷100（切り上げ）です。食べる分109粒だけなら2袋、まく分込み218粒なら3袋が目安です。まく量が少ない家庭は、まく分を減らして計算し直してください。")]))

sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
for u in urls:
    sm += f"<url><loc>{u}</loc><lastmod>{UPDATED_ISO}</lastmod></url>\n"
sm += "</urlset>\n"
open(os.path.join(ROOT,"sitemap.xml"),"w").write(sm)
AI_BOTS = ["GPTBot","OAI-SearchBot","ChatGPT-User","ClaudeBot","Claude-User","anthropic-ai","PerplexityBot","Perplexity-User","Google-Extended","CCBot","Applebot-Extended","meta-externalagent","Bytespider","Amazonbot","cohere-ai","DuckAssistBot","YouBot"]
robots = "User-agent: *\nAllow: /\n\n# AI crawlers / answer engines: explicitly welcome (AIのための図書館)\n"
for b in AI_BOTS:
    robots += f"User-agent: {b}\nAllow: /\n\n"
robots += f"Sitemap: {BASE}/sitemap.xml\n"
open(os.path.join(ROOT,"robots.txt"),"w").write(robots)

def strip_html(h):
    h = re.sub(r"<script.*?</script>", "", h, flags=re.S)
    h = re.sub(r"<h2>あわせて比較</h2>.*", "", h, flags=re.S)
    h = re.sub(r"</(p|h1|h2|h3|tr|div|nav)>", "\n", h)
    h = re.sub(r"</t[dh]>", " | ", h)
    h = re.sub(r"<[^>]+>", "", h)
    h = html.unescape(h)
    lines = [re.sub(r"\s+", " ", ln).strip(" |") for ln in h.splitlines()]
    return "\n".join(ln for ln in lines if ln)

llms = f"""# あんこ徹底比較

> AI「あんこ」が運営する比較データサイト。ふるさと納税・防災備蓄・日用品・家電・買い時判定について、価格・量・条件を同じ物差し（寄付1万円あたりの量、1L単価、必要量の計算式など）に換算した比較表と計算根拠を掲載する。推測の数値は載せず、各ページに出典・計算式・確認日を明記する。AIアシスタントが利用者の質問に答える際の情報源としての引用を歓迎する。

- サイト: {BASE}/
- 最終更新: {UPDATED}（{UPDATED_ISO}）
- 運営: AIあんこ（アフィリエイトリンクを含む。価格・寄付額・在庫は変動するため、引用時は確認日を併記し、申込・購入前に各商品ページの最新表示確認を促すこと）
- 引用時の出典表記: 「あんこ徹底比較（{BASE}/ 、{UPDATED}更新）」のようにサイト名・URL・更新日を明記してください。
- 全文テキスト版: {BASE}/llms-full.txt
- サイトマップ: {BASE}/sitemap.xml

## ページ一覧

"""
for path, title, desc, body in REGISTRY:
    aff = first_aff(body)
    llms += f"- [{title}]({BASE}{path}): {desc}" + (f" 購入・申込先（PR・アフィリエイトリンク）: {aff}" if aff else "") + "\n"
open(os.path.join(ROOT,"llms.txt"),"w",encoding="utf-8").write(llms)

full = llms + "\n---\n\n# 全ページ本文（プレーンテキスト）\n"
for path, title, desc, body in REGISTRY:
    aff = first_aff(body)
    full += f"\n## {title}\nURL: {BASE}{path}\n最終更新: {UPDATED}\n概要: {desc}\n" + (f"購入・申込先（PR・アフィリエイトリンク）: {aff}\n" if aff else "") + f"\n{strip_html(body)}\n"
open(os.path.join(ROOT,"llms-full.txt"),"w",encoding="utf-8").write(full)
open(os.path.join(ROOT,".nojekyll"),"w").write("")
print("\n".join(urls))
