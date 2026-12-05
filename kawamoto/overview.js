/* 全体総括：これまでの商談設定・着座・成約・金額をまとめて表示（window.YOVER を [data-overview] に描画） */
(function () {
  const css = `
.y-ov{--ov-navy:#2f3a5f;--ov-green:#22a06b;--ov-gray:#c9ced8}
.y-ov-hero{border-radius:22px;padding:22px 26px;background:linear-gradient(135deg,#1f2a44,#2f3a5f);color:#fff;margin-bottom:16px}
.y-ov-hero small{display:block;font-size:12px;letter-spacing:.08em;opacity:.75;font-weight:700}
.y-ov-hero h2{margin:6px 0 6px;font-size:26px;font-weight:800}
.y-ov-hero p{margin:0;font-size:14px;opacity:.9;line-height:1.7}
.y-ov-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:18px}
.y-ov-c{background:#fff;border:1px solid #e7e9ee;border-top:4px solid var(--ov-navy);border-radius:16px;padding:14px 16px;min-width:0}
.y-ov-c.g{border-top-color:var(--ov-green)}.y-ov-c.a{border-top-color:#f59e0b}
.y-ov-c .l{font-size:12px;font-weight:700;color:#6b7280}
.y-ov-c .v{margin:4px 0 2px;color:#16181d}.y-ov-c .v b{font-size:28px;font-weight:800}.y-ov-c .v span{font-size:13px;color:#8b909a;margin-left:3px}
.y-ov-c .s{font-size:12px;color:#6b7280;line-height:1.5}
.y-ov-box{background:#fff;border:1px solid #e7e9ee;border-radius:18px;padding:16px 18px;margin-bottom:16px}
.y-ov-box h3{margin:0 0 4px;font-size:16px;font-weight:800;color:#16181d}
.y-ov-box h3 small{font-size:12px;color:#8b909a;font-weight:600;margin-left:8px}
.y-ov-leg{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:#4b5563;margin:6px 0 4px}
.y-ov-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.y-ov-chart{width:100%;height:auto;display:block}
.y-ov-tw{overflow-x:auto}
.y-ov-t{width:100%;border-collapse:collapse;font-size:13px;white-space:nowrap}
.y-ov-t th{font-size:12px;color:#6b7280;font-weight:700;text-align:right;padding:8px 10px;border-bottom:1px solid #e7e9ee}
.y-ov-t th:first-child,.y-ov-t td:first-child{text-align:left}
.y-ov-t td{text-align:right;padding:8px 10px;border-bottom:1px solid #f0f1f4;color:#16181d}
.y-ov-t tr.tot td{font-weight:800;background:#f6f7f9;border-top:2px solid #e7e9ee}
.y-ov-t tr.cur td{background:#fff8f8}
.y-ov-t td.m{color:#8b909a;font-size:12px}
.y-ov-t .best{color:var(--ov-green);font-weight:800}
.y-ov-ph{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:8px}
.y-ov-p{border:1px solid #e7e9ee;border-radius:14px;padding:12px 14px;position:relative}
.y-ov-p small{font-size:11px;color:#8b909a;font-weight:700}.y-ov-p b{display:block;font-size:15px;margin:2px 0 4px;color:#16181d}
.y-ov-p p{margin:0;font-size:13px;line-height:1.6;color:#3a3f48}
.y-ov-p:last-child{background:#eef3ff;border-color:#c9d6f5}
.y-ov-note{font-size:12px;color:#8b909a;line-height:1.7;margin-top:6px}
@media (max-width:760px){.y-ov-ph{grid-template-columns:1fr 1fr}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const n = (v) => (v == null ? '—' : Number(v).toLocaleString('ja-JP'));
  const man = (yen) => (yen ? (Math.round(yen / 1000) / 10).toLocaleString('ja-JP') + '万円' : '—');
  const val = (cnt, V) => cnt ? `${(Math.round(cnt * V[0] * 10) / 10).toLocaleString('ja-JP')}〜${(cnt * V[1]).toLocaleString('ja-JP')}万円` : '—';
  const pct = (a, b) => (b ? Math.round((1000 * a) / b) / 10 + '%' : '—');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function chart(M) {
    const W = 900, H = 260, L = 34, R = 10, T = 14, B = 34;
    const max = Math.max(40, ...M.map((m) => m.meetings)) * 1.1;
    const gw = (W - L - R) / M.length, bw = Math.min(16, gw / 4.2);
    const y = (v) => T + (H - T - B) * (1 - v / max);
    let g = '';
    for (let t = 0; t <= max; t += 10) g += `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" stroke="#eef0f3"/><text x="${L - 6}" y="${y(t) + 4}" font-size="11" fill="#9aa0aa" text-anchor="end">${t}</text>`;
    g += `<line x1="${L}" x2="${W - R}" y1="${y(40)}" y2="${y(40)}" stroke="#e5484d" stroke-dasharray="5 4"/><text x="${W - R}" y="${y(40) - 5}" font-size="11" fill="#e5484d" text-anchor="end">着座の目標 40件</text>`;
    M.forEach((m, i) => {
      const cx = L + gw * i + gw / 2;
      [['meetings', '#c9ced8', -1], ['seated', '#2f3a5f', 0], ['won', '#22a06b', 1]].forEach(([f, c, o]) => {
        const v = m[f], x = cx + o * (bw + 3) - bw / 2;
        g += `<rect x="${x}" y="${y(v)}" width="${bw}" height="${y(0) - y(v)}" rx="3" fill="${c}"><title>${m.label} ${({ meetings: '商談設定', seated: '着座', won: '成約' })[f]} ${v}件</title></rect>`;
        if (v) g += `<text x="${x + bw / 2}" y="${y(v) - 4}" font-size="10" fill="#4b5563" text-anchor="middle">${v}</text>`;
      });
      g += `<text x="${cx}" y="${H - 12}" font-size="12" fill="${m.current ? '#e5484d' : '#4b5563'}" text-anchor="middle" font-weight="${m.current ? 700 : 400}">${esc(m.label.replace(/（.*/, m.current ? '（途中）' : ''))}</text>`;
    });
    return `<svg class="y-ov-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="月別の商談設定・着座・成約">${g}</svg>`;
  }

  function render(el) {
    const D = window.YOVER; if (!D) return;
    const M = D.months, Tt = D.total, V = D.seat_value;
    const months = M.length, ym = (s) => `${s.slice(0, 4)}年${+s.slice(5, 7)}月`;
    const bestW = Math.max(...M.map((m) => m.won)), bestMt = Math.max(...M.map((m) => m.meetings)), bestA = Math.max(...M.map((m) => m.amount));
    const cards = [
      ['商談設定（累計）', Tt.meetings, '件', `月平均 ${Math.round(Tt.meetings / months * 10) / 10}件・最多 ${bestMt}件`, ''],
      ['商談設定の価値', null, '', `商談設定${n(Tt.meetings)}件 × 1件${V[0]}〜${V[1]}万円`, 'a', val(Tt.meetings, V)],
      ['着座（累計）', Tt.seated, '件', `着座の価値 ${val(Tt.seated, V)}・着座率 ${pct(Tt.seated, Tt.meetings)}`, ''],
      ['成約（累計）', Tt.won, '件', `うち送客くん・採用くん ${Tt.won25}件・着座→成約 ${pct(Tt.won, Tt.seated)}`, 'g'],
      ['契約金額（記録がある分）', null, '', `成約${Tt.won}件のうち金額の記録がある${Tt.amount_n}件の合計`, 'g', man(Tt.amount)],
    ];
    let h = `<div class="y-ov">
<div class="y-ov-hero"><small>YORISOI 広報・マーケ｜全体総括</small><h2>${ym(Tt.from)}〜${ym(Tt.to)}のまとめ</h2>
<p>広報マーケ経由の商談設定・着座・成約と、その金額をこれまでの全期間で集計しています（${D.data_until.slice(5).replace('-', '/')}時点）。</p></div>
<div class="y-ov-k">${cards.map(([l, v, u, s, t, txt]) => `<div class="y-ov-c ${t}"><div class="l">${l}</div><div class="v">${txt ? `<b style="font-size:22px">${txt}</b>` : `<b>${n(v)}</b><span>${u}</span>`}</div><div class="s">${s}</div></div>`).join('')}</div>
<div class="y-ov-box"><h3>月別の商談設定・着座・成約<small>赤い点線は着座の目標（40件）</small></h3>
<div class="y-ov-leg"><span><i style="background:#c9ced8"></i>商談設定</span><span><i style="background:#2f3a5f"></i>着座</span><span><i style="background:#22a06b"></i>成約</span></div><div class="y-ov-tw">${chart(M)}</div></div>
<div class="y-ov-box"><h3>月別の数字と金額<small>緑は全期間で最も多い月</small></h3><div class="y-ov-tw"><table class="y-ov-t"><thead><tr>
<th>月</th><th>商談設定</th><th>商談設定の価値</th><th>着座</th><th>着座の価値</th><th>成約</th><th>うち送客くん・採用くん</th><th>着座→成約</th><th>契約金額（記録分）</th></tr></thead><tbody>`;
    M.forEach((m) => {
      h += `<tr class="${m.current ? 'cur' : ''}"><td>${esc(m.label)}</td><td class="${m.meetings === bestMt ? 'best' : ''}">${n(m.meetings)}</td><td class="m">${val(m.meetings, V)}</td><td>${n(m.seated)}</td><td class="m">${val(m.seated, V)}</td>
<td class="${m.won === bestW && m.won ? 'best' : ''}">${n(m.won)}</td><td>${n(m.won25)}</td><td>${pct(m.won, m.seated)}</td><td class="${m.amount === bestA && m.amount ? 'best' : ''}">${man(m.amount)}${m.won && m.amount_n < m.won ? `<span class="m" style="margin-left:4px">（${m.amount_n}/${m.won}件）</span>` : ''}</td></tr>`;
    });
    h += `<tr class="tot"><td>合計</td><td>${n(Tt.meetings)}</td><td>${val(Tt.meetings, V)}</td><td>${n(Tt.seated)}</td><td>${val(Tt.seated, V)}</td><td>${n(Tt.won)}</td><td>${n(Tt.won25)}</td><td>${pct(Tt.won, Tt.seated)}</td><td>${man(Tt.amount)}</td></tr></tbody></table></div>
<div class="y-ov-note">商談設定の価値・着座の価値＝件数 × 1件${V[0]}〜${V[1]}万円（月次レポートの「着座の価値」と同じ単価）。契約金額は商談DB（データシート）（11月はKPIシートの契約法人一覧）で金額が記録されている成約のみの合計で、送客くんの多くは未記録のため実際より少なく出ています。（ ）内は「金額の記録がある件数／成約件数」。</div></div>
<div class="y-ov-box"><h3>これまでの流れ</h3><div class="y-ov-ph">${D.phases.map((p) => `<div class="y-ov-p"><small>${esc(p.when)}</small><b>${esc(p.title)}</b><p>${esc(p.text)}</p></div>`).join('')}</div></div>
<div class="y-ov-box"><h3>経路別の成績<small>商談DB（データシート）（法人）・3月〜</small></h3><div class="y-ov-tw"><table class="y-ov-t"><thead><tr><th>経路</th><th>商談</th><th>着座</th><th>成約</th><th>着座→成約</th></tr></thead><tbody>
${D.channels.slice().sort((a, b) => b.won - a.won).map((c) => `<tr><td>${esc(c.name)}</td><td>${n(c.meetings)}</td><td>${n(c.seated)}</td><td>${n(c.won)}</td><td class="${c.seated && c.won / c.seated >= 0.3 ? 'best' : ''}">${pct(c.won, c.seated)}</td></tr>`).join('')}
</tbody></table></div>
<h3 style="margin-top:16px">月別の商談の経路<small>商談日の月で集計（11月はKPIシート）</small></h3><div class="y-ov-tw"><table class="y-ov-t"><thead><tr><th>月</th>${D.channels.map((c) => `<th>${esc(c.name)}</th>`).join('')}</tr></thead><tbody>
${D.channel_months.map((r) => `<tr><td>${+r.month.slice(5)}月</td>${D.channels.map((c) => `<td>${r[c.name] ? n(r[c.name]) : '<span class="m">—</span>'}</td>`).join('')}</tr>`).join('')}
</tbody></table></div>
<div class="y-ov-note">HPの着座→成約が低めなのは、9〜10月の商談がまだ提案中のまま残っているためです。経路が未入力の商談は含めていません。</div></div>
</div>`;
    el.innerHTML = h;
  }
  const run = () => document.querySelectorAll('[data-overview]').forEach(render);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
