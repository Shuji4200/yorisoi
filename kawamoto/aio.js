// ---------- AIO（AI検索・AIアシスタント経由）の数字：両方のダッシュボードで共通 ----------
window.YAIO = {
  asof: '2026/11/29',
  // GA4（参照元がchatgpt.com・gemini等、またはメディアがai-assistant）
  months: [
    {month: '9月（15日〜）', sessions: 14, cv: 2, detail: 'ChatGPT 12・Gemini 2'},
    {month: '10月', sessions: 18, cv: 2, detail: 'ChatGPT 18'},
    {month: '11月（1〜26日）', sessions: 29, cv: 7, detail: 'ChatGPT 29'}
  ],
  metrics: [
    {name: 'AI経由の訪問数・CV数', how: 'GA4（AIアシスタントの流入）', status: 'ok', value: '11月 29訪問・CV 7件'},
    {name: 'AIの回答に出た質問数（AI prompts）', how: 'Ahrefs（無料プラン）', status: 'ok', value: '4件（+1）・引用ページ5。AIによる概要 3／AIモード 0／ChatGPT 0'},
    {name: 'AIでの言及率（20問中◯問）', how: '定点観測シート（スプレッドシート「AIO定点観測」タブ）', status: 'todo', value: '作成済み。12月から月1回観測'},
    {name: 'Copilot・Bingでの引用回数', how: 'Bing Webmaster Tools（無料）', status: 'todo', value: 'サイト登録待ち（サーチコンソールから取り込みで登録）'},
    {name: '「AIで知った」問い合わせ・商談数', how: 'フォーム・商談DB', status: 'todo', value: '記録なし（認知経路に「AI」を追加して聞く）'}
  ],
  // SEO（Ahrefs無料プラン 2026/11/29・サーチコンソール）
  seo: [
    {name: '検索クリック／表示', value: '324回／3,057回', note: 'サーチコンソール・11/1〜23'},
    {name: '自然検索キーワード（推定）', value: '6語', note: 'Ahrefs・内訳は下の表'},
    {name: '推定の自然検索流入', value: '359／月', note: 'Ahrefs'},
    {name: 'ドメインの強さ（DR）', value: '7／100', note: 'Ahrefs・12/1にDRの計算方法が変わる'},
    {name: '被リンクのあるドメイン', value: '1.3K', note: 'Ahrefs・フォローは約27%'},
    {name: 'サイトの健康スコア', value: '84／100（+10）', note: 'Ahrefs Site Audit・エラーのないページの割合'},
    {name: 'AIに見つけてもらいやすさ', value: '93／100', note: 'Ahrefs AI Discoverability Score'},
    {name: '404（ページなし）のURL', value: '162件／巡回252件', note: 'Ahrefs・リンク切れの修正が必要'}
  ],
  keywords: [
    {kw: 'yorisoi', type: '社名', pos: 1, vol: 300, traffic: 352, url: '/'},
    {kw: '20代 転職 面接', type: '求職者', pos: 6, vol: 100, traffic: 6, url: '/column/mensetsuquestion'},
    {kw: '株式会社ヨリソイ', type: '社名', pos: 1, vol: 20, traffic: 2, url: '/'},
    {kw: 'ホワイト企業 離職率', type: '求職者', pos: 1, vol: 20, traffic: 1, url: '/column/whitecompany'},
    {kw: 'ヨリソイキャリア', type: '社名', pos: 5, vol: 100, traffic: 0, url: '/recruit.html'},
    {kw: '転職 失敗 怖い', type: '求職者', pos: 1, vol: 20, traffic: 0, url: '/column/tenshokukowai'}
  ],
  // 検索順位（サーチコンソール・直近28日・11/26取得）
  ranks: [
    {kw: '株式会社yorisoi', type: '社名', pos: 2.5, clicks: 126, imp: 255},
    {kw: 'yorisoi', type: '社名', pos: 1.5, clicks: 64, imp: 325},
    {kw: '送客くん', type: '法人', pos: 1.0, clicks: 22, imp: 32},
    {kw: '採用くん', type: '法人', pos: 2.6, clicks: 6, imp: 14},
    {kw: '送客', type: '法人', pos: 9.8, clicks: 0, imp: 24},
    {kw: '送客サービス', type: '法人', pos: 10.4, clicks: 1, imp: 5},
    {kw: '採用代行', type: '法人', pos: 28.8, clicks: 0, imp: 21},
    {kw: 'ホワイト企業 残業時間', type: '求職者', pos: 9.3, clicks: 0, imp: 72},
    {kw: '離職率 ホワイト企業', type: '求職者', pos: 6.8, clicks: 2, imp: 64},
    {kw: '転職面接 聞かれること 20代', type: '求職者', pos: 6.9, clicks: 2, imp: 52},
    {kw: '転職したいけど怖い', type: '求職者', pos: 11.4, clicks: 0, imp: 43},
    {kw: '20代 転職 面接', type: '求職者', pos: 13.3, clicks: 5, imp: 19}
  ],
  // 競合（公開情報・2026/11/29調べ）
  rivals: [
    {name: 'HADO「求職者送客ダイレクト」', model: '送客1件ごとの課金（1件3,000円〜・初期/月額0円）', target: '若手・未経験層', diff: '1社独占の送客は同じ。YORISOIは日程調整・リマインド・着座確認まで行い「面談に座った」状態で渡す'},
    {name: 'PISTEC「求職者送客ナビ」', model: '定額制（月額＋採用成果報酬・12ヶ月契約）', target: '20〜34歳の未経験層', diff: 'YORISOIは長期契約なし・成果報酬で始められ、Aアポ/Bアポ/Sアポで質と単価を選べる'},
    {name: 'ネオキャリア「人材会社様向け業務代行」', model: '稼働時間・業務範囲で見積もり', target: '人材紹介・派遣会社', diff: 'YORISOIは採用くん（月額で集客体制づくり）と送客くん（即効の面談）を組み合わせ、FCで立ち上げまで支援'}
  ],
  points: [
    '「送る」ではなく「着座まで」：日程調整・前日リマインド・当日の着座確認まで含む',
    '1求職者を1社限定（Sアポ）から選べる：取り合いのない面談',
    'Z世代に強い自社集客（転職.comのSNS・LINE）が求職者の供給元',
    '採用くん（中長期の集客体制）×送客くん（即効の面談）×FC（立ち上げ）を一社で',
    '「10件テスト」で小さく始められる'
  ],
  next: [
    {pri: '高', what: '404（ページなし）162件を直す：古いURLを新しいページへリダイレクトし、内部リンクを修正', why: 'SEOの評価とAIの引用の両方を下げている'},
    {pri: '高', what: '「送客」（9.8位）「送客サービス」（10.4位）を5位以内へ：送客くんのページに「求職者送客サービス」の見出し・FAQ・料金の考え方・事例を追加', why: '法人の問い合わせに直結する語で、あと一歩の位置'},
    {pri: '高', what: '比較記事「求職者送客サービスの選び方（送客課金・着座課金・定額制）」を作る', why: '競合と比べて探す人が多く、AIの回答にも引用されやすい形'},
    {pri: '中', what: '「採用代行 人材紹介」向けの記事を作り、採用くんのページへつなぐ', why: '「採用代行」は28.8位で、法人向けの記事が0本'},
    {pri: '中', what: 'FAQの構造化データを送客くん・採用くんのページに入れる', why: 'AIによる概要に拾われやすくする'},
    {pri: '低', what: '求職者向けコラムで6〜11位の語（ホワイト企業 残業時間・転職したいけど怖い など）をリライト', why: '転職.comの集客用。表示は多いがクリックが少ない'},
    {pri: '低', what: 'Bing Webmaster Toolsに登録し、12月から定点観測を開始', why: 'AIでの引用・言及を毎月追えるようにする'}
  ],
  sheet: 'https://docs.google.com/spreadsheets/d/17Johm0lRUF6HB1fSkQ-JKkElh_htwOw7saFPpTM-4J8/edit#gid=1383017640'
};

