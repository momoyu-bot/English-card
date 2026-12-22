function noiseBuf(ac){
  if(ac.__noise) return ac.__noise;
  var sr=ac.sampleRate, len=Math.floor(sr*2.2), buf=ac.createBuffer(1,len,sr), d=buf.getChannelData(0), r=rng(11);
  for(var i=0;i<len;i++) d[i]=r()*2-1;
  ac.__noise=buf; return buf;
}
function synth(ac,dest,e,when){
  var g=ac.createGain(); g.gain.value=0; g.connect(dest);
  if(e.w==='gale'){
    /* 风：一大片噪声过带通，低低地滚；再一路窄的，是风钻石头缝的哨音。大小、高低都慢慢晃，晃法只看是片子里第几秒，前后两段接得上
       e.fi / e.fo 起头、收尾各几秒（前后两段叠着的那一截，加起来正好一份） */
    var gn=ac.createBufferSource(), gb=ac.createBiquadFilter(), gl=ac.createBiquadFilter(), hb=ac.createBiquadFilter(), hg=ac.createGain(), sg=ac.createGain(), fi=e.fi||.8, fo=e.fo||.8, q, n=Math.ceil(e.d/.35);
    gn.buffer=noiseBuf(ac); gn.loop=true; gb.type='bandpass'; gb.Q.value=.55; gl.type='lowpass'; gl.frequency.value=Math.min(9000,e.f*7); hb.type='bandpass'; hb.Q.value=9; hg.gain.value=0; sg.gain.value=0;
    function sw(t){ return .66+.2*Math.sin(t*1.05)+.16*Math.sin(t*2.35+1.3)+.1*Math.sin(t*4.1+.4); }
    for(q=0;q<=n;q++){ var u=Math.min(e.d,q*.35), at=when+u, en=Math.min(1,u/fi,(e.d-u)/fo), k=sw(e.t+u); if(en<0) en=0;
      if(q===0){ g.gain.setValueAtTime(.0001,at); hg.gain.setValueAtTime(.0001,at); gb.frequency.setValueAtTime(e.f*(.6+.7*k),at); hb.frequency.setValueAtTime(e.f*(2.2+1.5*k),at); }
      else { g.gain.linearRampToValueAtTime(Math.max(.0001,e.v*en*k),at); hg.gain.linearRampToValueAtTime(Math.max(.0001,(e.s||1)*en*k*k*1.5),at); gb.frequency.linearRampToValueAtTime(e.f*(.6+.7*k),at); hb.frequency.linearRampToValueAtTime(e.f*(2.2+1.5*k),at); } }
    sg.gain.value=1; gn.connect(gb); gb.connect(gl); gl.connect(g); gn.connect(hb); hb.connect(hg); hg.connect(g);
    gn.start(when,(e.t*1.31)%2); gn.stop(when+e.d+.05); return;
  }
  if(e.w==='howl'){
    /* 房子的嗓子：它没有嘴，只有一根烟囱。两根三角波、一根低八度的正弦，加一口气，一起过两道共振（“呼”那个口型）；
       音从低处往上滑到位，抖着，最后往下掉。e.s 是亮不亮（外头 1，隔着墙 .5，打呼噜 .3） */
    var o1=ac.createOscillator(), o2=ac.createOscillator(), o3=ac.createOscillator(), og3=ac.createGain(), br=ac.createBufferSource(), brg=ac.createGain(), brf=ac.createBiquadFilter(), f1=ac.createBiquadFilter(), f2=ac.createBiquadFilter(), f2g=ac.createGain(), lpf=ac.createBiquadFilter(), vb=ac.createOscillator(), vbg=ac.createGain(), mix=ac.createGain(), up=Math.min(.55,e.d*.28), dn=Math.min(.9,e.d*.34), lo=e.lo===undefined?.667:e.lo, en2=e.en===undefined?.72:e.en;
    o1.type='triangle'; o2.type='sawtooth'; o3.type='sine'; og3.gain.value=.5; mix.gain.value=1;
    [[o1,1],[o2,1.006],[o3,.5]].forEach(function(p){ var F=e.f*p[1]; p[0].frequency.setValueAtTime(F*lo,when); p[0].frequency.exponentialRampToValueAtTime(F,when+up); p[0].frequency.setValueAtTime(F,when+Math.max(up+.01,e.d-dn)); p[0].frequency.exponentialRampToValueAtTime(F*en2,when+e.d); });
    vb.frequency.value=4.7; vbg.gain.setValueAtTime(0,when); vbg.gain.linearRampToValueAtTime(e.f*.012,when+up+.3); vb.connect(vbg); [o1,o2].forEach(function(o){ vbg.connect(o.frequency); });
    var o2g=ac.createGain(); o2g.gain.value=.22*(e.s||1); f1.type='lowpass'; f1.frequency.setValueAtTime(e.f*1.6,when); f1.frequency.linearRampToValueAtTime(e.f*(2.6+1.6*(e.s||1)),when+up); f1.frequency.linearRampToValueAtTime(e.f*1.5,when+e.d); f1.Q.value=1.1;
    f2.type='bandpass'; f2.frequency.value=Math.min(4000,e.f*3.6); f2.Q.value=2.4; f2g.gain.value=.35*(e.s||1); lpf.type='lowpass'; lpf.frequency.value=700+2600*(e.s||1);
    br.buffer=noiseBuf(ac); br.loop=true; brf.type='bandpass'; brf.frequency.setValueAtTime(e.f*2,when); brf.frequency.linearRampToValueAtTime(e.f*3.6,when+up); brf.frequency.linearRampToValueAtTime(e.f*1.8,when+e.d); brf.Q.value=1.3; brg.gain.value=.5*(e.br===undefined?1:e.br);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+up*.8); g.gain.setValueAtTime(e.v*.94,when+Math.max(up,e.d-dn)); g.gain.linearRampToValueAtTime(.0001,when+e.d+.12);
    o1.connect(mix); o2.connect(o2g); o2g.connect(mix); o3.connect(og3); og3.connect(mix); mix.connect(f1); f1.connect(lpf); mix.connect(f2); f2.connect(f2g); f2g.connect(lpf); br.connect(brf); brf.connect(brg); brg.connect(lpf); lpf.connect(g);
    [o1,o2,o3,vb].forEach(function(o){ o.start(when); o.stop(when+e.d+.2); }); br.start(when,(e.t*2.7)%2); br.stop(when+e.d+.2); return;
  }
  if(e.w==='lu'){
    /* 「噜」：低低的一声，喉咙里一秒二十来下地抖 */
    var lo1=ac.createOscillator(), lam=ac.createOscillator(), lamg=ac.createGain(), lg3=ac.createGain(), llp=ac.createBiquadFilter(), ln2=ac.createBufferSource(), lnf=ac.createBiquadFilter(), lng=ac.createGain();
    lo1.type='sawtooth'; lo1.frequency.setValueAtTime(e.f*1.12,when); lo1.frequency.exponentialRampToValueAtTime(e.f*.84,when+e.d); lam.type='sine'; lam.frequency.setValueAtTime(25,when); lam.frequency.linearRampToValueAtTime(15,when+e.d); lamg.gain.value=.46; lg3.gain.value=.54; lam.connect(lamg); lamg.connect(lg3.gain);
    llp.type='lowpass'; llp.frequency.value=e.f*4.2; llp.Q.value=1.4; ln2.buffer=noiseBuf(ac); ln2.loop=true; lnf.type='bandpass'; lnf.frequency.value=e.f*4; lnf.Q.value=1.1; lng.gain.value=.5;
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+e.d*.22); g.gain.linearRampToValueAtTime(.0001,when+e.d);
    lo1.connect(llp); ln2.connect(lnf); lnf.connect(lng); lng.connect(llp); llp.connect(lg3); lg3.connect(g); [lo1,lam].forEach(function(o){ o.start(when); o.stop(when+e.d+.05); }); ln2.start(when,(e.t*1.9)%2); ln2.stop(when+e.d+.05); return;
  }
  if(e.w==='stomp'){
    /* 一条大腿踩下来：低音往下一沉，带一片闷闷的雪 */
    var so=ac.createOscillator(), sn2=ac.createBufferSource(), sf2=ac.createBiquadFilter(), sg2=ac.createGain(); so.type='sine'; so.frequency.setValueAtTime(e.f*2.3,when); so.frequency.exponentialRampToValueAtTime(e.f,when+.12);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.008); g.gain.exponentialRampToValueAtTime(.0001,when+e.d); so.connect(g); so.start(when); so.stop(when+e.d+.05);
    sn2.buffer=noiseBuf(ac); sf2.type='lowpass'; sf2.frequency.setValueAtTime(1500,when); sf2.frequency.exponentialRampToValueAtTime(180,when+.4); sg2.gain.value=0; sg2.gain.setValueAtTime(.0001,when); sg2.gain.linearRampToValueAtTime(e.v*.8,when+.006); sg2.gain.exponentialRampToValueAtTime(.0001,when+.45); sn2.connect(sf2); sf2.connect(sg2); sg2.connect(dest); sn2.start(when,(e.t*1.7)%1.5); sn2.stop(when+.5); return;
  }
  if(e.w==='sand'){
    /* 字散成一粒一粒：细细的沙沙声，一阵密一阵疏 */
    var sdn=ac.createBufferSource(), sdf=ac.createBiquadFilter(), sda=ac.createGain(), sdo=ac.createOscillator(), sdg=ac.createGain(); sdn.buffer=noiseBuf(ac); sdn.loop=true; sdf.type='highpass'; sdf.frequency.value=4200; sda.gain.value=.6; sdo.type='sine'; sdo.frequency.value=9+3*Math.sin(e.t); sdg.gain.value=.38; sdo.connect(sdg); sdg.connect(sda.gain);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+Math.min(.5,e.d*.25)); g.gain.setValueAtTime(e.v,when+e.d*.55); g.gain.linearRampToValueAtTime(.0001,when+e.d); sdn.connect(sdf); sdf.connect(sda); sda.connect(g); sdn.start(when,(e.t*2.1)%2); sdn.stop(when+e.d+.05); sdo.start(when); sdo.stop(when+e.d+.05); return;
  }
  if(e.w==='baa'){
    /* 羊 */
    var ba=ac.createOscillator(), bm=ac.createOscillator(), bmg=ac.createGain(), bbp=ac.createBiquadFilter(), bag=ac.createGain(); ba.type='sawtooth'; ba.frequency.setValueAtTime(e.f*1.04,when); ba.frequency.linearRampToValueAtTime(e.f*.93,when+e.d); bm.type='sine'; bm.frequency.value=11.5; bmg.gain.value=.4; bag.gain.value=.6; bm.connect(bmg); bmg.connect(bag.gain); bbp.type='bandpass'; bbp.frequency.value=e.f*3.1; bbp.Q.value=1.6;
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.05); g.gain.setValueAtTime(e.v*.8,when+e.d*.7); g.gain.linearRampToValueAtTime(.0001,when+e.d); ba.connect(bbp); bbp.connect(bag); bag.connect(g); [ba,bm].forEach(function(o){ o.start(when); o.stop(when+e.d+.05); }); return;
  }
  if(e.w==='buzz'){
    /* 蜜蜂：两根锯齿波错开一点，嗡嗡地一抖一抖，过一道带通 */
    var b1=ac.createOscillator(), b2=ac.createOscillator(), bb=ac.createBiquadFilter(), am=ac.createOscillator(), amg=ac.createGain();
    b1.type='sawtooth'; b2.type='sawtooth'; b1.frequency.value=e.f; b2.frequency.value=e.f*1.012;
    bb.type='bandpass'; bb.frequency.value=e.f*4; bb.Q.value=1.2;
    am.frequency.value=23; amg.gain.value=e.v*.45;
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.08);
    g.gain.setValueAtTime(e.v,when+Math.max(.09,e.d-.1)); g.gain.linearRampToValueAtTime(.0001,when+e.d);
    am.connect(amg); amg.connect(g.gain);
    b1.connect(bb); b2.connect(bb); bb.connect(g);
    [b1,b2,am].forEach(function(o){ o.start(when); o.stop(when+e.d+.05); });
    return;
  }
  if(e.w==='tone'){
    /* 忙音：一个干干净净的正弦，响多久就多久，两头收 12 毫秒，不会咔哒一下 */
    var to=ac.createOscillator(); to.type='sine'; to.frequency.value=e.f;
    g.gain.setValueAtTime(0,when); g.gain.linearRampToValueAtTime(e.v,when+.012);
    g.gain.setValueAtTime(e.v,when+e.d-.012); g.gain.linearRampToValueAtTime(0,when+e.d);
    to.connect(g); to.start(when); to.stop(when+e.d+.03); return;
  }
  if(e.w==='glass'){
    /* 玻璃：Clawd 的嗓子。基音为主，二倍、三倍音很轻；起音很快，像泡泡破的一下，后头慢慢收，带一点颤 */
    var ga=ac.createOscillator(), gb=ac.createOscillator(), gc=ac.createOscillator(), gbg=ac.createGain(), gcg=ac.createGain(), gv=ac.createOscillator(), gvg=ac.createGain();
    ga.type='sine'; gb.type='sine'; gc.type='sine'; ga.frequency.value=e.f; gb.frequency.value=e.f*2.002; gc.frequency.value=e.f*3.01;
    gbg.gain.value=.22; gcg.gain.value=.07;
    gv.frequency.value=5.2; gvg.gain.setValueAtTime(0,when); gvg.gain.linearRampToValueAtTime(e.f*.004,when+Math.min(.5,e.d*.6));
    gv.connect(gvg); gvg.connect(ga.frequency); gvg.connect(gb.frequency);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.012);
    g.gain.exponentialRampToValueAtTime(e.v*.45,when+.18); g.gain.exponentialRampToValueAtTime(.0001,when+e.d+.5);
    ga.connect(g); gb.connect(gbg); gbg.connect(g); gc.connect(gcg); gcg.connect(g);
    [ga,gb,gc,gv].forEach(function(x){ x.start(when); x.stop(when+e.d+.6); });
    return;
  }
  if(e.w==='wood'){
    /* 木鱼似的「嗒」：一个很短的正弦，起音先高一点掉下来，带一下带通的「咔」（法拉达拿腿敲墙） */
    var wo=ac.createOscillator(); wo.type='sine';
    wo.frequency.setValueAtTime(e.f*1.5,when); wo.frequency.exponentialRampToValueAtTime(e.f,when+.012);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.002); g.gain.exponentialRampToValueAtTime(.0001,when+Math.max(.06,e.d));
    wo.connect(g); wo.start(when); wo.stop(when+e.d+.05);
    var wn=ac.createBufferSource(), wb=ac.createBiquadFilter(), wg=ac.createGain();
    wn.buffer=noiseBuf(ac); wb.type='bandpass'; wb.frequency.value=Math.min(12000,e.f*2.2); wb.Q.value=4;
    wg.gain.value=0; wg.gain.setValueAtTime(.0001,when); wg.gain.linearRampToValueAtTime(e.v*.8,when+.002); wg.gain.exponentialRampToValueAtTime(.0001,when+.04);
    wn.connect(wb); wb.connect(wg); wg.connect(dest); wn.start(when,(e.t*3.3)%2); wn.stop(when+.06);
    return;
  }
  if(e.w==='honk'){
    /* 鹅叫：锯齿波加方波，过一道带通（鼻音），音先往上挑一点再往下掉 */
    var k1=ac.createOscillator(), k2=ac.createOscillator(), kb=ac.createBiquadFilter(), kl=ac.createBiquadFilter();
    k1.type='sawtooth'; k2.type='square';
    [[k1,1],[k2,1.01]].forEach(function(q){ q[0].frequency.setValueAtTime(e.f*q[1]*.92,when); q[0].frequency.linearRampToValueAtTime(e.f*q[1]*1.06,when+e.d*.3); q[0].frequency.linearRampToValueAtTime(e.f*q[1]*.8,when+e.d); });
    kb.type='bandpass'; kb.frequency.value=1250; kb.Q.value=2.2; kl.type='lowpass'; kl.frequency.value=3200;
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.02); g.gain.setValueAtTime(e.v*.8,when+e.d*.6); g.gain.exponentialRampToValueAtTime(.0001,when+e.d+.04);
    k1.connect(kb); k2.connect(kb); kb.connect(kl); kl.connect(g);
    k1.start(when); k2.start(when); k1.stop(when+e.d+.08); k2.stop(when+e.d+.08);
    return;
  }
  if(e.w==='iron'){
    /* 铁：炉子替她说话。几个不成倍数的音叠着，过一道低通，闷闷的，像敲在一口铁箱子上 */
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.008); g.gain.exponentialRampToValueAtTime(e.v*.35,when+.25); g.gain.exponentialRampToValueAtTime(.0001,when+e.d+.3);
    var il=ac.createBiquadFilter(); il.type='lowpass'; il.frequency.value=Math.min(6000,e.f*6); il.connect(g);
    [[1,.7],[2.42,.3],[3.93,.16],[5.4,.08]].forEach(function(h){ var o=ac.createOscillator(), hg=ac.createGain(); o.type=h[0]===1?'triangle':'sine'; o.frequency.value=e.f*h[0]; hg.gain.value=h[1]; o.connect(hg); hg.connect(il); o.start(when); o.stop(when+e.d+.35); });
    return;
  }
  if(e.w==='harp'){
    /* 竖琴：三角波拨一下，亮一下就慢慢收（比筝软，尾巴长一点） */
    var hp1=ac.createOscillator(), hp2=ac.createOscillator(), hpl=ac.createBiquadFilter(), hp2g=ac.createGain();
    hp1.type='triangle'; hp2.type='sine'; hp2.frequency.value=e.f*2; hp2g.gain.value=.18; hp1.frequency.value=e.f;
    hpl.type='lowpass'; hpl.Q.value=.5; hpl.frequency.setValueAtTime(Math.min(14000,e.f*6),when); hpl.frequency.exponentialRampToValueAtTime(Math.max(200,e.f*1.8),when+.6);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.004);
    g.gain.exponentialRampToValueAtTime(e.v*.4,when+.3); g.gain.exponentialRampToValueAtTime(.0001,when+e.d+.4);
    hp1.connect(hpl); hp2.connect(hp2g); hp2g.connect(hpl); hpl.connect(g);
    hp1.start(when); hp2.start(when); hp1.stop(when+e.d+.5); hp2.stop(when+e.d+.5);
    return;
  }
  if(e.w==='rain'){
    /* 雨：一大片沙沙的噪声，过一道带通再过一道低通，慢慢起、慢慢收 */
    var rn2=ac.createBufferSource(), rbp=ac.createBiquadFilter(), rlp=ac.createBiquadFilter();
    rn2.buffer=noiseBuf(ac); rn2.loop=true; rbp.type='bandpass'; rbp.frequency.value=e.f; rbp.Q.value=.45;
    rlp.type='lowpass'; rlp.frequency.value=Math.min(16000,e.f*3.2);
    var ra=Math.min(1.0,e.d*.25);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+ra);
    g.gain.setValueAtTime(e.v,when+Math.max(ra,e.d-ra)); g.gain.linearRampToValueAtTime(.0001,when+e.d);
    rn2.connect(rbp); rbp.connect(rlp); rlp.connect(g); rn2.start(when,(e.t*1.9)%2); rn2.stop(when+e.d+.05);
    return;
  }
  if(e.w==='fiddle'){
    /* 小提琴：两根锯齿波稍稍错开，起音快一点但不冲，后头带颤音，过低通 */
    var f1=ac.createOscillator(), f2=ac.createOscillator(), flp=ac.createBiquadFilter(), fv=ac.createOscillator(), fvg=ac.createGain(), f2g=ac.createGain();
    f1.type='sawtooth'; f2.type='sawtooth'; f1.frequency.value=e.f; f2.frequency.value=e.f*1.0035; f2g.gain.value=.5;
    fv.frequency.value=5.6; fvg.gain.setValueAtTime(0,when); fvg.gain.linearRampToValueAtTime(e.f*.006,when+Math.min(.45,e.d*.5));
    fv.connect(fvg); fvg.connect(f1.frequency); fvg.connect(f2.frequency);
    flp.type='lowpass'; flp.frequency.value=Math.min(9000,e.f*4.2); flp.Q.value=.8;
    var fa=Math.min(.08,e.d*.3);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+fa);
    g.gain.setValueAtTime(e.v*.85,when+Math.max(fa+.01,e.d-.08)); g.gain.exponentialRampToValueAtTime(.0001,when+e.d+.2);
    f1.connect(flp); f2.connect(f2g); f2g.connect(flp); flp.connect(g);
    [f1,f2,fv].forEach(function(o){ o.start(when); o.stop(when+e.d+.25); });
    return;
  }
  if(e.w==='horn'){
    /* 号角：锯齿波加一点方波，过一道低通，起音先低一点再滑上去，开口那一下亮 */
    var h1=ac.createOscillator(), h2=ac.createOscillator(), hl=ac.createBiquadFilter(), h2g=ac.createGain();
    h1.type='sawtooth'; h2.type='square'; h2g.gain.value=.3;
    h1.frequency.setValueAtTime(e.f*.95,when); h1.frequency.exponentialRampToValueAtTime(e.f,when+.06);
    h2.frequency.setValueAtTime(e.f*.95*1.003,when); h2.frequency.exponentialRampToValueAtTime(e.f*1.003,when+.06);
    hl.type='lowpass'; hl.Q.value=1.1;
    hl.frequency.setValueAtTime(Math.min(16000,e.f*1.4),when); hl.frequency.linearRampToValueAtTime(Math.min(16000,e.f*5),when+.07);
    hl.frequency.exponentialRampToValueAtTime(Math.min(16000,e.f*2.4),when+Math.max(.12,e.d));
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.045);
    g.gain.setValueAtTime(e.v*.85,when+Math.max(.06,e.d-.08)); g.gain.exponentialRampToValueAtTime(.0001,when+e.d+.14);
    h1.connect(hl); h2.connect(h2g); h2g.connect(hl); hl.connect(g);
    h1.start(when); h2.start(when); h1.stop(when+e.d+.2); h2.stop(when+e.d+.2);
    return;
  }
  if(e.w==='vielle'){
    /* 一把手摇弦琴似的长音：两根锯齿波稍稍错开一点，慢慢起，带一点颤，过低通 */
    var v1=ac.createOscillator(), v2=ac.createOscillator(), vl=ac.createBiquadFilter(), vlf=ac.createOscillator(), vg=ac.createGain();
    v1.type='sawtooth'; v2.type='sawtooth'; v1.frequency.value=e.f; v2.frequency.value=e.f*1.004;
    vlf.frequency.value=4.8; vg.gain.value=e.f*.003; vlf.connect(vg); vg.connect(v1.frequency); vg.connect(v2.frequency);
    vl.type='lowpass'; vl.frequency.value=Math.min(3200,e.f*3.4); vl.Q.value=.7;
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+Math.min(.8,e.d*.25));
    g.gain.setValueAtTime(e.v,when+e.d*.75); g.gain.linearRampToValueAtTime(.0001,when+e.d);
    v1.connect(vl); v2.connect(vl); vl.connect(g);
    [v1,v2,vlf].forEach(function(o){ o.start(when); o.stop(when+e.d+.05); });
    return;
  }
  if(e.w==='gu'){
    /* 鼓：一个往下掉的低音，带一下皮面的噗 */
    var go=ac.createOscillator(); go.type='sine';
    go.frequency.setValueAtTime(e.f*2.2,when); go.frequency.exponentialRampToValueAtTime(e.f,when+.06);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.005); g.gain.exponentialRampToValueAtTime(.0001,when+e.d);
    go.connect(g); go.start(when); go.stop(when+e.d+.05);
    var gn=ac.createBufferSource(), gf=ac.createBiquadFilter(), gg=ac.createGain();
    gn.buffer=noiseBuf(ac); gf.type='lowpass'; gf.frequency.value=900;
    gg.gain.value=0; gg.gain.setValueAtTime(.0001,when); gg.gain.linearRampToValueAtTime(e.v*.45,when+.003); gg.gain.exponentialRampToValueAtTime(.0001,when+.09);
    gn.connect(gf); gf.connect(gg); gg.connect(dest); gn.start(when,(e.t*1.7)%2); gn.stop(when+.12);
    return;
  }
  if(e.w==='nao'){
    /* 铙：几个不成倍数的音叠在一起，嗡的一声，慢慢散 */
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.003); g.gain.exponentialRampToValueAtTime(.0001,when+e.d);
    [[1,.5],[1.48,.35],[2.13,.25],[2.69,.18],[3.37,.12]].forEach(function(h){
      var o=ac.createOscillator(), hg=ac.createGain(); o.type='sine'; o.frequency.value=e.f*h[0]; hg.gain.value=h[1];
      o.connect(hg); hg.connect(g); o.start(when); o.stop(when+e.d+.05);
    });
    var nn=ac.createBufferSource(), nf2=ac.createBiquadFilter(), ng=ac.createGain();
    nn.buffer=noiseBuf(ac); nn.loop=true; nf2.type='bandpass'; nf2.frequency.value=Math.min(12000,e.f*4); nf2.Q.value=.8;
    ng.gain.value=0; ng.gain.setValueAtTime(.0001,when); ng.gain.linearRampToValueAtTime(e.v*.6,when+.003); ng.gain.exponentialRampToValueAtTime(.0001,when+e.d*.6);
    nn.connect(nf2); nf2.connect(ng); ng.connect(dest); nn.start(when,(e.t*2.3)%2); nn.stop(when+e.d);
    return;
  }
  if(e.w==='rumble'){
    /* 雷：低低的一大片噪声，滚过去 */
    var rn=ac.createBufferSource(), rf=ac.createBiquadFilter();
    rn.buffer=noiseBuf(ac); rn.loop=true; rf.type='lowpass';
    rf.frequency.setValueAtTime(e.f,when); rf.frequency.exponentialRampToValueAtTime(Math.max(40,e.f*.4),when+e.d);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.05); g.gain.setValueAtTime(e.v,when+.3);
    g.gain.exponentialRampToValueAtTime(.0001,when+e.d);
    rn.connect(rf); rf.connect(g); rn.start(when,(e.t*1.3)%2); rn.stop(when+e.d+.05);
    return;
  }
  if(e.w==='crack'){
    /* 静电：一下极短的噼 */
    var cn=ac.createBufferSource(), cf=ac.createBiquadFilter();
    cn.buffer=noiseBuf(ac); cf.type='highpass'; cf.frequency.value=2500;
    /* 先从几乎没声开始，三毫秒升上去：直接从 e.v 起，第一下会带着增益节点本来的 1 冒一个尖 */
    g.gain.value=0; g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.003); g.gain.exponentialRampToValueAtTime(.0001,when+e.d);
    cn.connect(cf); cf.connect(g); cn.start(when,(e.t*5.1)%2); cn.stop(when+e.d+.02);
    return;
  }
  if(e.w==='cicada'){
    /* 知了：很高的一窄条噪声，一秒钟抖几十下 */
    var kn=ac.createBufferSource(), kf=ac.createBiquadFilter(), am=ac.createGain(), lfo=ac.createOscillator(), lg=ac.createGain();
    kn.buffer=noiseBuf(ac); kn.loop=true; kf.type='bandpass'; kf.frequency.value=Math.min(12000,e.f); kf.Q.value=6;
    lfo.type='square'; lfo.frequency.value=e.s; lg.gain.value=.5; am.gain.value=.5; lfo.connect(lg); lg.connect(am.gain);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+Math.min(1.2,e.d*.3));
    g.gain.setValueAtTime(e.v,when+e.d*.75); g.gain.linearRampToValueAtTime(.0001,when+e.d);
    kn.connect(kf); kf.connect(am); am.connect(g); kn.start(when,(e.t*3.3)%2); kn.stop(when+e.d+.05); lfo.start(when); lfo.stop(when+e.d+.05);
    return;
  }
  if(e.w==='di'){
    /* 曲笛：比箫亮——基音以外，二、三倍音重一点，再垫一路很轻的锯齿波过带通，当笛膜那一点「嗡」；起音快一点，后头带颤；
       一口气声从头跟到尾（气声那一路先压成 0，跟「箫」那一条一个道理） */
    var d1=ac.createOscillator(), d2=ac.createOscillator(), d3=ac.createOscillator(), dz=ac.createOscillator(),
        dg2=ac.createGain(), dg3=ac.createGain(), dgz=ac.createGain(), dbz=ac.createBiquadFilter(), dv=ac.createOscillator(), dvg=ac.createGain();
    d1.type='sine'; d2.type='sine'; d3.type='sine'; dz.type='sawtooth';
    [[d1,1],[d2,2],[d3,3],[dz,1]].forEach(function(q){ q[0].frequency.setValueAtTime(e.f*q[1]*.985,when); q[0].frequency.exponentialRampToValueAtTime(e.f*q[1],when+.06); });
    dg2.gain.value=.24; dg3.gain.value=.1; dgz.gain.value=.05;
    dbz.type='bandpass'; dbz.frequency.value=Math.min(12000,e.f*3); dbz.Q.value=2.5;
    dv.frequency.value=5.4; dvg.gain.setValueAtTime(0,when); dvg.gain.linearRampToValueAtTime(e.f*.006,when+Math.min(.5,e.d*.5));
    dv.connect(dvg); [d1,d2,d3,dz].forEach(function(o){ dvg.connect(o.frequency); });
    var dat=Math.min(.07,e.d*.3);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+dat);
    g.gain.setValueAtTime(e.v*.85,when+Math.max(dat+.01,e.d-.12)); g.gain.exponentialRampToValueAtTime(.0001,when+e.d+.25);
    d1.connect(g); d2.connect(dg2); dg2.connect(g); d3.connect(dg3); dg3.connect(g); dz.connect(dbz); dbz.connect(dgz); dgz.connect(g);
    var dnb=ac.createBufferSource(), dnf=ac.createBiquadFilter(), dng=ac.createGain();
    dnb.buffer=noiseBuf(ac); dnb.loop=true; dnf.type='bandpass'; dnf.frequency.value=Math.min(12000,e.f*2); dnf.Q.value=1.2;
    dng.gain.value=0; dng.gain.setValueAtTime(.0001,when); dng.gain.linearRampToValueAtTime(e.v*.22,when+.04);
    dng.gain.exponentialRampToValueAtTime(e.v*.05,when+.25); dng.gain.setValueAtTime(e.v*.05,when+Math.max(.26,e.d-.1));
    dng.gain.exponentialRampToValueAtTime(.0001,when+e.d+.2);
    dnb.connect(dnf); dnf.connect(dng); dng.connect(dest);
    [d1,d2,d3,dz,dv].forEach(function(o){ o.start(when); o.stop(when+e.d+.3); }); dnb.start(when,(e.t*3.1)%2); dnb.stop(when+e.d+.3);
    return;
  }
  if(e.w==='xiao'){
    /* 箫：几个正弦波凑的，基音为主，二、三倍音很轻；起音慢，先低一点点再滑到音上；
       后头带一点颤，一口气声从头跟到尾，起音那一下重一点 */
    var xo=ac.createOscillator(), x2=ac.createOscillator(), x3=ac.createOscillator(), xg2=ac.createGain(), xg3=ac.createGain(),
        xv=ac.createOscillator(), xvg=ac.createGain();
    xo.type='sine'; x2.type='sine'; x3.type='sine';
    [[xo,1],[x2,2],[x3,3]].forEach(function(q){
      q[0].frequency.setValueAtTime(e.f*q[1]*.982,when); q[0].frequency.exponentialRampToValueAtTime(e.f*q[1],when+.13);
    });
    xg2.gain.value=.08; xg3.gain.value=.03;
    xv.frequency.value=4.6; xvg.gain.setValueAtTime(0,when); xvg.gain.linearRampToValueAtTime(e.f*.005,when+Math.min(.7,e.d*.55));
    xv.connect(xvg); xvg.connect(xo.frequency); xvg.connect(x2.frequency);
    var att=Math.min(.18,e.d*.3);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+att);
    g.gain.setValueAtTime(e.v*.9,when+Math.max(att+.01,e.d-.25)); g.gain.exponentialRampToValueAtTime(.0001,when+e.d+.3);
    xo.connect(g); x2.connect(xg2); xg2.connect(g); x3.connect(xg3); xg3.connect(g);
    var xb=ac.createBufferSource(), xf=ac.createBiquadFilter(), xbg=ac.createGain();
    xb.buffer=noiseBuf(ac); xb.loop=true; xf.type='bandpass'; xf.frequency.value=e.f*1.5; xf.Q.value=1.3;
    /* 气声那一路先压成 0：增益节点本来是 1，开头那一格要是赶在 setValueAtTime 前头，会带着整格的噪声冒一个尖（跟「静电」那一条一个毛病） */
    xbg.gain.value=0; xbg.gain.setValueAtTime(.0001,when); xbg.gain.linearRampToValueAtTime(e.v*.32,when+.06);
    xbg.gain.exponentialRampToValueAtTime(e.v*.09,when+.35); xbg.gain.setValueAtTime(e.v*.09,when+Math.max(.36,e.d-.2));
    xbg.gain.exponentialRampToValueAtTime(.0001,when+e.d+.3);
    xb.connect(xf); xf.connect(xbg); xbg.connect(dest);
    [xo,x2,x3,xv].forEach(function(x){ x.start(when); x.stop(when+e.d+.4); });
    xb.start(when,(e.t*3.7)%2); xb.stop(when+e.d+.4);
    return;
  }
  if(e.w==='zheng'){
    /* 筝：一根弦拨一下，亮一下就收 */
    var z1=ac.createOscillator(), z2=ac.createOscillator(), lp=ac.createBiquadFilter(), zg=ac.createGain();
    z1.type='triangle'; z2.type='sawtooth'; zg.gain.value=.14;
    z1.frequency.setValueAtTime(e.f*1.008,when); z1.frequency.exponentialRampToValueAtTime(e.f,when+.07);
    z2.frequency.setValueAtTime(e.f,when);
    lp.type='lowpass'; lp.Q.value=.7;
    lp.frequency.setValueAtTime(Math.min(16000,e.f*7),when); lp.frequency.exponentialRampToValueAtTime(e.f*1.6,when+.5);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.006);
    g.gain.exponentialRampToValueAtTime(e.v*.35,when+.25); g.gain.exponentialRampToValueAtTime(.0001,when+e.d);
    z1.connect(lp); z2.connect(zg); zg.connect(lp); lp.connect(g);
    z1.start(when); z2.start(when); z1.stop(when+e.d+.05); z2.stop(when+e.d+.05);
    return;
  }
  if(e.w==='clap'){
    /* 拍手：一下噪声，过一道带通；开头三下极短的噼啪叠在一起，像好几只手一起拍 */
    var pn=ac.createBufferSource(), pb=ac.createBiquadFilter(), ph=ac.createBiquadFilter();
    pn.buffer=noiseBuf(ac); pn.loop=true; pb.type='bandpass'; pb.frequency.value=1300; pb.Q.value=.9;
    ph.type='highpass'; ph.frequency.value=500;
    g.gain.value=0; g.gain.setValueAtTime(.0001,when);
    [0,.011,.022].forEach(function(dt,i){ g.gain.linearRampToValueAtTime(e.v*(i===2?1:.7),when+dt+.002); g.gain.exponentialRampToValueAtTime(e.v*.25,when+dt+.009); });
    g.gain.exponentialRampToValueAtTime(.0001,when+e.d);
    pn.connect(pb); pb.connect(ph); ph.connect(g); pn.start(when,(e.t*3.1)%2); pn.stop(when+e.d+.05);
    return;
  }
  if(e.w==='swish'){
    var sn=ac.createBufferSource(), nf=ac.createBiquadFilter();
    sn.buffer=noiseBuf(ac); nf.type='bandpass'; nf.Q.value=.9;
    nf.frequency.setValueAtTime(Math.min(16000,e.f),when); nf.frequency.exponentialRampToValueAtTime(Math.min(16000,e.f*e.s),when+e.d);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+e.d*.3);
    g.gain.exponentialRampToValueAtTime(.0001,when+e.d);
    sn.loop=true; sn.connect(nf); nf.connect(g); sn.start(when,(e.t*2.9)%2); sn.stop(when+e.d+.02);
    return;
  }
  if(e.w==='hu'){
    /* 京胡：两根锯齿波稍稍错开，起音先低一点滑上去，过一道带通，亮、尖、带一点鼻音；后头颤得快一点 */
    var j1=ac.createOscillator(), j2=ac.createOscillator(), jb=ac.createBiquadFilter(), jl=ac.createBiquadFilter(), jv=ac.createOscillator(), jvg=ac.createGain(), j2g=ac.createGain();
    j1.type='sawtooth'; j2.type='sawtooth'; j2g.gain.value=.55;
    [[j1,1],[j2,1.004]].forEach(function(q){ q[0].frequency.setValueAtTime(e.f*q[1]*.983,when); q[0].frequency.exponentialRampToValueAtTime(e.f*q[1],when+.05); });
    jv.frequency.value=6.2; jvg.gain.setValueAtTime(0,when); jvg.gain.linearRampToValueAtTime(e.f*.007,when+Math.min(.3,e.d*.5));
    jv.connect(jvg); jvg.connect(j1.frequency); jvg.connect(j2.frequency);
    jb.type='peaking'; jb.frequency.value=Math.min(9000,Math.max(1200,e.f*2.4)); jb.Q.value=1.4; jb.gain.value=7;
    jl.type='lowpass'; jl.frequency.value=Math.min(12000,e.f*6); jl.Q.value=.6;
    var ja=Math.min(.035,e.d*.25);
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+ja);
    g.gain.setValueAtTime(e.v*.8,when+Math.max(ja+.01,e.d-.06)); g.gain.exponentialRampToValueAtTime(.0001,when+e.d+.14);
    j1.connect(jb); j2.connect(j2g); j2g.connect(jb); jb.connect(jl); jl.connect(g);
    [j1,j2,jv].forEach(function(o){ o.start(when); o.stop(when+e.d+.2); });
    return;
  }
  if(e.w==='luo'||e.w==='xluo'){
    /* 锣：大锣一敲音往下掉，嗡得长；小锣一敲音往上挑，短而亮。几个不成倍数的音叠着，开头带一下金属的嚓 */
    var big=e.w==='luo', dd=e.d;
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.004); g.gain.exponentialRampToValueAtTime(.0001,when+dd);
    (big?[[1,.6],[1.47,.4],[2.09,.28],[2.76,.16],[3.52,.1]]:[[1,.7],[2.32,.3],[3.86,.14]]).forEach(function(h){
      var o=ac.createOscillator(), hg=ac.createGain(); o.type='sine';
      o.frequency.setValueAtTime(e.f*h[0]*(big?1.05:.97),when);
      o.frequency.exponentialRampToValueAtTime(e.f*h[0]*(big?.93:1.05),when+(big?Math.min(.9,dd*.6):.16));
      hg.gain.value=h[1]; o.connect(hg); hg.connect(g); o.start(when); o.stop(when+dd+.05);
    });
    var ln=ac.createBufferSource(), lf=ac.createBiquadFilter(), lg2=ac.createGain();
    ln.buffer=noiseBuf(ac); lf.type='bandpass'; lf.frequency.value=Math.min(12000,e.f*(big?5:4)); lf.Q.value=1.2;
    lg2.gain.value=0; lg2.gain.setValueAtTime(.0001,when); lg2.gain.linearRampToValueAtTime(e.v*(big?.5:.35),when+.003); lg2.gain.exponentialRampToValueAtTime(.0001,when+(big?.35:.12));
    ln.connect(lf); lf.connect(lg2); lg2.connect(dest); ln.start(when,(e.t*4.1)%2); ln.stop(when+.4);
    return;
  }
  if(e.w==='pad'){
    g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+e.d*.4);
    g.gain.exponentialRampToValueAtTime(.0001,when+e.d);
    [[1,1],[2,.3]].forEach(function(h){
      var o=ac.createOscillator(), hg=ac.createGain();
      o.type='sine'; o.frequency.value=e.f*h[0]; hg.gain.value=h[1];
      o.connect(hg); hg.connect(g); o.start(when); o.stop(when+e.d+.05);
    });
    return;
  }
  g.gain.setValueAtTime(.0001,when); g.gain.linearRampToValueAtTime(e.v,when+.004);
  g.gain.exponentialRampToValueAtTime(.0001,when+e.d);
  if(e.w==='bell'){
    [[1,1],[2.76,.22],[5.4,.06]].forEach(function(h){
      var o=ac.createOscillator(), hg=ac.createGain();
      o.type='sine'; o.frequency.value=e.f*h[0]; hg.gain.value=h[1];
      o.connect(hg); hg.connect(g); o.start(when); o.stop(when+e.d+.05);
    });
  } else {
    var ob=ac.createOscillator(); ob.type=e.w==='sine'?'sine':'triangle';
    ob.frequency.setValueAtTime(e.f,when);
    if(e.s!==1) ob.frequency.exponentialRampToValueAtTime(e.f*e.s,when+e.d);
    ob.connect(g); ob.start(when); ob.stop(when+e.d+.05);
  }
}
/* 画面走自己的钟（performance.now），声音跟着画面走。
   iPhone 锁屏、来电、别的 App 出声的时候，声音那台钟（AudioContext）会停；
   声音停了画面照走；声音那台钟恢复以后，从画面走到的地方接着响 */
