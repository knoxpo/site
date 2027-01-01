import { rect, oval, path, line, group, ink, orange, peach, cream, white, teal, mint, gray, type Scene } from '@/art/catalog-art';
import type { aiPages } from '@/data/ai-services';

const dot = (x: number, y: number, r: number, fill: string) => oval(x, y, r, r, fill);

// The same small agent appears wherever software, not a person, is doing the work.
function agent(x: number, y: number, face = orange) {
  return [
    line(`M${x} ${y - 13} L${x} ${y - 20}`, ink, 2.5), dot(x, y - 21, 3, ink),
    rect(x - 18, y - 13, 36, 27, 9, face, ink),
    rect(x - 12, y - 6, 24, 12, 6, ink),
    dot(x - 5, y, 2.2, white), dot(x + 5, y, 2.2, white),
  ];
}
function person(x: number, y: number) {
  return [
    path(`M${x - 15} ${y + 20} C${x - 15} ${y + 2} ${x + 15} ${y + 2} ${x + 15} ${y + 20} Z`, mint, ink),
    oval(x, y - 3, 8, 8, white, ink),
  ];
}

export const aiArt: Record<(typeof aiPages)[number]['id'], Scene> = {
  'ai-engineering': [
    line('M80 46 L80 74'), line('M80 58 L31 58 L31 74'), line('M80 58 L129 58 L129 74'),
    ...person(80, 22),
    group({ y: -4 }, ...agent(31, 88)),
    group({ y: -4, delay: 5 }, ...agent(80, 88, peach)),
    group({ y: -4, delay: 10 }, ...agent(129, 88)),
  ],
  'agentic-development': [
    rect(14, 17, 92, 76, 8, ink),
    rect(14, 13, 92, 76, 8, white, ink),
    path('M14 29 L14 21 Q14 13 22 13 L98 13 Q106 13 106 21 L106 29 Z', cream, ink),
    dot(24, 21, 2.2, orange), dot(32, 21, 2.2, ink), dot(40, 21, 2.2, ink),
    line('M25 41 L45 41', teal, 4), line('M53 41 L79 41', gray, 4),
    line('M33 53 L63 53', gray, 4),
    group({ draw: true }, line('M33 65 L72 65', orange, 4)),
    group({ draw: true, delay: 6 }, line('M25 77 L54 77', teal, 4)),
    group({ x: -4, y: -3 }, ...agent(116, 76)),
    group({ scale: 115, origin: [136, 42], delay: 10 },
      oval(136, 42, 13, 13, mint, ink), line('M130 42 L134 47 L142 37', teal, 3.5)),
  ],
  'rag-development': [
    rect(16, 29, 54, 69, 6, peach, ink),
    rect(24, 20, 54, 69, 6, cream, ink),
    rect(32, 11, 54, 69, 6, white, ink),
    line('M42 25 L75 25', gray, 4), line('M42 61 L68 61', gray, 4),
    rect(38, 34, 42, 18, 4, mint),
    line('M43 39 L74 39', teal, 3), line('M43 47 L65 47', teal, 3),
    group({ x: 5, y: 4 },
      line('M86 60 L98 74', ink, 9), line('M86 60 L98 74', orange, 4),
      path('M95 43 C95 54 87 62 76 62 C65 62 57 54 57 43 C57 32 65 24 76 24 C87 24 95 32 95 43 Z', 'none', ink, 4)),
    group({ scale: 106, origin: [125, 48], delay: 6 },
      path('M107 24 L143 24 Q150 24 150 31 L150 59 Q150 66 143 66 L128 66 L117 77 L117 66 L107 66 Q100 66 100 59 L100 31 Q100 24 107 24 Z', orange, ink),
      line('M110 37 L140 37', white, 4), line('M110 48 L129 48', white, 4),
      rect(132, 53, 12, 7, 3, mint, ink, 2)),
  ],
  'workflow-automation': [
    line('M38 34 L66 34'), line('M94 34 L110 34 Q124 34 124 48 L124 58'), line('M108 78 L66 78'),
    path('M17 15 L34 15 L43 24 L43 54 L17 54 Z', white, ink), path('M34 15 L34 24 L43 24 Z', peach, ink, 2.5),
    line('M23 34 L36 34', gray, 3), line('M23 43 L32 43', gray, 3),
    ...agent(80, 36),
    path('M124 56 L146 78 L124 100 L102 78 Z', cream, ink),
    line('M124 69 L124 80', orange, 4), dot(124, 88, 2.4, orange),
    ...person(50, 77),
    group({ x: 20 }, dot(46, 34, 5, orange)),
    group({ x: -20, delay: 9 }, dot(94, 78, 5, teal)),
  ],
  'business-intelligence': [
    rect(18, 42, 88, 58, 8, ink),
    rect(18, 38, 88, 58, 8, white, ink),
    line('M30 84 L94 84', gray, 2.5),
    rect(34, 62, 11, 22, 2, peach, ink, 2.5),
    rect(51, 54, 11, 30, 2, mint, ink, 2.5),
    group({ y: -4, delay: 5 }, rect(68, 68, 11, 16, 2, orange, ink, 2.5)),
    rect(85, 50, 11, 34, 2, mint, ink, 2.5),
    group({ scale: 106, origin: [118, 34] },
      path('M96 10 L140 10 Q148 10 148 18 L148 45 Q148 53 140 53 L120 53 L108 64 L108 53 L96 53 Q88 53 88 45 L88 18 Q88 10 96 10 Z', cream, ink),
      path('M110 26 C110 16 126 16 126 26 C126 32 118 31 118 37', 'none', orange, 4),
      dot(118, 45, 2.6, orange)),
    line('M120 74 L142 74', ink, 3), line('M120 84 L134 84', gray, 3),
  ],
  'ai-evaluation': [
    rect(16, 16, 70, 82, 7, ink),
    rect(16, 12, 70, 82, 7, white, ink),
    ...[30, 52, 74].map(y => line(`M46 ${y} L74 ${y}`, gray, 4)),
    oval(31, 30, 7, 7, mint, ink, 2.5), oval(31, 52, 7, 7, mint, ink, 2.5), oval(31, 74, 7, 7, peach, ink, 2.5),
    group({ draw: true }, line('M28 30 L30 33 L35 27', teal, 2.5)),
    group({ draw: true, delay: 5 }, line('M28 52 L30 55 L35 49', teal, 2.5)),
    line('M28 71 L34 77', orange, 2.5), line('M34 71 L28 77', orange, 2.5),
    path('M76 84 C76 44 148 44 148 84 Z', cream, ink),
    line('M87 76 C91 57 133 57 137 76', gray, 5), line('M87 76 C89 68 96 63 104 62', orange, 5),
    group({ rotate: 24, origin: [112, 82] }, line('M112 82 L103 67', ink, 4)),
    dot(112, 82, 5, ink),
  ],
};
