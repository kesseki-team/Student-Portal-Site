/* 簡易3Dビューア：直方体の集まりを描画（ドラッグで回転） */
function Box3D(canvas, opts){
  var g=canvas.getContext('2d'), W=canvas.width, H=canvas.height, S=opts.scale||60;
  var boxes=opts.boxes||[], rotY=opts.rotY||0.7, rotX=opts.rotX||0.5, auto=true, drag=false, lx=0, ly=0;
  var light=opts.light||[-0.4,0.8,-0.5]; /* 光の来る方向 */
  function rot(p){var x=p[0],y=p[1],z=p[2],c=Math.cos(rotY),s=Math.sin(rotY),t;t=x*c+z*s;z=-x*s+z*c;x=t;c=Math.cos(rotX);s=Math.sin(rotX);t=y*c+z*s;z=-y*s+z*c;y=t;return[x,y,z];} /* y は上向き・z は奥向き */
  function shade(col,n){var d=n[0]*light[0]+n[1]*light[1]+n[2]*light[2];var k=Math.max(0.45,Math.min(1.12,0.62+d*0.5));return 'rgb('+col.map(function(v){return Math.min(255,Math.round(v*k));}).join(',')+')';}
  var F=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];
  function draw(){
    g.clearRect(0,0,W,H);
    if(opts.bg) opts.bg(g,W,H);
    var faces=[];
    boxes.forEach(function(b){
      var x=b.x,y=b.y,z=b.z,w=b.w,h=b.h,d=b.d;
      var v=[[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z],[x,y,z+d],[x+w,y,z+d],[x+w,y+h,z+d],[x,y+h,z+d]].map(function(p){return rot([p[0]-(opts.cx||0),p[1]-(opts.cy||0),p[2]-(opts.cz||0)]);});
      var bc=rot([x+w/2-(opts.cx||0),y+h/2-(opts.cy||0),z+d/2-(opts.cz||0)]);
      F.forEach(function(f){
        var P=f.map(function(i){return v[i];});
        var a=[P[1][0]-P[0][0],P[1][1]-P[0][1],P[1][2]-P[0][2]],c=[P[2][0]-P[0][0],P[2][1]-P[0][1],P[2][2]-P[0][2]];
        var n=[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]],l=Math.hypot(n[0],n[1],n[2])||1;n=[n[0]/l,n[1]/l,n[2]/l];
        var fc=[0,1,2].map(function(k){return P.reduce(function(sum,q){return sum+q[k];},0)/4;});if(n[0]*(fc[0]-bc[0])+n[1]*(fc[1]-bc[1])+n[2]*(fc[2]-bc[2])<0)n=[-n[0],-n[1],-n[2]]; /* 法線を外向きにそろえる */
        if(n[2]>=0) return;
        faces.push({P:P,n:n,z:P.reduce(function(s,q){return s+q[2];},0)/4,col:b.c,a:b.a});
      });
    });
    faces.sort(function(a,b){return b.z-a.z;});
    faces.forEach(function(f){
      g.beginPath();
      f.P.forEach(function(q,i){var k=S*(opts.persp?6/(6+q[2]*0.4):1),px=W/2+q[0]*k,py=H/2+(opts.dy||0)-q[1]*k;if(i)g.lineTo(px,py);else g.moveTo(px,py);});
      g.closePath();g.globalAlpha=f.a||1;g.fillStyle=shade(f.col,f.n);g.fill();g.globalAlpha=1;
      g.strokeStyle='rgb(0 0 0 / 12%)';g.lineWidth=1;g.stroke();
    });
  }
  function loop(){if(auto&&!drag)rotY+=0.006;draw();requestAnimationFrame(loop);}
  canvas.style.touchAction='none';canvas.style.cursor='grab';
  canvas.addEventListener('pointerdown',function(e){drag=true;auto=false;lx=e.clientX;ly=e.clientY;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',function(e){if(!drag)return;rotY+=(e.clientX-lx)*0.01;rotX=Math.max(0.05,Math.min(1.4,rotX+(e.clientY-ly)*0.008));lx=e.clientX;ly=e.clientY;});
  ['pointerup','pointercancel'].forEach(function(ev){canvas.addEventListener(ev,function(){drag=false;});});
  loop();
  return {set:function(k,v){opts[k]=v;if(k==='boxes')boxes=v;if(k==='light')light=v;},boxes:function(){return boxes;}};
}