var AC=null, master=null, pumpId=null, audioT0=0, audioF0=0, nextIdx=0, lastTry=0;
function audioNow(){ return audioF0+(AC.currentTime-audioT0); }
function resumeAC(){ try{ var pr=AC.resume(); if(pr&&pr.catch) pr.catch(function(){}); }catch(e){} }
function pump(){
  if(!master) return;
  var horizon=audioNow()+.35;
  while(nextIdx<EVENTS.length&&EVENTS[nextIdx].t<horizon){
    var e=EVENTS[nextIdx++];
    if(e.t>=audioF0-.01) synth(AC,master,e,Math.max(AC.currentTime,audioT0+(e.t-audioF0)));
  }
}
function audioStart(t){
  if(!soundOn) return;
  try{
    if(!AC){ var Ctor=window.AudioContext||window.webkitAudioContext; if(!Ctor) return; AC=new Ctor(); }
    if(AC.state!=='running') resumeAC();
    audioStop();
    master=AC.createGain(); master.gain.value=3.2; master.connect(AC.destination);
    audioF0=t; audioT0=AC.currentTime+.06;
    nextIdx=0; while(nextIdx<EVENTS.length&&EVENTS[nextIdx].t<t) nextIdx++;
    pump(); pumpId=setInterval(pump,80);
  }catch(err){ master=null; }
}
/* 每一格都看一眼：声音那台钟停着就隔一秒叫它一次；它走了，但跟画面差出去 0.3 秒以上，就从画面这一秒重新接上 */
function audioFollow(){
  if(!soundOn||!AC) return;
  var n=performance.now();
  if(AC.state!=='running'){ if(n-lastTry>1000){ lastTry=n; resumeAC(); } return; }
  if(master&&Math.abs(audioNow()-cur)<=.3) return;
  if(n-lastTry>1000){ lastTry=n; audioStart(cur); }
}
/* 放片子的时候别让手机自己锁屏（iPhone 一分钟没碰就锁）；暂停、放完就放开 */
var wake=null;
function wakeOn(){
  try{
    if(!navigator.wakeLock||wake) return;
    navigator.wakeLock.request('screen').then(function(l){
      wake=l; l.addEventListener('release',function(){ if(wake===l) wake=null; });
      if(!playing) wakeOff();
    }).catch(function(){});
  }catch(e){}
}
function wakeOff(){ try{ if(wake){ var l=wake; wake=null; l.release(); } }catch(e){} }
function audioStop(){
  if(pumpId){clearInterval(pumpId);pumpId=null;}
  if(master){
    var m=master; master=null;
    try{ m.gain.setTargetAtTime(0,AC.currentTime,.03); setTimeout(function(){try{m.disconnect();}catch(e){}},400); }catch(e){}
  }
}
/* ---------- 播放器 ---------- */
var player=document.getElementById('player'), screenEl=document.getElementById('screen'),
    big=document.getElementById('big'), pp=document.getElementById('pp'), snd=document.getElementById('snd'),
    seek=document.getElementById('seek'), timeEl=document.getElementById('time'), chips=document.getElementById('chips');
