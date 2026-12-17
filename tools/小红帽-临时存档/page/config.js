/* 场与场之间淡一下用的颜色；SEAMLESS 里的场接得上，不淡 */
var SEAM={}, SEAMLESS={}, VEIL='#1A1420';
/* 各场的响度再各乘一个数（buildEvents 里用） */
var LEVELS={test:1};
/* 封面停在哪一秒 */
var POSTER_AT=2;
/* 还没写到的场先垫一块底，写到了就是它自己的 */
SCENES.forEach(function(sc){ if(!DRAW[sc.id]) DRAW[sc.id]=function(lt){ veilAll('#2A2234',1); }; });
