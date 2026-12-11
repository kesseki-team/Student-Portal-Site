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
  const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 402, height: 640 } });
  const errs=[]; page.on('pageerror',e=>errs.push(e.message.slice(0,100))); page.on('dialog',d=>d.accept());
  await page.goto(BASE); const S=e=>page.evaluate(e); let fails=0; const ok=(n,c,x='')=>{ if(!c) fails++; console.log((c?'PASS ':'FAIL ')+n+(x?'  '+x:'')); };
  const T=async s=>S(`(document.querySelector('${s}')||{}).innerText||''`); const go=async(r,h=[])=>S(`state.history=${JSON.stringify(h)};state.route='${h.length?h[h.length-1]:'home'}';navigate('${r}')`);
  // 履修・出席
  await go('course-entry',['home']); await page.click('[data-route="course"]'); ok('履修に戻るボタン', await S("!!document.querySelector('#screen .back-button')")); await page.click('#screen .back-button'); ok('履修→戻る→選択画面', await S('state.route')==='course-entry');
  await page.click('[data-route="attendance-home"]'); ok('出席に戻るボタン', await S("!!document.querySelector('#screen .back-button')")); await page.click('#screen .back-button'); ok('出席→戻る→選択画面', await S('state.route')==='course-entry');
  // ハートでスクロールが戻らない
  await S("state.workId='star-runner';state.history=['works'];state.route='works';navigate('work-detail')"); await S("document.querySelector('.work-detail-scroll').scrollTop=200"); const sc0=await S("document.querySelector('.work-detail-scroll').scrollTop"); await page.click('.work-detail-footer [data-like]'); const sc1=await S("document.querySelector('.work-detail-scroll').scrollTop"); ok('ハートでスクロール位置を保つ', sc0>0 && sc1===sc0, sc0+'→'+sc1);
  // 交換の流れ
  await S("state.points=5000;state.history=[];state.route='home';navigate('rewards')"); await page.click('[data-reward-category="グッズ"]'); await page.click('[data-redeem="mug"]');
  ok('交換後：バーコードなしの完了画面', await S('state.route')==='exchange-complete' && (await T('.ex-page')).includes('交換できました') && !(await S("!!document.querySelector('.barcode')")));
  await page.click('.ex-page [data-route="tickets"]'); await page.click('#screen .back-button'); ok('保有チケットで戻る→交換画面', await S('state.route')==='rewards');
  await S("state.history=[];state.route='home';navigate('tickets')"); await page.click('.tk-use-btn'); ok('保有チケットからバーコードが出る', await S("!!document.querySelector('.barcode')"));
  // 図書
  await S("state.history=[];state.route='profile';navigate('books-hub')"); await page.click('[data-route="book-list"]'); await page.click('[data-book="Python実践入門"]'); await page.click('[data-route="book-borrow-confirm"]'); await page.click('[data-action="borrow-yes"]'); await page.click('.br-page .back-button');
  ok('予約成功→左矢印→図書トップ', await S('state.route')==='books-hub'); await page.click('#screen .back-button'); ok('図書トップ→戻る→マイページ', await S('state.route')==='profile');
  // 投稿ボタン固定
  await S("for(let i=0;i<25;i++){works.push({id:'t'+i,category:'ゲーム',title:'テスト'+i,author:'山田 太郎',description:'x',likes:1,comments:0,art:'game',views:1,date:'2026.11.01'});}"); await S("state.history=[];state.route='home';navigate('works')"); await S("document.getElementById('screen').scrollTop=1500");
  const r=await S("(()=>{const a=document.querySelector('.post-work').getBoundingClientRect(),n=document.querySelector('.bottom-nav').getBoundingClientRect();return a.top>=0&&a.bottom<=n.top+1})()"); ok('投稿ボタンが常に見える位置', r);
  // リンク・PDF（ファイルがある）
  const exist=p=>fs.existsSync(path.join(ROOT,p));
  const urls=await S("works.filter(w=>!w.id.startsWith('t')&&!w.id.startsWith('post-')).map(w=>w.url||'')"); ok(`作品${urls.length}件のリンク先が存在`, urls.every(u=>u&&exist(u)), urls.filter(u=>!u||!exist(u)).join());
  const ids=await S("jobs.map(j=>j.id)"); ok(`求人${ids.length}社のPDFが存在`, ids.every(i=>exist(`pdf/job_${i}.pdf`)), ids.filter(i=>!exist(`pdf/job_${i}.pdf`)).join());
  ok('3D：共通部品が修正版', fs.readFileSync(path.join(ROOT,'works/box3d.js'),'utf8').includes('法線を外向きにそろえる'));
  const keys=routeKeys(); const bad=[];
  for (const k of keys){ await S(`state.history=[];try{navigate('${k}')}catch(e){}`); if((await S("document.getElementById('screen').innerText.trim().length"))<10) bad.push(k); }
  ok(`全${keys.length}画面が表示`, bad.length===0, bad.join()); console.log('FAILS:',fails,'ERRORS:',errs.length?errs:'none'); await b.close(); process.exit(fails||errs.length?1:0);
})().catch(e=>{console.error('CRASH',e.message);process.exit(1)});