var playing=false, cur=0, filmT0=0, perfT0=0, raf=0, soundOn=true, started=false, POSTER=POSTER_AT;
seek.max=Math.round(TOTAL*10);
function fmt(s){ s=Math.floor(s); return Math.floor(s/60)+':'+('0'+s%60).slice(-2); }
SCENES.forEach(function(sc){
  var b=document.createElement('button'); b.type='button';
  b.textContent=sc.chipText;
  b.addEventListener('click',function(){ go(sc.start); });
  sc.chip=b; chips.appendChild(b);
  /* 多跳 0.22 秒：落在这一句里面，点完它就亮着；画面上那句字幕也已经淡进来了，停着看得清 */
  sc.caps.forEach(function(c){ c.el.addEventListener('click',function(){ go(sc.start+c.t0+.22); }); });
});
function clock(){ return filmT0+Math.max(0,performance.now()-perfT0)/1000; }
var lastOn=null, lastChip=null;
function ui(){
  timeEl.textContent=fmt(cur)+' / '+fmt(TOTAL);
  seek.value=Math.round(cur*10);
  pp.textContent=playing?'暂停':'播放';
  var sc=sceneAt(cur), lt=cur-sc.start, on=null;
  if(started) sc.caps.forEach(function(c){ if(lt>=c.t0&&lt<c.t1) on=c.el; });
  if(on!==lastOn){ if(lastOn) lastOn.classList.remove('on'); if(on) on.classList.add('on'); lastOn=on; }
  var chip=started?sc.chip:null;
  if(chip!==lastChip){ if(lastChip) lastChip.classList.remove('on'); if(chip) chip.classList.add('on'); lastChip=chip; }
  player.classList.toggle('playing',playing);
  if(!playing){
    var end=cur>=TOTAL-.05;
    big.textContent=end?'↺ 再看一遍':'▶';
    big.classList.toggle('again',end);
    big.setAttribute('aria-label',end?'再看一遍':'播放');
  }
}
function tick(){
  if(!playing) return;
  cur=clock();
  if(cur>=TOTAL){ cur=TOTAL; render(cur); pause(); return; }
  render(cur); audioFollow(); ui();
  raf=requestAnimationFrame(tick);
}
function play(){
  if(cur>=TOTAL-.05) cur=0;
  started=true; playing=true;
  /* 声音提前 0.06 秒排好，画面也等这 0.06 秒，两边对齐 */
  filmT0=cur; perfT0=performance.now()+60;
  audioStart(cur); wakeOn();
  cancelAnimationFrame(raf); raf=requestAnimationFrame(tick);
  ui();
}
function pause(){
  if(playing) cur=Math.min(TOTAL,clock());
  playing=false; audioStop(); wakeOff(); cancelAnimationFrame(raf);
  ui();
}
function go(t){
  started=true;
  cur=Math.max(0,Math.min(TOTAL,t));
  if(playing){ audioStop(); filmT0=cur; perfT0=performance.now()+60; audioStart(cur); }
  render(cur); ui();
}
screenEl.addEventListener('click',function(){ playing?pause():play(); });
pp.addEventListener('click',function(){ playing?pause():play(); });
snd.addEventListener('click',function(){
  soundOn=!soundOn;
  snd.textContent=soundOn?'声音 开':'声音 关'; snd.setAttribute('aria-pressed',soundOn?'true':'false');
  if(playing){ cur=clock(); filmT0=cur; perfT0=performance.now()+60; if(soundOn) audioStart(cur); else audioStop(); }
});
seek.addEventListener('input',function(){ go(seek.value/10); });
document.addEventListener('visibilitychange',function(){ if(document.hidden&&playing) pause(); });

