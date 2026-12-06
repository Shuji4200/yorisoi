// ---------- 採用（CA）ダッシュボードのデータ（採用チャットが管理）----------
// 元データ：KPIシート「【⑨CA採用_ダッシュボード】」タブ。シートを更新したら、このファイルを書き出し直す。
// 候補者は候補者IDだけを載せる（氏名・連絡先は載せない）。
window.YSAIYO_DASH = {
  sheet: 'https://docs.google.com/spreadsheets/d/17Johm0lRUF6HB1fSkQ-JKkElh_htwOw7saFPpTM-4J8/edit#gid=7109',
  pulled: '2026-12-06 10:30',
  base: {
    asof: '2026-12-05', goal: 4, deadline: '2026-12-31',
    issue: '新しい応募はIndeedに集まっている（今週5件）。返信していない4名への連絡と、面接日程の確定が最優先。'
  },
  media: [
    {name: 'Threads', apply30: null, applyWeek: null, applyTotal: null, seen: 7358, seenLabel: '閲覧（30日・アカウント全体）', state: '発信中', date: '2026-12-05', src: 'Threads @yorisoi_hr.jp のインサイト'},
    {name: 'Wantedly', apply30: 2, applyWeek: null, applyTotal: 3, seen: 136, seenLabel: 'CA募集のPV（30日）', state: '伸び悩み', date: '2026-12-05', src: 'Wantedly管理画面（CA募集のアナリティクス）'},
    {name: 'Indeed', apply30: 7, applyWeek: 5, applyTotal: 64, seen: 430, seenLabel: 'CA求人のクリック（8/28からの累計）', state: '応募の中心', date: '2026-12-05', src: 'Indeed管理画面（求人一覧・応募者一覧）'},
    {name: 'YOUTRUST', apply30: 0, applyWeek: 0, applyTotal: 0, seen: 37, seenLabel: 'あしあと（代表のプロフィール）', state: '求人なし', date: '2026-12-06', src: 'YOUTRUST 代表のプロフィール'},
    {name: 'LINE', apply30: null, applyWeek: null, applyTotal: null, seen: 27, seenLabel: '採用LINEの友だち（ブロックを除く）', state: '受け皿', date: '2026-12-03', src: 'LINE公式アカウント @102tscgx'}
  ],
  candidates: [
    {id: '仮-01', media: 'Indeed', applied: '2026-12-04', stage: '応募受付', status: '未返信', next: '初回返信し、面接の候補日を送る', due: '2026-12-05', interview: '', owner: '河本', memo: 'Indeedの「選考待ち」'},
    {id: '仮-02', media: 'Indeed', applied: '2026-12-05', stage: '応募受付', status: '未返信', next: '初回返信し、面接の候補日を送る', due: '2026-12-06', interview: '', owner: '河本', memo: 'Indeedの新着'},
    {id: '仮-03', media: 'Indeed', applied: '2026-12-05', stage: '応募受付', status: '未返信', next: '初回返信し、面接の候補日を送る', due: '2026-12-06', interview: '', owner: '河本', memo: 'Indeedの新着'},
    {id: '仮-04', media: 'Indeed', applied: '2026-12-05', stage: '応募受付', status: '未返信', next: '初回返信し、面接の候補日を送る', due: '2026-12-06', interview: '', owner: '河本', memo: 'Indeedの新着'},
    {id: '仮-05', media: 'Indeed', applied: '2026-12-03', stage: '日程調整', status: '候補日待ち', next: '来週までに日程の回答が来る予定。来なければ催促', due: '2026-12-09', interview: '', owner: '河本', memo: ''},
    {id: '仮-06', media: 'Indeed', applied: '2026-11-28', stage: '日程調整', status: '調整中', next: '面接日を確定し、人事に引き継ぐ', due: '2026-12-09', interview: '', owner: '河本', memo: ''},
    {id: '仮-07', media: 'Indeed', applied: '2026-11-27', stage: '面接', status: '結果の入力待ち', next: '面接の結果を記録し、次の選考を決める', due: '2026-12-07', interview: '2026-12-04', owner: '人事', memo: ''},
    {id: '仮-08', media: 'Wantedly', applied: '11月', stage: '応募受付', status: '要確認', next: 'メッセージを確認し、未返信なら返信する', due: '2026-12-07', interview: '', owner: '河本', memo: '候補者一覧に出ていないCA応募'},
    {id: '仮-09', media: 'Wantedly', applied: '11月', stage: '応募受付', status: '要確認', next: 'メッセージを確認し、未返信なら返信する', due: '2026-12-07', interview: '', owner: '河本', memo: '候補者一覧に出ていないCA応募'}
  ],
  todo: [
    {n: 1, what: 'Indeedで返信していない4名に連絡し、面接日程を出す', detail: '12/4〜5の応募。初回返信の目標は24時間以内', tab: '求職者対応', state: '未着手'},
    {n: 2, what: '12/4の面接の結果を記録し、次の選考を決める', detail: '応募・面接管理シートの「候補者」タブに選考結果を入れる', tab: '面談設定', state: '進行中'},
    {n: 3, what: '日程調整中の2名の面接日を確定する', detail: '11/28と12/3の応募者', tab: '面談設定', state: '進行中'},
    {n: 4, what: '今いる応募者を応募・面接管理シートに入れる', detail: '入れると候補者IDが付き、ファネルと対応待ちが自動で出る', tab: '求職者対応', state: '未着手'},
    {n: 5, what: '採用LINEの友だち27人にCA募集と面談の案内を送る', detail: '送る前に文面を確認してもらう', tab: 'LINE運用', state: '未着手'}
  ],
  status: [
    {media: 'Threads', kind: 'やっていること', text: 'CA募集を投稿し、コメント欄から採用LINEへ案内（11/26の投稿は閲覧991・プロフィールへのアクセス170、12/4の投稿は閲覧96）', when: ''},
    {media: 'Threads', kind: '止まっていること', text: 'Threadsから応募・LINE登録した人数がまだ測れていない', when: ''},
    {media: 'Threads', kind: '止まっていること', text: 'プロフィールの会社名が「株式会社YOIROSI」と誤字（広報マーケのチャットで修正）', when: ''},
    {media: 'Threads', kind: '次の一手', text: 'CA募集の投稿を週2本続ける（投稿の前に内容を確認してもらう）', when: '今週'},
    {media: 'Wantedly', kind: 'やっていること', text: '11/26にCA募集を「キャリアアドバイザー募集」に書き換え。ストーリーを11本公開', when: ''},
    {media: 'Wantedly', kind: '止まっていること', text: 'CAの応募2件が候補者一覧に出ていない。CA以外の候補者13人が全員未対応。スカウトが0件', when: ''},
    {media: 'Wantedly', kind: '次の一手', text: 'CAの応募2件をメッセージ画面で確かめ、返信する', when: '今週'},
    {media: 'Wantedly', kind: '次の一手', text: 'CA向けスカウトを始める（送信は確認後）', when: '来週'},
    {media: 'Indeed', kind: 'やっていること', text: '8/28からCA求人を掲載中（Indeed PLUS・スポンサー）。11/27以降、新しい応募が7件', when: ''},
    {media: 'Indeed', kind: '止まっていること', text: '12/4〜5の応募4名にまだ返信していない。8〜9月の応募者60名の結果をまとめていない', when: ''},
    {media: 'Indeed', kind: '次の一手', text: '新着4名に一次返信し、面接の候補日を出す', when: '今日'},
    {media: 'Indeed', kind: '次の一手', text: '8〜9月の応募者60名から、もう一度声をかけられる人を選ぶ', when: '今週'},
    {media: 'Indeed', kind: '次の一手', text: '原稿を「谷脇さんのような人」に合わせて書き直す（変更は確認後）', when: '来週'},
    {media: 'YOUTRUST', kind: 'やっていること', text: '代表のプロフィールに会社紹介とWantedlyへのリンクを掲載', when: ''},
    {media: 'YOUTRUST', kind: '止まっていること', text: 'CAの求人を出していない。関連リンクの会社名が「株式会社YORIOSI」と誤字', when: ''},
    {media: 'YOUTRUST', kind: '次の一手', text: 'CAの求人をYOUTRUSTに出すかを決める', when: '今週'},
    {media: 'LINE', kind: 'やっていること', text: 'Threadsの募集投稿から採用LINEへ案内し、個別チャットで求職者とやり取り', when: ''},
    {media: 'LINE', kind: '止まっていること', text: '友だちが11/27〜12/3で増えていない（34→34）。一斉配信は今月0回', when: ''},
    {media: 'LINE', kind: '次の一手', text: '友だち27人にCA募集と面談の案内を送る（文面は確認後に配信）', when: '今週'},
    {media: 'LINE', kind: '次の一手', text: 'あいさつメッセージで「どこで知ったか」を聞く', when: '今週'}
  ],
  log: [
    {date: '12/6', media: '管理', text: '応募・面接管理シートと運用ルールを作成。このタブを作成', note: ''},
    {date: '12/5', media: 'Indeed', text: 'CAの新しい応募が3件', note: ''},
    {date: '12/4', media: 'Indeed', text: '応募者1名と面接（予定）。新しい応募1件', note: ''},
    {date: '12/4', media: 'Threads', text: 'CA募集を再投稿。Indeed・Wantedly・採用LINEへの案内を追加', note: '閲覧96（12/5時点）'},
    {date: '12/3', media: 'Indeed', text: '新しい応募1件（面接日程は来週までに回答予定）', note: ''},
    {date: '12/2', media: 'Threads', text: '広報・マーケ担当の募集を投稿', note: ''},
    {date: '11/27〜28', media: 'Indeed', text: '新しい応募2件', note: ''},
    {date: '11/26', media: 'Threads', text: 'CA募集を投稿して固定表示。採用LINEへ案内', note: '閲覧991・プロフィールへのアクセス170'},
    {date: '11/26', media: 'Wantedly', text: 'CA募集を「キャリアアドバイザー募集」に書き換え', note: ''},
    {date: '10/23', media: 'Wantedly', text: 'ストーリー「入社2週間で内定承諾を支援。CA育成とは」を公開', note: ''},
    {date: '8/28', media: 'Indeed', text: 'CA求人の掲載を開始', note: '8〜9月に応募が集中（60名）'}
  ]
};
