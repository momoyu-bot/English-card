/* 封面：没按播放的时候停在这儿。六只都在，也没有门 */
function posterArt(){
  var t=1.35, P={}, O=O6(), ho={lit:1,eL:'open',eR:'open',lx:0,ly:0,chim:1}; TD.lit=1; CUR=SCENES[0];
  shot(214,322,.51,352); sceneW(t,'storm',ho,{wd:1.15,hz:800});
  var c=chimW(180,500,ho), wl=hp(180,500,ho,74,97), wr=hp(180,500,ho,162,97);
  huW(.62,0,1.6,c[0]-96,c[1]-104,{sz:196,to:[60,-40],c2:'#4E5A86',tail:1.05});
  act(t,'fox',[wl[0]-3,wl[1]+11],{cw:1.75,ch:4.4,sk:.1,eyes:'normal'}); act(t,'cat',[wr[0]-1,wr[1]+11],{cw:1.75,ch:4.4,sk:.1,eyes:'normal'});
  P.fen=[492,CLY+1]; P.hei=[462,CLY+1]; O.fen.sk=O.hei.sk=.3; O.fen.rot=O.hei.rot=-14; O.fen.bl=O.hei.bl=0; O.fen.r=O.hei.r=21; P.fen[0]=510; P.hei[0]=468;
  P.zi=[176,512]; O.zi.r=25; O.zi.rot=LOOK.up+12; O.zi.bl=0; stage(t,P,O); topHat(176,512-25,25,{ring:RING,sn:1}); suitcase(126,514,1.45);
  stormSnow(t,{n:150});
}
