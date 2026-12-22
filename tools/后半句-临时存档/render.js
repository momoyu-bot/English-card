/* ---------- 字幕 ----------
   旁白印在最底下；en 是原著里的原话，印在画面最上头；p 是话泡，hu 是房子那一声，du 是吹散又落回来的字，nb 是小紫本子上的字，这四样场景自己画；
   end 是最后一句，大字 */
var END_Y=92;
function caption(c,a,lt){
  if(a<=0) return;
  ctx.setTransform(S,0,0,S,0,0); ctx.globalAlpha=clamp(a); ctx.textAlign='left'; ctx.textBaseline='middle';
  if(c.k==='end'){
    var ln=c.say.split('\n'), fs=30;
    ctx.font='600 '+fs+'px '+SERIF;
    var mw=0; ln.forEach(function(s){ mw=Math.max(mw,lsWidth(s,fs*.12)); });
    if(mw>300){ fs=fs*300/mw; ctx.font='600 '+fs+'px '+SERIF; }
    var lh=fs*1.62;
    /* 字底下一层淡淡的亮（天是亮的，用深紫的字） */
    ctx.save(); ctx.translate(180,END_Y); ctx.scale(1,.4+.16*(ln.length-1));
    var eg=ctx.createRadialGradient(0,0,0,0,0,180);
    eg.addColorStop(0,'rgba(255,250,240,.72)'); eg.addColorStop(.5,'rgba(255,250,240,.36)'); eg.addColorStop(1,'rgba(255,250,240,0)');
    ctx.fillStyle=eg; ctx.fillRect(-180,-180,360,360); ctx.restore();
    ctx.setTransform(S,0,0,S,0,0); ctx.font='600 '+fs+'px '+SERIF;
    ln.forEach(function(s,i){ ctx.fillStyle='#4B2B58'; spaced(s,180,END_Y+(i-(ln.length-1)/2)*lh,fs*.12); });
    ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); return;
  }
  ctx.font='500 15.5px '+SANS;
  var mw2=function(x){ return lsWidth(x,0); }, rows=[];
  c.say.split('\n').forEach(function(s){ rows=rows.concat(wrap(s,300,mw2)); });
  var lh2=24, y0=604-(rows.length-1)*lh2/2, w=0; rows.forEach(function(r){ w=Math.max(w,mw2(r)); });
  var bx=180-w/2-15, by=y0-lh2/2-6, bw=w+30, bh=rows.length*lh2+12;
  ctx.fillStyle='rgba(17,17,34,.8)'; ctx.beginPath(); roundPath(bx,by,bw,bh,11); ctx.fill();
  rows.forEach(function(r,i){ ctx.fillStyle='#FBF6EC'; ctx.fillText(r,180-mw2(r)/2,y0+i*lh2); });
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 原著里的原话：最上头，斜体小字，不垫框，只在字底下压一层淡淡的暗 */
var EN_FONT='italic 400 %spx Georgia,"Times New Roman","Noto Serif",serif', EN_Y=20;
function surtitle(c,a){
  if(a<=0) return;
  ctx.setTransform(S,0,0,S,0,0); ctx.globalAlpha=clamp(a);
  var ln=c.say.split('\n'), fs=13.6, i, mw=0; ctx.font=EN_FONT.replace('%s',fs);
  ln.forEach(function(s){ mw=Math.max(mw,ctx.measureText(s).width); });
  if(mw>326){ fs=fs*326/mw; ctx.font=EN_FONT.replace('%s',fs); mw=326; }
  var lh=fs*1.42, h=ln.length*lh, g=ctx.createLinearGradient(0,0,0,EN_Y+h+34);
  g.addColorStop(0,'rgba(12,12,28,.62)'); g.addColorStop(.6,'rgba(12,12,28,.4)'); g.addColorStop(1,'rgba(12,12,28,0)'); ctx.fillStyle=g; ctx.fillRect(0,0,360,EN_Y+h+34);
  ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle='#F6EAD2';
  for(i=0;i<ln.length;i++) ctx.fillText(ln[i],180,EN_Y+(i+.5)*lh);
  if(c.el.dataset.name){ ctx.font='400 9.6px '+SANS; ctx.fillStyle='rgba(246,234,210,.62)'; ctx.fillText(c.el.dataset.name,180,EN_Y+h+8); }
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function sceneAt(t){ for(var i=0;i<SCENES.length;i++) if(t<SCENES[i].start+SCENES[i].dur) return SCENES[i]; return SCENES[SCENES.length-1]; }
var TABS=0, PST=false;
function render(t,poster){
  t=Math.max(0,Math.min(TOTAL-1e-4,t));
  var sc=sceneAt(t), lt=t-sc.start, idx=SCENES.indexOf(sc), prev=SCENES[idx-1], next=SCENES[idx+1];
  ctx=MAIN; ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#000'; ctx.fillRect(0,0,cv.width,cv.height);
  A=1; TABS=t; PST=!!poster; flat(); CUR=sc; MIR=null; OX=0; OY=0; TD.lit=0;
  if(poster){ posterArt(); ctx=MAIN; A=1; flat(); return; }
  LATE=[]; DRAW[sc.id](lt); flushLate();
  ctx=MAIN; A=1; flat(); MIR=null; OX=0; OY=0; ctx.globalCompositeOperation='source-over'; TD.lit=0; CUR=sc;
  if(!poster) sc.caps.forEach(function(c){ if(c.k!=='en') return; if(lt>=c.t0&&lt<c.t1) surtitle(c,Math.min(clamp((lt-c.t0)/.5),clamp((c.t1-lt)/.6))); });
  if(!poster) sc.caps.forEach(function(c){ if(c.k) return; if(lt>=c.t0&&lt<c.t1) caption(c,Math.min(clamp((lt-c.t0)/.2),clamp((c.t1-lt)/.2)),lt); });
  if(!poster) sc.caps.forEach(function(c){ if(c.k!=='end') return; if(lt>=c.t0&&lt<c.t1) caption(c,Math.min(clamp((lt-c.t0)/.9),clamp((c.t1-lt)/.8)),lt); });
  var fIn=!prev?clamp(lt/.7):(SEAMLESS[sc.id]?1:clamp(lt/.4));
  var fOut=!next?clamp((sc.dur-lt)/1.2):(SEAMLESS[next.id]?1:clamp((sc.dur-lt)/.4));
  var f=Math.min(fIn,fOut), vc=(fOut<fIn?SEAM[next?next.id:'']:SEAM[sc.id])||VEIL;
  if(poster) f=1;
  if(f<1) veilAll(vc,1-f);
}
