import { useEffect, useRef } from 'react';
import land from './land.json';

// Longitude intervals sampled at 1° latitude from Natural Earth via world-atlas 2.0.2.
const rad = Math.PI / 180;
const dots = land.flatMap((row, i) => {
  const lat = i - 89;
  const step = 1.18 / Math.cos(lat * rad);
  const points = [];
  for (let j = 0; j < row.length; j += 2) {
    for (let lon = Math.ceil(row[j] / step) * step; lon < row[j+1]; lon += step)
      points.push([lon, lat]);
  }
  return points;
});

const sites = [[0, 51.5], [55.3, 25.2], [72.9, 19.1], [103.8, 1.3]];

export function Globe({ stage }: { stage: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const angle = useRef(38);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(2,0,0,2,0,0);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false, frame = 0, last = 0, time = 0;
    let drag: number | undefined;
    let target = [34, 60, 79][stage];
    const moving = () => !reduced.matches && !document.documentElement.classList.contains('paused');
    function draw(c: CanvasRenderingContext2D) {
      c.clearRect(0, 0, 640, 600);
      const turn = angle.current + 5 * Math.sin(time * .32);
      function project(lon: number, lat: number) {
        const a = (lon - turn) * rad, b = lat * rad;
        const z = Math.cos(b) * Math.cos(a);
        return [320 + 262 * Math.cos(b) * Math.sin(a),
          300 - 262 * (.94 * Math.sin(b) - .342 * z), .94 * z + .342 * Math.sin(b)];
      }
      const glow = c.createRadialGradient(320,300,110,320,300,278);
      glow.addColorStop(0,'#1b1816');
      glow.addColorStop(.98,'#442415');
      glow.addColorStop(1,'#ff6b1e4a');
      c.fillStyle = glow;
      c.strokeStyle = '#fd924652';
      c.beginPath(); c.arc(320,300,262,0,Math.PI*2); c.fill(); c.stroke();
      c.strokeStyle = '#ffc19520';
      c.beginPath();
      for (let i=-180; i<180; i+=15) {
        for (const vertical of [true,false]) {
          if (!vertical && Math.abs(i)>=90) continue;
          let start = true;
          for (let j=-180; j<=180; j+=2) {
            if (vertical && Math.abs(j)>90) continue;
            const [x,y,z] = vertical ? project(i,j) : project(j,i);
            if (z>0) start ? c.moveTo(x,y) : c.lineTo(x,y);
            start = z<=0;
          }
        }
      }
      c.stroke();
      c.fillStyle = '#ff792e';
      for (const point of dots) {
        const [x,y,z] = project(point[0],point[1]);
        if (z<=0) continue;
        c.globalAlpha = .24 + .7*z;
        c.fillRect(x-1,y-1,2.6,2.6);
      }
      c.globalAlpha = 1;
      const nodes = sites.map(([lon,lat])=>project(lon,lat));
      nodes.forEach(([x,y,z],i) => {
        if (z<=0) return;
        const active = i===stage || i===stage+1;
        if (i && nodes[i-1][2]>0) {
          const [a,b] = nodes[i-1];
          const height = i===2 ? 46 : 105;
          c.beginPath();
          c.moveTo(a,b);
          c.quadraticCurveTo((a+x)/2,(b+y)/2-height,x,y);
          c.strokeStyle = i===stage+1 ? '#fff3d9' : '#ff985b99';
          c.lineWidth = i===stage+1 ? 2 : 1;
          c.stroke();
          c.lineWidth = 1;
          const t = (time*.48+.5)%1;
          if (i===stage+1) {
            c.shadowColor='#ff852d'; c.shadowBlur=15;
            c.fillStyle='#fff';
            c.beginPath(); c.arc(a+(x-a)*t,b+(y-b)*t-2*t*(1-t)*height,5,0,Math.PI*2); c.fill();
            c.shadowBlur=0;
          }
        }
        c.fillStyle = '#111213'; c.strokeStyle = active ? '#fff4dd' : '#ff9147';
        c.beginPath(); c.arc(x,y,active?11:7,0,Math.PI*2); c.fill(); c.stroke();
        c.fillStyle='#ff6b1e';
        c.beginPath(); c.arc(x,y,active?6:3,0,Math.PI*2); c.fill();
      });
    }
    function paint(now = performance.now()) {
      cancelAnimationFrame(frame);
      if (!visible) return;
      const dt = Math.min(.05,(now-last)/1000);
      last = now;
      if (moving()) {
        time += dt;
        angle.current += (target-angle.current)*Math.min(1,dt*6);
        frame = requestAnimationFrame(paint);
      } else angle.current = target;
      draw(ctx!);
    }
    const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; paint();});
    observer.observe(canvas);
    const motion = new MutationObserver(()=>paint());
    motion.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    const refresh = () => paint();
    reduced.addEventListener('change',refresh);
    canvas.onpointerdown = e => { canvas.setPointerCapture(e.pointerId); drag=e.clientX; };
    canvas.onpointermove = e => {
      if (drag===undefined) return;
      target = angle.current -= (e.clientX-drag)*150/canvas.clientWidth;
      drag=e.clientX;
      paint();
    };
    canvas.onlostpointercapture = () => { drag=undefined; };
    canvas.onkeydown = e => {
      if (e.key==='ArrowLeft' || e.key==='ArrowRight') {
        e.preventDefault();
        target += e.key==='ArrowLeft' ? -15 : 15;
        paint();
      }
    };
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect(); motion.disconnect();
      reduced.removeEventListener('change',refresh);
      canvas.onpointerdown=canvas.onpointermove=canvas.onlostpointercapture=canvas.onkeydown=null;
    };
  }, [stage]);
  return <canvas ref={ref} width={1280} height={1200} tabIndex={0} role="img"
    aria-label="Illustrative data route. Drag or use left and right arrow keys to rotate." />;
}
