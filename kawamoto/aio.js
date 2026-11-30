// ---------- AIO（AI検索・AIアシスタント経由）の数字：両方のダッシュボードで共通 ----------
window.YAIO = {
  asof: '2026/11/30',
  // GA4（参照元がchatgpt.com・gemini等、またはメディアがai-assistant）
  months: [
    {month: '9月（15日〜）', sessions: 14, cv: 2, detail: 'ChatGPT 12・Gemini 2'},
    {month: '10月', sessions: 18, cv: 2, detail: 'ChatGPT 18'},
    {month: '11月（1〜29日）', sessions: 29, cv: 7, detail: 'ChatGPT 29'}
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
    {name: '検索クリック／表示', value: '360回／3,441回', note: 'サーチコンソール・11/1〜27'},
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
    {kw: '株式会社yorisoi', type: '社名', pos: 2.8, clicks: 104, imp: 221},
    {kw: 'yorisoi', type: '社名', pos: 1.6, clicks: 54, imp: 311},
    {kw: '送客くん', type: '法人', pos: 1.0, clicks: 25, imp: 40},
    {kw: '採用くん', type: '法人', pos: 2.7, clicks: 6, imp: 13},
    {kw: '送客', type: '法人', pos: 11.0, clicks: 0, imp: 18},
    {kw: '送客サービス', type: '法人', pos: 10.4, clicks: 1, imp: 5},
    {kw: '採用代行', type: '法人', pos: 30.2, clicks: 0, imp: 20},
    {kw: 'ホワイト企業 残業時間', type: '求職者', pos: 9.3, clicks: 0, imp: 75},
    {kw: '離職率 ホワイト企業', type: '求職者', pos: 6.7, clicks: 2, imp: 66},
    {kw: '転職面接 聞かれること 20代', type: '求職者', pos: 6.7, clicks: 1, imp: 47},
    {kw: '転職したいけど怖い', type: '求職者', pos: 11.6, clicks: 0, imp: 45},
    {kw: '20代 転職 面接', type: '求職者', pos: 12.8, clicks: 1, imp: 12}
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
    {pri: '高', what: '「送客」（11.0位）「送客サービス」（10.4位）を5位以内へ：送客くんのページに「求職者送客サービス」の見出し・FAQ・料金の考え方・事例を追加', why: '法人の問い合わせに直結する語で、あと一歩の位置'},
    {pri: '高', what: '比較記事「求職者送客サービスの選び方（送客課金・着座課金・定額制）」を作る', why: '競合と比べて探す人が多く、AIの回答にも引用されやすい形'},
    {pri: '中', what: '「採用代行 人材紹介」向けの記事を作り、採用くんのページへつなぐ', why: '「採用代行」は30.2位で、法人向けの記事が0本'},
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
.y-aio-kpis{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-bottom:12px}
.y-aio-k{border:1px solid #e3ddfd;border-top:4px solid #8b5cf6;border-radius:12px;padding:10px 12px;background:#fff}
.y-aio-k.ok{border-top-color:#22a06b}.y-aio-k.warn{border-top-color:#e5484d;background:#fff8f8}
.y-aio-k .l{font-size:12px;font-weight:700;color:#5b606a}.y-aio-k .v b{font-size:26px;font-weight:800;color:#16181d}.y-aio-k .v span{font-size:12px;color:#8b909a;margin-left:3px}.y-aio-k .s{font-size:12px;color:#5b606a}
.y-aio-sec{border-top:1px solid #eef0f3;padding:8px 0}.y-aio-sec>summary{cursor:pointer;font-size:14px;font-weight:800;color:#16181d;padding:4px 0}.y-aio-sec>summary:hover{color:#5b3fd1}
.y-aio-sec table{margin-top:6px}
.y-aio .note{font-size:12px;color:#8b909a;margin-top:8px;line-height:1.6}
@media (max-width:800px){.y-aio-grid{grid-template-columns:1fr}}`;
  document.head.append(st);

  const render = (box) => {
    box.replaceChildren(); box.classList.add('y-aio');
    const cur = A.months[A.months.length - 1], prev = A.months[A.months.length - 2];
    const head = el('div', 'y-aio-head'); head.append(el('b', null, 'SEO・AIO：検索とAI経由の数字'), el('span', null, `${A.asof}時点・詳細は下の項目を開いて確認`));
    // 重要な数字（カード）
    const kw = (A.ranks || []).find((x) => x.kw === '送客');
    const seo = (n) => (A.seo || []).find((x) => x.name.startsWith(n)) || {};
    const kpis = [
      ['AI経由の訪問', String(cur.sessions), '訪問', `CV ${cur.cv}件・前月 ${prev ? prev.sessions : '—'}訪問`, 'info'],
      ['AIの回答に出た質問', '4', '件', 'Ahrefs・AIによる概要 3件', 'info'],
      ['「送客」の検索順位', kw ? kw.pos.toFixed(1) : '—', '位', '目標：5位以内', kw && kw.pos <= 5 ? 'ok' : 'warn'],
      ['検索クリック', '360', '回', '11/1〜27・表示 3,441回', 'info'],
      ['404（ページなし）', '162', '件', '巡回252件のうち・要修正', 'warn'],
      ['サイトの健康スコア', '84', '／100', 'AIに見つけてもらいやすさ 93／100', 'ok']
    ];
    const kg = el('div', 'y-aio-kpis');
    kpis.forEach(([l, v, u, s2, tone]) => { const c = el('div', 'y-aio-k ' + tone); const vv = el('div', 'v'); vv.append(el('b', null, v), el('span', null, u)); c.append(el('div', 'l', l), vv, el('div', 's', s2)); kg.append(c); });
    // 表を作る小さな関数
    const table = (heads, rows) => { const t = el('table'); const h = el('tr'); heads.forEach((x) => h.append(el('th', null, x))); t.append(h); let long = false; rows.forEach((cells) => { const tr = el('tr'); cells.forEach((c, i) => { const td = c instanceof Node ? c : el('td', null, c); td.setAttribute('data-label', heads[i] || ''); if ((td.textContent || '').length > 28) long = true; tr.append(td); }); t.append(tr); }); if (long) t.classList.add('y-stack'); return t; };
    const num = (v) => el('td', 'n', v);
    const sec = (title, open, ...kids) => { const d = el('details', 'y-aio-sec'); if (open) d.open = true; d.append(el('summary', null, title), ...kids); return d; };
    const pc = {高: '#b42318', 中: '#a15c07', 低: '#4a5578'};
    const nextRows = (A.next || []).map((n) => { const p = el('td', null, n.pri); p.style.cssText = 'font-weight:800;white-space:nowrap;color:' + pc[n.pri]; return [p, n.what, n.why]; });
    const rankRows = (A.ranks || []).map((k) => { const p = num(k.pos.toFixed(1) + '位'); p.style.color = k.pos <= 3 ? '#167a4f' : k.pos <= 10 ? '#a15c07' : '#c0392b'; p.style.fontWeight = '700'; return [k.kw, k.type, p, num(k.clicks), num(k.imp)]; });
    const pts = el('ol'); pts.style.cssText = 'margin:8px 0 0;padding-left:1.3em;font-size:13px;line-height:1.8'; (A.points || []).forEach((p) => pts.append(el('li', null, p)));
    const metricRows = A.metrics.map((m) => { const s3 = el('td'); s3.append(el('span', m.status, m.status === 'ok' ? '計測中 ' : '準備中 '), document.createTextNode(m.value)); return [m.name, m.how, s3]; });
    const link = el('a', null, 'AIO定点観測シートを開く ↗'); link.href = A.sheet; link.target = '_blank'; link.rel = 'noopener'; link.style.cssText = 'display:inline-block;margin-top:8px;font-size:13px;font-weight:700;color:#5b3fd1';
    box.append(head, kg,
      sec('ネクストアクション（優先順）', true, table(['優先', 'やること', '理由'], nextRows)),
      sec('検索順位（サーチコンソール・直近28日）', true, table(['キーワード', '種類', '平均順位', 'クリック', '表示'], rankRows)),
      sec('競合との比較と差別化ポイント', false, table(['競合（公開情報）', '料金の形', '対象', 'YORISOIとの違い'], (A.rivals || []).map((r) => [r.name, r.model, r.target, r.diff])), el('div', 'note', 'YORISOIの差別化ポイント'), pts),
      sec('AI経由の訪問（月別）', false, table(['月', 'AI経由の訪問', 'CV', '内訳'], A.months.map((m) => [m.month, num(m.sessions), num(m.cv), m.detail]))),
      sec('SEOの数字（Ahrefs・サーチコンソール）', false, table(['項目', '値', '出典・補足'], (A.seo || []).map((m) => [m.name, num(m.value), m.note])), table(['自然検索キーワード（Ahrefs推定）', '種類', '順位', '月間検索数', '推定流入', 'ページ'], (A.keywords || []).map((k) => [k.kw, k.type, num(k.pos + '位'), num(k.vol), num(k.traffic), k.url]))),
      sec('毎月見る数字と計測の状態', false, table(['数字', '取り方', '状態'], metricRows), link),
      el('div', 'note', 'AI経由＝GA4で参照元がChatGPT・Gemini・Perplexity・Copilot・Claudeなどの訪問。CVはHPフォーム送信（営業・求職者を含む）。Ahrefsは無料プランの推定値。スコアは100点満点。'));
  };
  const go = () => document.querySelectorAll('[data-aio]').forEach(render);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
