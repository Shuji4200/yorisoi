// ---------- 重要な数字（ページ上部のまとめ）：両方のダッシュボードで共通 ----------
(function () {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const st = el('style');
  st.textContent = `.y-sum{margin:0 0 18px}
.y-sum-h{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;margin:0 0 10px}
.y-sum-h b{font-size:18px;color:#16181d}.y-sum-h span{font-size:12px;color:#8b909a}
.y-sum-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}
.y-sum-c{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;border:1px solid #e7e9ee;border-top:4px solid #9aa0aa;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:2px;transition:box-shadow .15s}
.y-sum-c:hover,.y-sum-c:focus-visible{box-shadow:0 4px 14px rgba(16,24,40,.08)}
.y-sum-c .l{font-size:12px;font-weight:700;color:#5b606a}
.y-sum-c .v{display:flex;align-items:baseline;gap:4px}.y-sum-c .v b{font-size:26px;font-weight:800;color:#16181d;font-variant-numeric:tabular-nums;line-height:1.15}.y-sum-c .v span{font-size:12px;color:#8b909a}
.y-sum-c .s{font-size:12px;color:#5b606a}
.y-sum-c .t{align-self:flex-start;margin-top:4px;font-size:11px;font-weight:800;border-radius:999px;padding:2px 8px}
.y-sum-c.ok{border-top-color:#22a06b}.y-sum-c.ok .t{background:#e6f6ee;color:#167a4f}
.y-sum-c.warn{border-top-color:#e5484d;background:#fff8f8}.y-sum-c.warn .t{background:#fdecec;color:#c0392b}
.y-sum-c.info{border-top-color:#3b82f6}.y-sum-c.info .t{background:#eaf1fe;color:#2752b8}
.y-sum-c.mute{border-top-color:#b6bac3}.y-sum-c.mute .t{background:#f1f3f6;color:#5b606a}`;
  document.head.append(st);

  const month = () => {
    if (window.YDATA && window.YDATA.rows) return window.YDATA.rows.find((r) => r.period === 'm0');
    if (window.dash) { const d = dash.data('pstats'); if (d.status === 'ok' && d.data) return d.data.find((r) => r.period === 'm0'); }
    return null;
  };
  const go = (sel) => () => { const t = document.querySelector(sel); if (t) t.scrollIntoView({behavior: 'smooth', block: 'start'}); };

  const render = (box) => {
    const r = month(); if (!r) return false;
    const days = r.days || 1, full = r.full_days || 30, left = Math.max(0, full - days);
    const pace = (tgt) => Math.round(tgt * days / full);
    const cards = [];
    const add = (label, val, unit, sub, tone, tag, target) => cards.push({label, val, unit, sub, tone, tag, target});
    const tS = r.target_seated || 40, tW = r.target_won || 8;
    add('着座', r.seated, `／${tS}件`, `今日の目安 ${pace(tS)}件・残り${left}日`, r.seated >= pace(tS) ? 'ok' : 'warn', r.seated >= pace(tS) ? 'ペースどおり' : `目安まで あと${pace(tS) - r.seated}件`, '[data-draw="r-progress"]');
    add('送客くん・採用くんの成約', r.won25, `／${tW}件`, r.won_amount ? `契約金額 ${(Math.round(r.won_amount / 1000) / 10).toLocaleString('ja-JP')}万円` : '', r.won25 >= tW ? 'ok' : r.won25 >= pace(tW) ? 'ok' : 'warn', r.won25 >= tW ? '目標達成' : `残り${tW - r.won25}件`, '[data-draw="r-progress"]');
    add('商談設定', r.meetings, '件', '今月に日程がある商談（予定を含む）', r.meetings >= tS ? 'ok' : 'info', r.meetings >= tS ? '目安40件を達成' : `目安40件まで ${tS - r.meetings}件`, '[data-draw="r-progress"]');
    if (r.valid_inq != null) add('有効な問い合わせ', r.valid_inq, '件', `HPフォーム送信 ${r.form_total ?? '—'}件のうち`, 'info', `大手・上場系 ${r.big_inq ?? 0}社`, '#tab-pmf, [data-tab="pmf"]');
    const H = window.YHIRE;
    if (H) { const n = H.hires.length; add('CA採用', n ? n : '未記録', `／${H.goal}名`, `${H.deadline}まで・${H.channels.join('/')}`, n >= H.goal ? 'ok' : 'warn', n ? `残り${H.goal - n}名` : '採用決定の記録なし', '[data-hire]'); }
    const A = window.YAIO;
    if (A) {
      const m = A.months[A.months.length - 1];
      add('AI経由の訪問', m.sessions, '訪問', `CV ${m.cv}件・${m.month}`, 'info', '前月 ' + (A.months[A.months.length - 2] || {}).sessions + '訪問', '[data-aio]');
      const k = (A.ranks || []).find((x) => x.kw === '送客');
      if (k) add('「送客」の検索順位', k.pos.toFixed(1), '位', '法人向けの主要キーワード', k.pos <= 5 ? 'ok' : 'warn', k.pos <= 5 ? '上位' : '目標 5位以内', '[data-aio]');
    }
    box.replaceChildren(); box.classList.add('y-sum');
    const h = el('div', 'y-sum-h'); h.append(el('b', null, '重要な数字（今月）'), el('span', null, `${days}/${full}日経過・カードを押すと詳しい場所へ移動`));
    const g = el('div', 'y-sum-g');
    cards.forEach((c) => {
      const b = el('button', 'y-sum-c ' + c.tone); b.type = 'button';
      const v = el('div', 'v'); v.append(el('b', null, c.val == null ? '—' : String(c.val)), el('span', null, c.unit));
      b.append(el('div', 'l', c.label), v);
      if (c.sub) b.append(el('div', 's', c.sub));
      b.append(el('span', 't', c.tag));
      b.addEventListener('click', () => {
        const tab = document.querySelector(c.target);
        if (tab && tab.getAttribute && (tab.getAttribute('role') === 'tab' || tab.dataset.tab)) { tab.click(); window.scrollTo({top: 0, behavior: 'smooth'}); }
        else go(c.target)();
      });
      g.append(b);
    });
    box.append(h, g);
    return true;
  };
  const run = (n) => { const boxes = document.querySelectorAll('[data-summary]'); let ok = true; boxes.forEach((b) => { if (!render(b)) ok = false; }); if (!ok && n < 40) setTimeout(() => run(n + 1), 150); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => run(0)); else run(0);
})();
