// The catalogue illustrations share a 160 × 112 artboard and Knoxpo's warm palette.
export const ink = '#25272b', orange = '#ff7028', peach = '#ffceaa', cream = '#fff2df';
export const white = '#ffffff', teal = '#08796c', mint = '#93e2ca', gray = '#d7d9d8';

type Geometry =
  | { kind: 'rect'; x:number; y:number; w:number; h:number; r:number }
  | { kind: 'oval'; cx:number; cy:number; rx:number; ry:number }
  | { kind: 'path'; d:string };
export type Shape = Geometry & { fill:string; stroke:string; width:number };
export type Motion = {
  x?:number; y?:number; rotate?:number; scale?:number;
  origin?:[number,number]; delay?:number; draw?:boolean;
};
type Part = Shape | {kind:'group'; motion:Motion; shapes:Shape[]};
export type Scene = readonly Part[];

export function rect(x:number,y:number,w:number,h:number,r:number,fill:string,stroke='none',width=3):Shape {
  return {kind:'rect',x,y,w,h,r,fill,stroke,width};
}
export function oval(cx:number,cy:number,rx:number,ry:number,fill:string,stroke='none',width=3):Shape {
  return {kind:'oval',cx,cy,rx,ry,fill,stroke,width};
}
export function path(d:string,fill:string,stroke='none',width=3):Shape {
  return {kind:'path',d,fill,stroke,width};
}
export function line(d:string,stroke=ink,width=3) {
  return path(d,'none',stroke,width);
}
export function group(motion:Motion,...shapes:Shape[]):Part {
  return {kind:'group',motion,shapes};
}
