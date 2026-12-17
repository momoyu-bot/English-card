/* ---------- 字幕 ----------
   旁白印在最底下；la 是书里的原话（拉丁文），印在画面上头；p 是话泡，场景里自己画；end 是最后一句，大字 */
var END_Y=96;
function caption(c,a,lt){
  if(a<=0) return;
  ctx.setTransform(S,0,0,S,0,0); ctx.globalAlpha=clamp(a); ctx.textAlign='left'; ctx.textBaseline='middle';
  if(c.k==='end'){
    var ln=c.say.split('\n'), fs=33;
    ctx.font='700 '+fs+'px '+SANS;
    var mw=0; ln.forEach(function(s){ mw=Math.max(mw,lsWidth(s,fs*.16)); });
    if(mw>296){ fs=fs*296/mw; ctx.font='700 '+fs+'px '+SANS; }
    var lh=fs*1.62;
    /* 字底下垫一团暗暗的影子（变换里已经乘过 S，这里按画面上的单位写，别再乘一次） */
    ctx.save(); ctx.translate(180,END_Y); ctx.scale(1,.42+.14*(ln.length-1));
    var eg=ctx.createRadialGradient(0,0,0,0,0,170);
    eg.addColorStop(0,'rgba(40,24,30,.5)'); eg.addColorStop(.55,'rgba(40,24,30,.26)'); eg.addColorStop(1,'rgba(40,24,30,0)');
    ctx.fillStyle=eg; ctx.fillRect(-180,-180,360,360); ctx.restore();
    ctx.setTransform(S,0,0,S,0,0);
    ctx.font='700 '+fs+'px '+SANS;
    ctx.shadowColor='rgba(255,200,120,.8)'; ctx.shadowBlur=12*S;
    ln.forEach(function(s,i){ ctx.fillStyle='#FFE7B0'; spaced(s,180,END_Y+(i-(ln.length-1)/2)*lh,fs*.16); });
    ctx.shadowBlur=0; ctx.shadowColor='rgba(0,0,0,0)';
    ln.forEach(function(s,i){ ctx.fillStyle='#FFF4DA'; spaced(s,180,END_Y+(i-(ln.length-1)/2)*lh,fs*.16); });
    ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); return;
  }
  ctx.font='500 15.5px '+SANS;
  var mw2=function(x){ return lsWidth(x,0); };
  var rows=wrap(c.say,298,mw2), lh2=24, y0=603-(rows.length-1)*lh2/2;
  var w=0; rows.forEach(function(r){ w=Math.max(w,mw2(r)); });
  var bx=180-w/2-15, by=y0-lh2/2-6, bw=w+30, bh=rows.length*lh2+12;
  ctx.fillStyle='rgba(18,20,32,.8)';
  ctx.beginPath(); roundPath(bx,by,bw,bh,11); ctx.fill();
  rows.forEach(function(r,i){ ctx.fillStyle='#FBF6EC'; var x=180-mw2(r)/2; ctx.textAlign='left'; ctx.fillText(r,x,y0+i*lh2); });
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 书里的原话（data-k="la"，拉丁文）：印在画面上头一条暗底上，<br> 是换行（照《不叼了》） */
var EN_FONT='italic 400 %spx Georgia,"Times New Roman","Noto Serif",serif';
var EN_Y=24;
function surtitle(c,a){
  if(a<=0) return;
  ctx.setTransform(S,0,0,S,0,0); ctx.globalAlpha=clamp(a);
  var ln=c.say.split('\n'), fs=14.2, i;
  ctx.font=EN_FONT.replace('%s',fs);
  var mw=0; ln.forEach(function(s){ mw=Math.max(mw,ctx.measureText(s).width); });
  if(mw>318){ fs=fs*318/mw; ctx.font=EN_FONT.replace('%s',fs); mw=318; }
  var lh=fs*1.5, h=ln.length*lh+16, y0=EN_Y;
  ctx.fillStyle='rgba(16,18,30,.66)'; ctx.beginPath(); roundPath(180-mw/2-14,y0,mw+28,h,10); ctx.fill();
  ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle='#FFF4DC';
  for(i=0;i<ln.length;i++) ctx.fillText(ln[i],180,y0+8+(i+.5)*lh);
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 场与场之间：淡一下 */
var SEAM={si:'#05040A', wu:'#05040A', liu:'#05040A', qi:'#05040A'}, SEAMLESS={};
function sceneAt(t){
  for(var i=0;i<SCENES.length;i++) if(t<SCENES[i].start+SCENES[i].dur) return SCENES[i];
  return SCENES[SCENES.length-1];
}
var TABS=0, PST=false, VEIL='#161925';
function render(t,poster){
  t=Math.max(0,Math.min(TOTAL-1e-4,t));
  var sc=sceneAt(t), lt=t-sc.start, idx=SCENES.indexOf(sc), prev=SCENES[idx-1], next=SCENES[idx+1];
  ctx=MAIN; ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#000'; ctx.fillRect(0,0,cv.width,cv.height);
  A=1; TABS=t; PST=!!poster; flat(); CUR=sc; MIR=null; OX=0; OY=0; TD.lit=0;
  LATE=[]; DRAW[sc.id](lt); flushLate();
  ctx=MAIN; A=1; flat(); MIR=null; OX=0; OY=0; ctx.globalCompositeOperation='source-over'; TD.lit=0; CUR=sc;
  if(!poster) sc.caps.forEach(function(c){
    if(c.k) return;
    if(lt>=c.t0&&lt<c.t1) caption(c,Math.min(clamp((lt-c.t0)/.2),clamp((c.t1-lt)/.2)),lt);
  });
  if(!poster) sc.caps.forEach(function(c){
    if(c.k!=='la') return;
    if(lt>=c.t0&&lt<c.t1) surtitle(c,Math.min(clamp((lt-c.t0)/.4),clamp((c.t1-lt)/.4)));
  });
  if(!poster) sc.caps.forEach(function(c){
    if(c.k!=='end') return;
    if(lt>=c.t0&&lt<c.t1) caption(c,Math.min(clamp((lt-c.t0)/.8),clamp((c.t1-lt)/.8)),lt);
  });
  var fIn=!prev?clamp(lt/.6):(SEAMLESS[sc.id]?1:clamp(lt/.4));
  var fOut=!next?clamp((sc.dur-lt)/1.2):(SEAMLESS[next.id]?1:clamp((sc.dur-lt)/.4));
  var f=Math.min(fIn,fOut), vc=(fOut<fIn?SEAM[next?next.id:'']:SEAM[sc.id])||VEIL;
  if(poster) f=1;
  if(f<1) veilAll(vc,1-f);
}


