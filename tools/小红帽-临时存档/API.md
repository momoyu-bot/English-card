# 这一部的画笔速查（写 scenes/*.js 用）

骨架从《飞回来》搬来：`parts/core.js`（画笔、镜头、六只、动作小工具）、`parts/helpers.js`（落地压扁、飞、雪、星、火、软切）、
`sets.js`（这一部的场景和道具）、`render.js`（字幕：旁白、说书的、最后一句）。拼页：`python3 build.py 输出.html`；
检查：`node qa.js 输出.html --sweep --scene 场id:秒,场id:秒 --out 目录`（--sweep 整部每秒 30 格跑一遍报错；--scene 截那几格 PNG）。

## 一场怎么写

```js
DRAW.feng=function(lt){        // lt：这一场里的第几秒（0 ～ data-dur）
  TD.lit=1;                    // 暗的场景写 1：小脸蛋外面一圈浅环、momoyu 一圈贴纸白边（宪法里深色背景那一条）；亮的场景不写
  shot(180,470,1.4);           // 镜头（见下）；不写就是 flat()：世界坐标 = 画面坐标（360×640）
  denBack(lt,{storm:1});       // 背景
  var P={cl:[180,470], fen:[120,520], zi:[150,560], hei:[230,540], fox:[80,560], cat:[290,560]}, O=O6();
  // P：每只的 [身子中线 x, 脚底 y]；O：每只的样子（见下）
  stage(lt,P,O,[[480,function(){ flagW(lt,250,480,1,{w:44,text:'不会有人来'}); }]]);  // 按脚底远近排着画；extra 是 [远近, 画法]
  stalW();                     // 前景
  sayP('a_flag',lt,180,380,[180,420]);  // 话泡：字幕本里 data-k="p" 那一句，画在 (x,y)，尖儿指着 tip
};
```

- 字幕本里的旁白（不写 data-k）、说书的（data-k="gm"）、最后一句（data-k="end"）render 会自己画，场景里**不用管**；只有话泡（data-k="p"）要场景自己 `sayP(id,lt,x,y,[尖儿x,尖儿y],{maxW:132,size:11})`。
- 字幕的时间：`cT(id)` 出现、`cE(id)` 消失、`capOn(id,lt)` 现在亮几成（0～1）。动作对着字幕走就写 `cT('xx')+0.3` 这种。
- 画面最底下 y 580～630 是旁白的位置，最上头 y 18～90 是说书的那条（有它的时候）：要紧的东西别放在这两条里。

## 镜头

- `flat()`：不推不拉。`shot(wx,wy,z,sy)`：世界上 (wx,wy) 落在画面 (180, sy)（不写 sy 是 320），放大 z 倍。
- `camAt(wx,wy,sx,sy,z)`：世界 (wx,wy) 落在画面 (sx,sy)。`camAtK(t,[[秒,wx,wy,z],…],sx,sy)`：关键帧，中间平滑。
- `K(t,x,foot,z,sy)` + `camK(t,keys)`：让脚底 foot 落在画面 sy 那一行。
- 画面上的东西（不跟镜头）：`screen(function(){ … })`。

## 六只（act / stage 画，照店里的造型宪法；底模一格不改，变形只走下面这些口子）

键名：`cl` Clawd、`fen` 小粉、`zi` 小紫、`hei` 小黑、`fox` StashYu、`cat` FetchMo。默认个头全片一样（Clawd、momoyu 乘 SC=4/3；小脸蛋半径 17）。

**Clawd**（O.cl）：
- `eyes`：'bar'（平常，两道竖条）'shut' 'smile' 'squeeze'（用力/难受）'left' 'right' 'up' 'down' 'upL' 'upR'；不写就自己隔一会儿眨眼。
- `la` / `ra`：左/右钳整块往下挪几格（负数举起来，-30 举到眼睛那么高）；`reachL`/`reachR` 钳子往外接长。
- `legs`：四条腿一起抻长（本来 21）；`legL:[a,b,c,d]` 各抻多长（跑：轮着短一截）；`flop`：0～1 腿收进壳底下（趴下）。
- `rot`：整只转几度（绕身子中间）；`sx`/`sy`：按脚底压扁拉长；`wide`：背抻长几格；`back`：转到背面（不画眼睛）。
- `sc`：整只乘几（默认 SC）；`blush`：0～1 腮红；`noClaw` / `noEyes`。
- `carry(x,topY)`：背上驮东西。`claw(P,O,'L'|'R')` 拿钳子正当中的世界坐标；`clTop(P.cl,O.cl)` 壳顶的 y。
- 禁止：嘴、鼓肚、五官化、拟人站姿、脖子、腰。

