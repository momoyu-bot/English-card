var SEAM={}, SEAMLESS={}, VEIL='#12132A';
var LEVELS={};
var POSTER_AT=30;
SCENES.forEach(function(sc){ if(!DRAW[sc.id]) DRAW[sc.id]=function(lt){ veilAll('#2A2234',1); }; });