(function () {
  const A = window.YAIO;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const st = el('style');
  st.textContent = `.y-aio{border:1px solid #d9d4fb;background:#fff;border-radius:18px;padding:18px 20px}
.y-aio-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:12px}
.y-aio-head b{font-size:17px;color:#16181d}.y-aio-head span{font-size:12px;color:#8b909a}
.y-aio-grid{display:grid;grid-template-columns:minmax(220px,1fr) minmax(0,2fr);gap:14px}
.y-aio-kpi{background:#f7f5ff;border:1px solid #e3ddfd;border-radius:14px;padding:14px 16px}
.y-aio-kpi .l{font-size:12px;font-weight:700;color:#5b3fd1}
.y-aio-kpi .v b{font-size:40px;font-weight:800;color:#16181d;font-variant-numeric:tabular-nums}.y-aio-kpi .v span{font-size:13px;color:#8b909a;margin-left:6px}
.y-aio-kpi .s{font-size:13px;color:#3a3f48;margin-top:4px}
.y-aio-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.y-aio-tags span{font-size:12px;font-weight:700;border-radius:999px;padding:3px 10px;background:#fff;color:#5b3fd1;border:1px solid #e3ddfd}
.y-aio table{width:100%;border-collapse:collapse;font-size:13px}.y-aio th{text-align:left;color:#8b909a;font-weight:500;font-size:12px;padding:6px 8px;border-bottom:1px solid #eef0f3}
.y-aio td{padding:7px 8px;border-bottom:1px solid #f3f4f6;vertical-align:top}.y-aio td.n{text-align:right;font-variant-numeric:tabular-nums}
.y-aio .ok{color:#167a4f;font-weight:700}.y-aio .todo{color:#a15c07;font-weight:700}
.y-aio .note{font-size:12px;color:#8b909a;margin-top:8px;line-height:1.6}
@media (max-width:800px){.y-aio-grid{grid-template-columns:1fr}}`;
  document.head.append(st);

  const render = (box) => {
    box.replaceChildren(); box.classList.add('y-aio');
    const cur = A.months[A.months.length - 1], prev = A.months[A.months.length - 2];
    const head = el('div', 'y-aio-head'); head.append(el('b', null, 'SEO・AIO：検索とAI経由の数字'), el('span', null, `${A.asof}時点`));
    const kpi = el('div', 'y-aio-kpi');
    const v = el('div', 'v'); v.append(el('b', null, String(cur.sessions)), el('span', null, '訪問'));
    const rate = cur.sessions ? Math.round(1000 * cur.cv / cur.sessions) / 10 : 0;
    const tags = el('div', 'y-aio-tags');
    [`CV ${cur.cv}件（CV率 ${rate}%）`, prev ? `前月 ${prev.sessions}訪問・CV ${prev.cv}件` : '', cur.detail].filter(Boolean).forEach((t) => tags.append(el('span', null, t)));
    kpi.append(el('div', 'l', `AI経由の訪問（${cur.month}）`), v, tags);
    const right = el('div');
    const t1 = el('table'); const h1 = el('tr'); ['月', 'AI経由の訪問', 'CV', '内訳'].forEach((x) => h1.append(el('th', null, x))); t1.append(h1);
    A.months.forEach((m) => { const tr = el('tr'); tr.append(el('td', null, m.month), el('td', 'n', m.sessions), el('td', 'n', m.cv), el('td', null, m.detail)); t1.append(tr); });
    const t2 = el('table'); t2.style.marginTop = '10px'; const h2 = el('tr'); ['毎月見る数字', '取り方', '状態'].forEach((x) => h2.append(el('th', null, x))); t2.append(h2);
    A.metrics.forEach((m) => { const tr = el('tr'); const s = el('td'); s.append(el('span', m.status, m.status === 'ok' ? '計測中 ' : '準備中 '), document.createTextNode(m.value)); tr.append(el('td', null, m.name), el('td', null, m.how), s); t2.append(tr); });
    const t3 = el('table'); t3.style.marginTop = '10px'; const h3 = el('tr'); ['SEOの数字', '値', '出典・補足'].forEach((x) => h3.append(el('th', null, x))); t3.append(h3);
    (A.seo || []).forEach((m) => { const tr = el('tr'); tr.append(el('td', null, m.name), el('td', 'n', m.value), el('td', null, m.note)); t3.append(tr); });
    const t4 = el('table'); t4.style.marginTop = '10px'; const h4 = el('tr'); ['自然検索キーワード（Ahrefs推定）', '種類', '順位', '月間検索数', '推定流入', 'ページ'].forEach((x) => h4.append(el('th', null, x))); t4.append(h4);
    (A.keywords || []).forEach((k) => { const tr = el('tr'); tr.append(el('td', null, k.kw), el('td', null, k.type), el('td', 'n', k.pos + '位'), el('td', 'n', k.vol), el('td', 'n', k.traffic), el('td', null, k.url)); t4.append(tr); });
    const t5 = el('table'); t5.style.marginTop = '10px'; const h5 = el('tr'); ['検索順位（サーチコンソール・直近28日）', '種類', '平均順位', 'クリック', '表示'].forEach((x) => h5.append(el('th', null, x))); t5.append(h5);
    (A.ranks || []).forEach((k) => { const tr = el('tr'); const p = el('td', 'n', k.pos.toFixed(1) + '位'); if (k.pos <= 3) p.style.color = '#167a4f'; else if (k.pos <= 10) p.style.color = '#a15c07'; else p.style.color = '#c0392b'; tr.append(el('td', null, k.kw), el('td', null, k.type), p, el('td', 'n', k.clicks), el('td', 'n', k.imp)); t5.append(tr); });
    right.append(t1, t2, t3, t5, t4);
    const grid = el('div', 'y-aio-grid'); grid.append(kpi, right);
    const link = el('a', null, 'AIO定点観測シートを開く ↗'); link.href = A.sheet; link.target = '_blank'; link.rel = 'noopener'; link.style.cssText = 'font-size:13px;font-weight:700;color:#5b3fd1';
    const sec = el('div'); sec.style.marginTop = '16px';
    const t6 = el('table'); const h6 = el('tr'); ['競合（公開情報）', '料金の形', '対象', 'YORISOIとの違い'].forEach((x) => h6.append(el('th', null, x))); t6.append(h6);
    (A.rivals || []).forEach((r) => { const tr = el('tr'); tr.append(el('td', null, r.name), el('td', null, r.model), el('td', null, r.target), el('td', null, r.diff)); t6.append(tr); });
    const pts = el('ol'); pts.style.cssText = 'margin:8px 0 0;padding-left:1.3em;font-size:13px;line-height:1.8'; (A.points || []).forEach((p) => pts.append(el('li', null, p)));
    const t7 = el('table'); t7.style.marginTop = '8px'; const h7 = el('tr'); ['優先', 'ネクストアクション（SEO・AIO）', '理由'].forEach((x) => h7.append(el('th', null, x))); t7.append(h7);
    const pc = {高: '#b42318', 中: '#a15c07', 低: '#4a5578'};
    (A.next || []).forEach((n) => { const tr = el('tr'); const p = el('td', null, n.pri); p.style.cssText = 'font-weight:800;color:' + pc[n.pri]; tr.append(p, el('td', null, n.what), el('td', null, n.why)); t7.append(tr); });
    sec.append(el('div', 'note', '競合との比較'), t6, el('div', 'note', 'YORISOIの差別化ポイント'), pts, el('div', 'note', 'ネクストアクション'), t7);
    box.append(head, grid, sec, link, el('div', 'note', 'AI経由＝GA4で参照元がChatGPT・Gemini・Perplexity・Copilot・Claudeなどの訪問。CVはHPフォーム送信（営業・求職者を含む）。11月は26日までのデータです。Ahrefsは無料プランの数字で、推定値を含みます。スコアはどれも100点満点。法人向けのキーワード（送客・採用代行など）はまだ入っていません。'));
  };
  const go = () => document.querySelectorAll('[data-aio]').forEach(render);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