**小脸蛋**（O.fen / O.zi / O.hei）：
- `rot`：整颗转几度（缝跟着转；不写是 idleRot 轻晃）；看一个点：`lookAt(x,y,tx,ty)` 给 rot。
- `bl`：0～1 眨眼（缝压扁）；`sx`/`sy` 压扁拉长；`r` 半径；`flat` 头顶撞平几成；`back` 背面（没有缝）；`snow` 头上落雪几成。
- `prop(x,cy)`：圆画完以后在前头再画（帽兜、冠羽、拿着的东西）；`behind(p,o)`：圆画之前先画（斗篷后摆、翅膀、尾羽）。圆心 `cy = 脚底 - r`。
- 缝是挖空的（透出后头）：后头的东西别正好垫在缝后面。禁止嘴、鼻、眉、圆瞳孔、卡通大眼、腮红。

**StashYu / FetchMo**（O.fox / O.cat，20×13 格的像素图，一格 4 个点）：
- `eyes`：'normal' 'blink' 'happy' 'asleep' 'squeeze'（用力）'blank'（呆）'wink' 'glanceL/R/U/D'（瞄）。
- `rows`：换尾巴那一张（FOX_TAP、FOX_IN、FOX_OUT、FOX_DROOP；CAT_STR、CAT_OUT、CAT_UP）；`cyc(t,t0,FOX_WAG)` 摇尾巴、`cyc(t,t0,CAT_TWITCH)` 尖儿抖。
- `flip`：左右翻（朝左）；`stretch`：身子中间多抄几行（抻长，扑出去）；`ch`：一格画多高（压扁，小于 4）；`fat`：StashYu 尾巴胖几圈（`fill:{k:'G',k2:'Y',n:3}` 夹着东西）。
- `blush`：腮红；`sc`：只取能让一格是整数的倍数（默认 4/3 → 一格 4 点）。
- `hold(x,y)`：FetchMo 嘴里叼着的东西画在 (x,y)。`catMouth(x,foot,o)`、`foxTip(x,foot,o)`：猫嘴、狐狸尾巴尖在哪。
- 只许动位置、换眼睛、换尾巴整张；不许逐帧重画身子。

**通用**：`O[k].hide=true` 不画；`O[k].alpha` 透明；`O[k].z` 远近排序多算几点。
- `lookAll(t,P,tx,ty,O)` / `lookAt6(t,P,O,tx,ty,list)`：大家一起看一个点（已写了 eyes/rot 的不动）。
- `markOver(t,k,P,O,'q'|'!'|'dots',t0,d)` 头顶冒问号/叹号/三个点；`bigBang(t,t0,k,P,O)` 大叹号；`heartsUp(t,t0,x,y,n)`；`zzT(t,x,y)` 睡觉的 zzZ；`sweatAt(t,t0,x,y)` 汗。

## 动起来（一律一格一格地走：steps，不 ease）

- `walkTo(t,t0,d,p0,p1)`：一格一格走过去一颠一颠；`path(t,[[秒,x,foot],…])`：一串路（第 4 项 'h' 跳过去）。
- `route(t,[[秒,x,foot,'w'|'h',跳多高],…])`：'w' 走、'h' 跳、不写就是到点一下站过去。
- `hopY(t,t0,d,h)` 跳一下的高度（负数往上，加到脚底 y 上）；`hopEvery(t,t0,每隔几秒,d,h)`；`arcP(t,t0,d,p0,p1,弧高)`；`flyTo`。
- `shake(t,t0,d,幅度)` 左右抖；`shiver(t,t0,d)` 打哆嗦；`bob(t,ph,per)` 一颠一颠；`nodRot(t,t0)` 点头。
- `landSq(t,t0)` + `sqO(o,q)`：落地压扁一下再弹回（宝说了底模可以变形）；`flyBack(t,t0,d,p0,p1,arc)` 嗖地飞；`speedLines(x,y,dx,dy,len,a)`。
- `stepP(t,t0,d,n)`：0～1 分 n 格走；`kv(t,[[秒,值],…])`：关键帧一格一格走；`ck(t,keys)`：平滑关键帧（只给镜头用）；`fade(t,t0,t1,f)`：淡进淡出。
- `cyc(t,t0,[[东西,秒],…])`：循环换帧；`blinkOn(t,per,off)`。
- `spark(t,t0,x,y,c)` 一圈小星星；`dust(t,t0,x,y,c)` 落地扬土；`puffW(t,t0,x,y,s)` 噗一团烟（瞬移）；`snipFx(t,t0,x,y)` 咔嚓几道线。
- `softCut(t,[秒,…],颜色)`：镜头切过去淡一下；`veilAll(c,a)` 整个画面盖一层。

## 画东西（都在世界坐标里，跟着镜头）

