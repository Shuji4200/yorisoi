// ---------- 運用ごとのまとめ（2026/12/6）：PR TIMES・note・X・Threads・HP/GA4/SC・LINE・メール面談設定 ----------
// YSNAP（data.js）の数字を運用ごとに月別でまとめ、ホームのカードと各ページの「月別のまとめ」に出す。
(function () {
  var D = (window.YSNAP && window.YSNAP.data) || {};
  var X = window.YSTREAM || {};
  var M = (s) => String(s || '').slice(0, 7);
  var esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  var fmt = (n) => (n == null ? '<span class="u-muted">—</span>' : Number(n).toLocaleString('ja-JP'));
  var MONTHS = ['2026-09', '2026-10', '2026-11', '2026-12'];
  var LABEL = {'2026-09': '9月', '2026-10': '10月', '2026-11': '11月', '2026-12': '12月'};
  var gaLast = (D.ga_daily || []).reduce((a, r) => (r.date > a ? r.date : a), '');
  var CUR = M(gaLast) || '2026-11';

  function srcSum(test, m) {
    var s = 0, c = 0, any = false;
    (D.ga_source_daily || []).forEach((r) => { if (M(r.date) === m && test(String(r.source || ''))) { s += r.sessions || 0; c += r.conversions || 0; any = true; } });
    return M(gaLast) < m ? null : {s: s, c: c, any: any};
  }
  var corp = (D.deals_all || []).filter((r) => r.kind === '法人');
  function deals(ch, m) {
    var rows = corp.filter((r) => (!ch || r.channel === ch));
    return {
      meet: rows.filter((r) => M(r.meeting_at) === m).length,
      seat: rows.filter((r) => M(r.meeting_at) === m && r.seated).length,
      won: rows.filter((r) => r.status === '成約' && r.closed_month === m).length
    };
  }
  function posts(pf, m) {
    var p = (D.postiz || []).filter((r) => r.platform === pf);
    if (!p.length) return null;
    var lo = M(p.reduce((a, r) => (r.date < a ? r.date : a), '9999')), hi = M(p.reduce((a, r) => (r.date > a ? r.date : a), ''));
    if (m < lo || m > hi) return null;
    return p.filter((r) => M(r.date) === m).length;
  }
  function lineInc(m) {
    var L = D.line_friends || [];
    var inM = L.filter((r) => M(r.date) === m);
    if (!inM.length) return null;
    var prev = L.filter((r) => M(r.date) < m);
    var base = prev.length ? prev[prev.length - 1].friends : inM[0].friends;
    return inM[inM.length - 1].friends - base;
  }
  function ga(m) {
    var r = (D.ga_daily || []).filter((x) => M(x.date) === m);
    if (!r.length) return null;
    return {s: r.reduce((a, x) => a + (x.sessions || 0), 0), c: r.reduce((a, x) => a + (x.conversions || 0), 0)};
  }
  function sc(m) {
    var r = (D.sc_daily || []).filter((x) => M(x.date) === m);
    return r.length ? r.reduce((a, x) => a + (x.clicks || 0), 0) : null;
  }
  function pmf(m) { return (D.pmf_months || []).find((x) => x.month === m) || null; }
  function prMonth(m) {
    var r = (D.prtimes || []).filter((x) => M(x.published) === m);
    return {n: r.length, pv: r.reduce((a, x) => a + (x.pv || 0), 0)};
  }

  var isPR = (s) => /^prtimes/.test(s);
  var isNote = (s) => /^note/.test(s);
  var isX = (s) => /^x_/.test(s) || s === 't.co' || s === 'x' || s === 'twitter';
  var isTh = (s) => /^threads/.test(s) || s === 'l.threads.com';
  var isLine = (s) => s === 'lreach.jp' || /^line/.test(s);

  // 運用ごとの定義：列（月ごとの値を返す関数）とホームに出す主な数字
  var S = {
    pr: {name: 'PR TIMES', icon: '📰', go: 'pr', cols: [
      ['配信本数', (m) => prMonth(m).n], ['記事PV（管理画面）', (m) => prMonth(m).pv || null],
      ['HPへの流入', (m) => { var v = srcSum(isPR, m); return v && v.s; }], ['フォーム送信', (m) => { var v = srcSum(isPR, m); return v && v.c; }]],
      key: [2, 3], foot: '記事PVは2026/11/14に取った管理画面の値（その月に配信した記事の合計）。流入・送信はGA4（utm_source=prtimes）。PR TIMES経由の商談は流入経路が「HP」として記録されるため分けていません。'},
    note: {name: 'note', icon: '📝', go: 'note', cols: [
      ['HPへの流入', (m) => { var v = srcSum(isNote, m); return v && v.s; }], ['フォーム送信', (m) => { var v = srcSum(isNote, m); return v && v.c; }]],
      key: [0, 1], foot: 'GA4のnote経由（note.com・note_takehara）。記事ごとのUTMはUTM一覧のルールに従って付けます。'},
    x: {name: 'X', icon: '𝕏', go: 'x', cols: [
      ['投稿数', (m) => posts('x', m)], ['HPへの流入', (m) => { var v = srcSum(isX, m); return v && v.s; }], ['フォーム送信', (m) => { var v = srcSum(isX, m); return v && v.c; }],
      ['商談', (m) => deals('X', m).meet], ['着座', (m) => deals('X', m).seat], ['成約', (m) => deals('X', m).won]],
      key: [1, 3], foot: 'HPへの流入はプロフィール欄のUTM（x_kawamoto・x_yorisoi・x_takehara など）とt.co。投稿数は記録がある10/23〜11/20のみ。投稿ごとの反応はGrokで確認します。商談は商談一覧の流入経路が「X」のもの。'},
    threads: {name: 'Threads', icon: '🧵', go: 'threads', cols: [
      ['投稿数', (m) => posts('threads', m)], ['HPへの流入', (m) => { var v = srcSum(isTh, m); return v && v.s; }], ['フォーム送信', (m) => { var v = srcSum(isTh, m); return v && v.c; }],
      ['商談', (m) => deals('Threads', m).meet], ['着座', (m) => deals('Threads', m).seat], ['成約', (m) => deals('Threads', m).won]],
      key: [1, 3], foot: 'HPへの流入はプロフィール欄のUTM（threads_yorisoi・threads_bamboo など）。投稿数は記録がある10/23〜11/20のみ。商談は流入経路が「Threads」のもの。'},
    hp: {name: 'HP・GA4・サーチコンソール', icon: '📈', go: 'traffic', cols: [
      ['HPのセッション', (m) => { var v = ga(m); return v && v.s; }], ['フォーム送信', (m) => { var v = ga(m); return v && v.c; }],
      ['検索クリック', (m) => sc(m)], ['商談（HP経由）', (m) => deals('HP', m).meet], ['着座', (m) => deals('HP', m).seat], ['成約', (m) => deals('HP', m).won]],
      key: [0, 3], foot: 'GA4は9/15から計測。検索クリックはサーチコンソール。商談は流入経路が「HP」のもの（PR TIMES・note・検索から来た問い合わせを含む）。'},
    line: {name: 'LINE（Lステップ）', icon: '💚', go: 'line', cols: [
      ['友だちの増加', (m) => lineInc(m)], ['HPへの流入（Lステップ）', (m) => { var v = srcSum(isLine, m); return v && v.s; }],
      ['商談', (m) => deals('LINE', m).meet], ['着座', (m) => deals('LINE', m).seat], ['成約', (m) => deals('LINE', m).won]],
      key: [0, 2], foot: '友だちはLINE公式アカウントの管理画面（11/14まで）。HPへの流入はLステップの計測リンク（lreach.jp）。商談は流入経路が「LINE」のもの。'},
    mail: {name: 'メール面談設定', icon: '✉️', go: 'mail', cols: [
      ['フォーム送信', (m) => { var p = pmf(m); return p ? p.form : null; }], ['有効な問い合わせ', (m) => { var p = pmf(m); return p ? p.valid : null; }],
      ['商談設定（全経路）', (m) => deals(null, m).meet], ['着座', (m) => deals(null, m).seat], ['成約', (m) => deals(null, m).won]],
      key: [1, 2], foot: 'HPフォームの通知メールを1件ずつ分類（有効＝営業・求職者を除いた法人の問い合わせ。11月から集計）。商談はKPIシート①タブと商談DB。'}
  };
  window.YSTREAMS = S;

  function table(k) {
    var s = S[k];
    var head = '<tr><th>月</th>' + s.cols.map((c) => '<th>' + esc(c[0]) + '</th>').join('') + '</tr>';
    var body = MONTHS.filter((m) => m <= CUR).map((m) => '<tr><td>' + LABEL[m] + '</td>' +
      s.cols.map((c) => '<td class="n">' + fmt(c[1](m)) + '</td>').join('') + '</tr>').join('');
    return '<div class="y-tablewrap"><table class="y-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div><div class="y-note">' + esc(s.foot) + '</div>';
  }
  function card(k) {
    var s = S[k];
    var v = s.key.map((i) => '<div class="u-kv"><span>' + esc(s.cols[i][0]) + '</span><b>' + fmt(s.cols[i][1](CUR)) + '</b></div>').join('');
    return '<button type="button" class="u-st" data-go="' + s.go + '"><div class="u-st-h"><span class="u-st-i" aria-hidden="true">' + s.icon + '</span>' + esc(s.name) + '</div>' + v + '<div class="u-st-more">詳しく見る →</div></button>';
  }
  function render() {
    document.querySelectorAll('[data-stream]').forEach((el) => { el.innerHTML = table(el.getAttribute('data-stream')); });
    document.querySelectorAll('[data-streams-home]').forEach((el) => {
      el.innerHTML = '<div class="u-st-g">' + Object.keys(S).map(card).join('') + '</div><div class="y-note">' + LABEL[CUR] + 'の数字（GA4は' + esc(gaLast) + 'まで）。押すとその運用のページへ移動します。</div>';
    });
    document.querySelectorAll('[data-stream-posts]').forEach((el) => {
      var pf = el.getAttribute('data-stream-posts');
      var p = (D.postiz || []).filter((r) => r.platform === pf).sort((a, b) => (a.date < b.date ? 1 : -1));
      el.innerHTML = p.length ? '<div class="y-tablewrap"><table class="y-table"><thead><tr><th>投稿日時</th><th>アカウント</th><th>冒頭</th></tr></thead><tbody>' +
        p.map((r) => '<tr><td>' + esc(r.date) + '</td><td>' + esc(String(r.account_raw || '').split('｜')[0]) + '</td><td>' + esc(r.text) + '</td></tr>').join('') + '</tbody></table></div>' : '<div class="y-note">投稿の記録はまだありません。</div>';
    });
    document.querySelectorAll('[data-mail-missing]').forEach((el) => {
      var L = X.missing || [];
      el.innerHTML = L.length ? '<div class="y-tablewrap"><table class="y-table"><thead><tr><th>問い合わせ日</th><th>会社</th><th>内容</th><th>優先</th></tr></thead><tbody>' +
        L.map((r) => '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td><span class="u-pri u-pri-' + (r[3] === '最優先' ? 'a' : r[3] === '高' ? 'b' : 'c') + '">' + esc(r[3]) + '</span></td></tr>').join('') + '</tbody></table></div>' +
        '<div class="y-note">' + esc(X.missing_note || '') + '</div>' : '<div class="y-note">いま追いかける問い合わせはありません。</div>';
    });
    document.querySelectorAll('[data-go]').forEach((b) => {
      if (b.u_bound) return; b.u_bound = true;
      b.addEventListener('click', () => { var t = document.querySelector('.y-nav button[data-tab="' + b.getAttribute('data-go') + '"]'); if (t) { t.click(); window.scrollTo({top: 0, behavior: 'smooth'}); } });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();
