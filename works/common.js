(function(){
  var st=document.createElement('style');
  st.textContent='body{padding-top:56px!important}#backBtn{position:fixed;top:10px;left:10px;z-index:99;display:flex;align-items:center;gap:4px;padding:8px 14px 8px 10px;border:0;border-radius:999px;background:rgb(24 57 92 / 88%);color:#fff;font:700 14px -apple-system,"Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif;cursor:pointer;box-shadow:0 2px 8px rgb(0 0 0 / 25%)}';
  document.head.appendChild(st);
  var b=document.createElement('button');b.id='backBtn';b.type='button';b.setAttribute('aria-label','戻る');b.textContent='‹ 戻る';
  b.addEventListener('click',function(){
    if(window.opener){window.close();setTimeout(function(){location.href='../index.html';},250);return;}
    if(document.referrer&&history.length>1){history.back();return;}
    location.href='../index.html';
  });
  document.body.appendChild(b);
})();