`R(x,y,w,h,c,a)` 方块；`rrect(x,y,w,h,r,c,a)`；`rrectS(…,lw,a)` 描边；`dot(x,y,r,c,a)`；`ell(x,y,rx,ry,c,a,rot)`；`poly([x,y,…],c,a)`；
`line([x,y,…],c,lw,a)`；`lines([[…],…],c,lw,a)`；`dots([[x,y,r],…],c,a)`；`grad(x,y,w,h,[[0,c],[1,c]],a)` 竖渐变；`glowAt(x,y,r,c,a)` 一团光；
`wt(s,x,y,{size,wt,c,al,bl,a,fam})` 写字（fam：SANS、SERIF、KAI）；`star4(x,y,r,c,a)`；`inLocal(x,y,s,flip,rot弧度,function(c){ 用 c 直接画 },a)`；
`memo(key,fn)`：不变的列表算一回记住（别每格 new 一堆）。

## 这一部的场景和道具（sets.js）

- 狼窝里：`denBack(t,{storm,day,thaw,bones,needles})` 后头（洞口透出外头、岩壁、地面、骨头、松针）；`stalW(a)` 洞顶钟乳石（前景）；
  `MOUTH` 洞口的形状（x 70～294，y 160～440），`DEN_FLOOR=436` 地面那一行；`BIRD_HANG=[292,124]` 最长那根钟乳石的尖。
  `wallW(n,a)` 洞口矮墙垒到第 n 块（最多 13）；`signW(字,x,y,a)` 门楣上的牌子；`bonesW(k|list)`、`boneW(x,y,长,角,a)`、`skullW(x,y,s,a)`；
  `BONES`、`SKULL` 默认那几根骨头的位置（[x,y,长,角度]）。`needlesW(k)` 松针铺几成。`clipMouth(fn)` 只在洞口里画。
- 外头：`forestW(t,{day,thaw,storm,ground})` 冷杉林（ground 是地面那一行，默认 520）；`denOutside(t,{day,thaw,storm,wall})` 雪坡上的洞口（洞口 x 150～284，地面 520）；
  `firW(x,foot,h,snow,a,dark)` 一棵冷杉；`blizzardW(t,a,风,密)` 暴风雪；`gustW(t,x,y,a,dir)` 一缕风雪。
- 小旗子：`flagW(t,x,foot,s,{w:旗宽,text:'字',size,cut:0|1,fall:0～1,landX,landY,landAng,a})`。
- 红斗篷（给一颗小脸蛋穿）：圆画之前 `cloakBehind(cx,cy,r,a,flap)` + `bootsW(cx,脚底,r,step,a)`；圆画之后 `cloakFront(cx,cy,r,a,hood)`。
  用 O.fen.behind / O.fen.prop 挂上去最省事：`O.fen.behind=function(p,o){ var r=o.r||17, cy=p[1]-r; cloakBehind(p[0],cy,r,1,flap); bootsW(p[0],p[1]+6,r,step,1); }`（要靴子露出来，脚底往上抬 6，圆心再往上 6）。
- 剪刀：`scissorsW(轴x,轴y,刀尖朝几度,张开0～1,大小,a)`；`snipFx(t,t0,x,y)`。
- 青鸟（给一颗小脸蛋插上）：`birdBehind(cx,cy,r,扇上去0|1,a,收着,rot,mx)`、`birdFront(cx,cy,r,a,rot,mx)`、`birdFeet(cx,cy,r,a,rot,mx,grip)`；rot 跟 face 的 rot 同一个数（倒挂 180）。`mirrorW(x,y,s,a,ang)` 小镜子。
- 贴在身上的：`bandageW(P,O,a)` Clawd 左钳的绷带；`blindfoldW(k,p,o,a)` 蒙眼布、`earmuffW(k,p,o,a,色)` 耳罩（k 是 'fox' 或 'cat'，p=P[k]，o=O[k]，stage 之后画）。
- 吃的、林子里的：`grouseW(t,x,foot,s,{flip,flap,tied,eye:'x',roast,a})` 松鸡；`feathersW(t,t0,x,y,n)` 掉羽毛；`rabbitW(t,x,foot,s,{flip,dizzy})`；
  `snareW(x,foot,s,a,tight)`；`boarW(t,x,foot,s,{flip,run,scared})` 小野猪（带条纹）；`fruitW(x,y,s,a)`、`fruitPile(x,y,n,s,a)` 甜冬果；`knifeW(x,y,ang,s,a)`。
- 火：`campfireW(t,x,foot,s,a,{spit,lit})`；`fireW(t,x,y,s,a)` 火苗；`aromaW(t,x,y,a)` 香味；
- 字：`kanzhaoW(t,t0,x,y,s)`「看招！」；`coupletW(中x,上y,高,上联,下联,横批,a)` 对联。
- 颜色：RED、RED_D、RED_L、TEAL…（sets.js 开头）。
