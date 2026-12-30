import type { solutions } from '@/data/engineering-catalog';
import { group, line, oval, path, rect, cream, gray, ink, mint, orange, peach, teal, white, type Scene } from '@/art/catalog-art';

const ground = oval(80,101,60,5,'#ebbf9d');
const dot = (x:number,y:number,fill=orange) => oval(x,y,3,3,fill);
const browser = (x:number,y:number,w:number,h:number) => [
  rect(x+3,y+4,w,h,8,ink,ink), rect(x,y,w,h,8,white,ink),
  line('M'+x+' '+(y+15)+' L'+(x+w)+' '+(y+15),ink,2),
  dot(x+9,y+8,orange),dot(x+17,y+8,teal),dot(x+25,y+8,ink),
];
const sparkle = (x:number,y:number) => [
  line('M'+(x-5)+' '+y+' L'+(x+5)+' '+y,ink,2.5),
  line('M'+x+' '+(y-5)+' L'+x+' '+(y+5),ink,2.5),
];
const tick = (x:number,y:number) => [
  oval(x,y,12,12,mint,ink),line('M'+(x-5)+' '+y+' L'+(x-1)+' '+(y+4)+' L'+(x+6)+' '+(y-4),teal,3),
];

export const solutionArt:Record<(typeof solutions)[number]['title'],Scene> = {
  'Mobile apps': [
    ground, ...sparkle(24,73), ...sparkle(126,26),
    rect(53,10,53,91,10,ink,ink),rect(49,7,53,91,10,white,ink),
    rect(64,12,22,4,2,ink),rect(54,23,43,55,4,cream),
    path('M54 59 L66 35 L89 49 L97 35 L97 54 L92 61 L66 47 L54 72 Z',peach),
    line('M61 69 L72 57 L84 64 L94 50',teal,3),
    rect(65,90,21,3,2,ink),
    group({y:-5,delay:3},
      path('M59 41 C59 21 90 21 90 41 Q90 51 75 64 Q59 51 59 41 Z',orange,ink),
      oval(74.5,41,6,6,white,ink,2)),
    group({x:8,y:-4},rect(19,26,30,17,6,mint,ink),line('M26 34 L41 34',teal)),
    group({scale:118,origin:[110,74],delay:6},rect(85,61,49,25,7,orange,ink),
      oval(96,73.5,5,5,white),line('M107 74 L125 74',ink)),
  ],
  'Web applications': [
    ground, ...browser(15,16,119,78),
    rect(23,40,39,45,4,peach),rect(69,40,53,6,3,ink),
    rect(69,52,39,4,2,gray),rect(69,60,29,4,2,gray),rect(69,72,45,11,4,teal),
    group({y:-4},rect(29,54,27,23,4,orange,ink),line('M36 58 L36 52 C36 43 49 43 49 52 L49 58')),
    group({x:-12,y:-7,rotate:-8,origin:[119,84],delay:3},
      path('M106 65 L140 79 L125 82 L135 94 L128 100 L118 87 L111 99 Z',white,ink)),
  ],
  'Cross-platform apps': [
    ground,rect(69,70,20,21,2,peach,ink),line('M56 92 L102 92',ink,5),
    ...browser(31,10,103,62),rect(37,30,91,35,3,cream),
    group({x:7},path('M60 57 L75 39 L90 54 L100 44 L116 61 L60 61 Z',orange),dot(95,37,teal)),
    group({x:6,y:-3},rect(13,40,45,58,6,mint,ink),rect(18,46,35,42,3,white),
      rect(23,52,25,18,2,orange),line('M24 76 L44 76'),line('M24 82 L36 82',teal,2)),
    group({x:-7,y:-3,delay:5},rect(108,48,31,53,6,white,ink),rect(113,56,21,29,3,orange),
      line('M119 94 L127 94'),line('M118 71 L122 75 L130 66',ink)),
  ],
  'Analytics and forecasting': [
    ground, ...browser(16,11,125,80),
    line('M26 79 L129 79',gray,2),line('M26 60 L129 60',gray,2),line('M26 41 L129 41',gray,2),
    ...[12,23,17,31,45].map((height,i)=>group({y:-5,delay:i*2},
      rect(30+i*20,78-height,12,height,2,i===4?orange:mint,ink,2))),
    group({draw:true},line('M25 58 L55 41 L75 49 L99 33 L131 15',ink,3)),
    group({x:4,y:-3},path('M114 12 L135 10 L128 30 Z',orange,ink)),
  ],
  'Design systems': [
    ground,rect(22,12,111,83,9,white,ink),rect(22,12,26,83,8,ink),
    ...[orange,peach,mint,white].map((color,i)=>oval(35,27+i*17,5,5,color)),
    rect(57,21,65,26,6,cream,ink),line('M66 34 L96 34'),oval(111,34,6,6,orange),
    rect(58,57,25,27,6,mint,ink),
    group({x:-10,delay:3},rect(100,58,42,25,12,orange,ink),oval(129,70,8,8,white,ink,2)),
    group({x:10,y:-3,delay:5},path('M75 72 L102 83 L91 86 L86 98 Z',white,ink)),
  ],
  'Cloud management': [
    ground,line('M48 46 L48 86 L117 86 L117 43',teal),line('M82 49 L82 86'),
    group({y:-5},path('M48 64 C21 64 18 30 47 30 C54 7 94 6 100 33 C135 25 141 64 112 64 Z',white,ink),
      path('M51 56 C38 56 33 47 40 40 Q41 51 57 51 L115 51 Q118 56 109 56 Z',peach),
      line('M79 51 L79 29'),line('M71 36 L79 28 L87 36')),
    ...[23,62,101].map((x,index)=>group({y:-5,delay:index*3},rect(x,75,34,21,5,orange,ink),
      rect(x+6,82,10,6,2,ink),dot(x+25,85,white))),
  ],
  'DevOps automation': [
    ground, path('M17 64 C17 36 41 26 67 35 L97 55 C125 72 143 58 141 38 C139 17 111 10 94 28 L60 77 C41 101 17 87 17 64 Z','none',ink,12),
    path('M17 64 C17 36 41 26 67 35 L97 55 C125 72 143 58 141 38 C139 17 111 10 94 28 L60 77 C41 101 17 87 17 64 Z','none',peach,6),
    group({x:10,y:2},rect(28,19,31,27,6,orange,ink),line('M40 27 L34 33 L40 39',ink,2),line('M47 27 L53 33 L47 39',ink,2)),
    group({x:-8,y:4,delay:4},...tick(108,60)),
    group({rotate:32,origin:[45,84]},oval(45,84,10,10,teal,ink),path('M41 78 L51 84 L41 90 Z',white)),
    ...sparkle(139,82),
  ],
  'Connected devices': [
    ground,line('M35 68 L35 49 L79 49 L79 82'),line('M79 49 L125 49 L125 68'),
    ...[17,61,105].map((x,i)=>group({y:-4,delay:i*3},rect(x,66,36,30,6,i===1?orange:white,ink),
      oval(x+18,81,8,8,ink),dot(x+18,81,mint))),
    rect(56,27,46,35,7,ink),rect(60,31,38,27,4,mint),line('M65 45 L73 45 L77 39 L83 50 L87 45 L93 45',teal),
    group({y:-3},line('M68 21 Q79 11 90 21',ink,4)),
    group({y:-4,delay:4},line('M59 14 Q79 -1 99 14',orange,4)),
  ],
  'Software testing': [
    ground,...browser(17,11,103,78),
    ...[38,54,70].map((y,i)=>group({x:4,delay:i*3},rect(26,y,10,10,2,i===2?orange:mint,ink,2),
      line('M43 '+(y+5)+' L73 '+(y+5),ink,3))),
    group({x:-12,y:-7},line('M114 78 L137 99',ink,13),line('M114 78 L137 99',orange,7),
      oval(98,62,24,24,cream,ink,4),oval(98,62,17,17,mint),
      line('M88 62 L95 69 L108 54',teal,4)),
  ],
};