function fit(){
  var w=screenEl.clientWidth||360, dpr=Math.min(3,window.devicePixelRatio||1);
  setup(w*dpr);
  if(started) render(cur); else render(POSTER,true);
}
/* 不动的景（屋里、山谷、墙上那 7304 道）趁没播放的时候先画好，省得切场的时候顿一下 */
var warmId=0, WARM=[
  function(){ grains('呼',100,5.2,SANS,900); grains('噜',100,5.2,SANS,900); markCells(); },
  function(){ layer('roomM',REG.all[0],REG.all[1],REG.all[2],REG.all[3],1.25,roomMarked); },
  function(){ layer('roomMbed',REG.bed[0],REG.bed[1],REG.bed[2],REG.bed[3],2.05,roomMarked); },
  function(){ layer('room',REG.all[0],REG.all[1],REG.all[2],REG.all[3],1.25,roomStatic); },
  function(){ layer('valley',-60,-20,480,700,1.6,valleyStatic); }];
function warmUp(){
  clearTimeout(warmId); var i=0;
  (function next(){ if(i>=WARM.length) return; warmId=setTimeout(function(){ if(!playing){ try{ ctx=MAIN; A=0; WARM[i](); }catch(e){} A=1; ctx=MAIN; ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; i++; } next(); },playing?600:90); })();
}
window.addEventListener('resize',function(){ fit(); warmUp(); });
fit(); ui(); warmUp();

/* 导视频用的口子：给定宽度和第几秒，画出那一格；声音用同一个 synth 离线再放一遍 */
window.FILM={W:W,H:H,TOTAL:TOTAL,events:EVENTS,canvas:cv,synth:synth,
  setup:function(pxW){ setup(pxW); }, render:function(t){ render(t); }};
