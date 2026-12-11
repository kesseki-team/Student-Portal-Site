// 自動テスト（Playwright）。実行: npm install && npx playwright install chromium && npm test
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const BASE = require('url').pathToFileURL(path.join(ROOT, 'index.html')).href;
function routeKeys() {
  const js = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
  const t = js.slice(js.indexOf('const templates'));
  return [...t.matchAll(/^\s+'?([a-z-]+)'?: [a-zA-Z]+Screen,/gm)].map(m => m[1]);
}
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 402, height: 874 } });
  const page = await ctx.newPage(); const errs=[]; page.on('pageerror',e=>errs.push(e.message.slice(0,100))); page.on('dialog',d=>d.accept());
  const URL=BASE; await page.goto(URL);
  const S=e=>page.evaluate(e); let fails=0; const ok=(n,c,x='')=>{ if(!c) fails++; console.log((c?'PASS ':'FAIL ')+n+(x?'  '+x:'')); };
  const T=async s=>S(`(document.querySelector('${s}')||{}).innerText||''`);
  const nav=async r=>{await S(`state.history=[];state.route='home';navigate('${r}')`);};
  await nav('home'); ok('ホームの名前が登録名と同じ', (await T('#screen')).includes('山田 太郎'));
  ok('ホームのポイントが残高と一致', (await T('#screen')).includes(String(await S('state.points'))), '残高'+await S('state.points'));
  await nav('profile'); ok('マイページに学籍IDが表示される', (await T('#screen')).includes('S123456'));
  await nav('signup'); await page.fill('input[name="studentId"]','24010035'); await page.fill('input[name="name"]','西田 次郎'); await page.fill('input[name="birth"]','2005-04-01'); await page.fill('input[name="email"]','a@school.ac.jp');
  await page.click('#screen form button[type="submit"]'); ok('新規登録の内容がプロフィールに入る', (await S('state.profile.name'))==='西田 次郎' && (await S('state.profile.studentId'))==='24010035');
  await nav('home'); ok('ホームの挨拶が登録した名前になる', (await T('#screen')).includes('西田 次郎'));
  await nav('profile'); ok('マイページも同じ名前と学籍ID', (await T('#screen')).includes('西田 次郎') && (await T('#screen')).includes('24010035'));
  await page.click('.profile-summary'); await page.fill('input[name="name"]','葛 太郎'); await page.selectOption('select[name="dept"]','高度情報技術科'); await page.click('.form-card button[type="submit"]');
  await nav('home'); ok('名前を編集するとホームにも反映', (await T('#screen')).includes('葛 太郎'));
  await S("state.points=777"); await nav('home'); ok('ポイントが変わるとホームも変わる', (await T('#screen')).includes('777'));
  await page.evaluate(()=>localStorage.clear()); await page.goto(URL);
  ok('履歴の合計＝残高（520pt）', (await S("state.pointHistory.reduce((a,h)=>a+h.points,0)"))===(await S('state.points')) && (await S('state.points'))===520);
  await nav('rank'); ok('累計1,520ptでシルバー、次はゴールドまで1,480pt', (await T('.rk-now')).includes('シルバー') && (await T('.rk-now')).includes('1,480'), (await T('.rk-now')).replace(/\n/g,' '));
  await S("addPoints('テスト',100)"); ok('ポイントを獲得すると累計も増える', (await S('state.totalEarned'))===1620 && (await S('state.points'))===620);
  await S("state.points=5000;state.history=[];state.route='home';navigate('rewards')"); await page.click('[data-reward-category="グッズ"]'); await page.click('[data-redeem="hoodie"]');
  ok('交換で残高が減ってもランクは下がらない', (await S('state.totalEarned'))===1620 && (await S('rankInfo().name'))==='シルバー');
  const meta=[]; for (const id of ['game','todo','star-runner','cafe-site']) { await S(`state.workId='${id}';state.history=[];state.route='works';navigate('work-detail')`); meta.push(((await T('#screen')).match(/投稿日[^\n]*/)||[''])[0]); }
  ok('作品ごとに投稿日・閲覧数が違う', new Set(meta).size===meta.length, meta.join(' / '));
  const note=await S("state.selections[0].note"); const due=await S("state.bookLoans[0].to"); const today=await S("ymd(new Date())");
  ok('面接候補日が未来・返却期限が今日以降', due>=today && /面接候補日：\d+\/\d+/.test(note), note+' / '+due);
  await nav('notifications'); ok('操作が通知に出る（特典交換・ポイント獲得）', (await T('#screen')).includes('特典を交換しました') && (await T('#screen')).includes('ポイント獲得'));
  await S("state.jobId='nextwave';state.history=[];state.route='home';navigate('job-guide')"); await page.click('[data-action="submit-school-application"]');
  await nav('jobs'); ok('応募済みバッジが求人一覧に出る', (await T('#screen')).includes('応募済み'));
  await S("state.jobId='nextwave';state.history=[];state.route='home';navigate('job-detail')"); ok('詳細は「応募状況を確認する」になる', (await T('#screen')).includes('応募状況を確認する'));
  await S("state.jobId='nextwave';state.history=[];state.route='home';navigate('job-guide')"); await page.click('[data-action="submit-school-application"]'); ok('重複応募を防ぎ、選考状況へ', await S('state.route')==='selection' && (await S("state.selections.filter(s=>s.company.includes('ネクストウェーブ')).length"))===1);
  await nav('notifications'); ok('応募が通知に出る', (await T('#screen')).includes('応募を受け付けました'));
  await S("state.savedJobs=['nextwave'];state.savedWorks=['game']"); await nav('profile'); ok('マイページに「保存した求人・作品」', (await T('#screen')).includes('保存した求人・作品'));
  await page.click('[data-route="saved"]'); ok('保存した求人が一覧に出る', (await T('.saved-list')).includes('ネクストウェーブ'));
  await page.click('[data-saved-tab="作品"]'); ok('作品タブに切り替えられる', (await T('.saved-list')).includes('2Dアクションゲーム'));
  await page.click('.saved-card'); ok('保存した作品から詳細へ', await S('state.route')==='work-detail');
  await nav('jobs'); const j0=await S("document.querySelectorAll('#screen [data-job]').length"); await page.fill('.job-search input','デザイナー'); await page.waitForTimeout(100);
  const j1=await S("document.querySelectorAll('#screen [data-job]').length"); ok('求人検索が入力だけで絞り込まれる', j1>0 && j1<j0, `${j0}→${j1}`); ok('入力欄のフォーカスが残る', await S("document.activeElement&&document.activeElement.name==='keyword'"));
  await nav('login'); await page.click('#screen form button[type="submit"]'); ok('空欄ではログインできない', await S('state.route')==='login');
  await S("window.__o=[];window.open=u=>{window.__o.push(u);return {}}"); await nav('home'); await page.click('.service-logo.github'); ok('GitHubのボタンが実際のサイトを開く', (await S('window.__o[0]||""')).startsWith('https://github.com'));
  await nav('applications'); await page.click('[data-notice]'); ok('準備中の表示になった', (await T('#screen')).includes('準備中') || (await S("document.body.innerText")).includes('準備中'));
  await page.evaluate(()=>localStorage.clear()); await page.goto(URL);
  await S("addPoints('保存テスト',33);state.savedJobs.push('brexa')"); await S("render()");
  await page.reload(); ok('ページを更新してもポイントが残る', (await S('state.points'))===553 && (await S("state.savedJobs.includes('brexa')")));
  await nav('lottery'); await page.click('[data-action="draw-lottery"]'); await page.reload(); ok('くじは同じ日なら引き済みのまま', await S('state.lotteryDone')===true);
  await S("(()=>{const o=JSON.parse(localStorage.getItem('student-portal-demo-v1'));o.lotteryDate='2020/01/01';o.loginDate='2020/01/01';localStorage.setItem('student-portal-demo-v1',JSON.stringify(o));})()"); await page.reload();
  ok('日付が変わるとくじ・ログインボーナスはリセット', (await S('state.lotteryDone'))===false && (await S('state.loginClaimed'))===false);
  await nav('profile'); await page.click('[data-action="reset-demo"]'); await page.waitForTimeout(400);
  ok('「デモを最初に戻す」で初期状態になる', (await S('state.points'))===520 && (await S('state.profile.name'))==='山田 太郎');
  await nav('work-post'); await page.fill('input[name="title"]','保存される作品'); await page.fill('input[name="url"]','https://example.com/x'); await page.fill('textarea[name="description"]','説明'); await page.click('.work-post-form button[type="submit"]');
  await page.click('[data-action="approve-post"]'); await page.reload(); ok('審査OKの作品が更新後も作品一覧に残る', await S("works.some(w=>w.title==='保存される作品')"));
  const keys=routeKeys(); const bad=[];
  for (const r of keys){ await S(`state.history=[];try{navigate('${r}')}catch(e){}`); if((await S("document.getElementById('screen').innerText.trim().length"))<10) bad.push(r); }
  ok(`全${keys.length}画面が表示される`, bad.length===0, bad.join());
  console.log('FAILS:',fails,'ERRORS:',errs.length?errs:'none'); await b.close(); process.exit(fails||errs.length?1:0);
})().catch(e=>{console.error('CRASH',e.message);process.exit(1)});
