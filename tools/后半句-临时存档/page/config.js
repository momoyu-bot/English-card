/* 场与场之间淡一下用的颜色；SEAMLESS 里的场接得上，不淡 */
var SEAM={wai:'#C98F4E', huang:'#9CC6DA', gu:'#EAF0F4', bushi:'#1A0F14', hulu:'#C6A0CC'}, SEAMLESS={}, VEIL='#12132A';
/* 各场的响度再各乘一个数：按场离线放一遍量，平常的地方压到差不多 0.015，喊的时候才大 */
var LEVELS={men:.9, qiao:1.15, wai:1.1, huang:1.15, gu:1.7, hou:1.5, yang:.95, bushi:1.15, zhan:.72, bei:1.0, hulu:.92};
var POSTER_AT=0;
/* 还没写到的场先垫一块底 */
SCENES.forEach(function(sc){ if(!DRAW[sc.id]) DRAW[sc.id]=function(lt){ veilAll('#2A2234',1); }; });
