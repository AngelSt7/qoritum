import { useState, useEffect, useRef } from 'react';
import { COUNT } from '../constants';
import { createParticle, hexToRgb } from '../utils';
import type { Mouse, Particle } from '../interfaces';

export const useHero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<Mouse>({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);

  const [typedHtml, setTypedHtml] = useState<string>('');
  const [showCursor, setShowCursor] = useState<boolean>(true);
  const [showSubtitle, setShowSubtitle] = useState<boolean>(false);
  const [showCta, setShowCta] = useState<boolean>(false);

  useEffect(() => {
    const segments = [
      { text: "Juntos hacia la ", accent: false },
      { text: "cima digital", accent: true },     
    ];
    const SPEED = 55;
    const PAUSE = 300;
    const chars = segments.flatMap((seg) =>
      [...seg.text].map((ch) => ({ ch, accent: seg.accent }))
    );

    let i = 0;
    let timeout: ReturnType<typeof setTimeout>;

    function buildHtml(count: number): string {
      let html = "", buf = "", inAccent = false;
      for (let j = 0; j < count; j++) {
        const c = chars[j];
        if (c.accent && !inAccent) {
          html += buf; buf = "";
          html += '<span style="color:#ff8904">';
          inAccent = true;
        } else if (!c.accent && inAccent) {
          html += buf + "</span>"; buf = "";
          inAccent = false;
        }
        buf += c.ch;;
        
      }
      html += inAccent ? buf + "</span>" : buf;
      return html;
    }

    function typeNext(): void {
      if (i >= chars.length) {
        timeout = setTimeout(() => {
          setShowCursor(false);
          setShowSubtitle(true);
          setTimeout(() => setShowCta(true), 200);
        }, PAUSE);
        return;
      }
      i++;
      setTypedHtml(buildHtml(i));
      timeout = setTimeout(typeNext, SPEED);
    }

    timeout = setTimeout(typeNext, 400);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
  const canvas = canvasRef.current;
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx!) return;

  let W = 0;
  let H = 0;

  const resize = (): void => {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;

    particlesRef.current = Array.from(
      { length: COUNT },
      () => createParticle(W, H)
    );
  };

  resize();

  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas);

  const handleMouseMove = (e: MouseEvent): void => {
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  window.addEventListener("mousemove", handleMouseMove);

  function animate(): void {
    ctx!!.clearRect(0, 0, W, H);

    const ps = particlesRef.current;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    for (const p of ps) {
      p.phase += p.speed;
      p.y = p.baseY + Math.sin(p.phase) * 35;
      p.x += p.vx;

      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (p.baseY < -10) p.baseY = H + 10;
      if (p.baseY > H + 10) p.baseY = -10;

      const dx = p.x - mx;
      const dy = p.y - my;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 150 && dist > 0) {
        const force = (150 - dist) / 150;
        p.x += (dx / dist) * force * 3.5;
        p.baseY += (dy / dist) * force * 3.5;
      }

      if (p.radius > 2) {
        ctx!!.beginPath();
        ctx!!.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);

        const grd = ctx!.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.radius * 3
        );

        grd.addColorStop(
          0,
          `rgba(${hexToRgb(p.color)},${p.alpha * 0.25})`
        );
        grd.addColorStop(
          1,
          `rgba(${hexToRgb(p.color)},0)`
        );

        ctx!!.fillStyle = grd;
        ctx!!.fill();
      }

      ctx!!.beginPath();
      ctx!!.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx!!.fillStyle = `rgba(${hexToRgb(p.color)},${p.alpha})`;
      ctx!!.fill();
    }

    for (let a = 0; a < ps.length; a++) {
      for (let b = a + 1; b < ps.length; b++) {
        const pa = ps[a];
        const pb = ps[b];

        const dx = pa.x - pb.x;
        const dy = pa.y - pb.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          ctx!.beginPath();
          ctx!.moveTo(pa.x, pa.y);
          ctx!.lineTo(pb.x, pb.y);
          ctx!.strokeStyle = `rgba(245,166,35,${
            (1 - dist / 110) * 0.12
          })`;
          ctx!.lineWidth = 0.8;
          ctx!.stroke();
        }
      }
    }

    rafRef.current = requestAnimationFrame(animate);
  }

  animate();

  return () => {
    cancelAnimationFrame(rafRef.current);
    ro.disconnect();
    window.removeEventListener("mousemove", handleMouseMove);
  };
}, []);


  return {
    canvasRef,
    typedHtml,
    showCursor,
    showSubtitle,
    showCta,
  };
};