/* 场与场之间淡一下用的颜色；SEAMLESS 里的场接得上，不淡 */
var SEAM={song:'#F6EFE6', suan:'#F6EFE6'}, SEAMLESS={}, VEIL='#1A1420';
/* 各场的响度再各乘一个数（buildEvents 里用）：OfflineAudioContext 22050 赫兹、总音量 3.2 离线放一遍按场量，
   对齐到《飞回来》那几场的 0.015 左右 */
var LEVELS={feng:1.42, you:1.6, waipo:1.56, tai:1.27, mei:1.44, song:1.88, suan:1.76, youxi:1.5};
/* 封面停在哪一秒：第五场全场定住那一下，五个红斗篷围着小黑，六只都在 */
var POSTER_AT=sceneStart('mei')+22.6;
/* 还没写到的场先垫一块底，写到了就是它自己的 */
SCENES.forEach(function(sc){ if(!DRAW[sc.id]) DRAW[sc.id]=function(lt){ veilAll('#2A2234',1); }; });
