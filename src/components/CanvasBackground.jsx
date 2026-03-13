import { useEffect, useRef } from 'react';

export default function CanvasBackground() {
  const hexRef = useRef(null);
  const particlesRef = useRef(null);
  const particles = useRef([]);
  const animationRef = useRef(null);

  useEffect(() => {
    const hexCanvas = hexRef.current;
    const particlesCanvas = particlesRef.current;
    if (!hexCanvas || !particlesCanvas) return;

    const hx = hexCanvas.getContext('2d');
    const px = particlesCanvas.getContext('2d');

    const resize = () => {
      hexCanvas.width = window.innerWidth;
      hexCanvas.height = window.innerHeight;
      particlesCanvas.width = window.innerWidth;
      particlesCanvas.height = window.innerHeight;
      drawHex();
    };

    const drawHex = () => {
      if (!hx) return;
      const w = hexCanvas.width;
      const h = hexCanvas.height;
      hx.clearRect(0, 0, w, h);
      const R = 38;
      const H2 = Math.sqrt(3) * R;
      const cols = Math.ceil(w / (R * 1.5)) + 3;
      const rows = Math.ceil(h / H2) + 3;

      for (let r = -1; r < rows; r += 1) {
        for (let c = -1; c < cols; c += 1) {
          const cx = c * R * 3 + (r % 2) * R * 1.5;
          const cy = r * H2;
          hx.beginPath();
          for (let i = 0; i < 6; i += 1) {
            const a = (Math.PI / 3) * i - Math.PI / 6;
            const x = cx + R * Math.cos(a);
            const y = cy + R * Math.sin(a);
            if (i === 0) hx.moveTo(x, y);
            else hx.lineTo(x, y);
          }
          hx.closePath();
          hx.strokeStyle = 'rgba(56,189,248,0.08)';
          hx.lineWidth = 0.6;
          hx.stroke();
        }
      }
    };

    const initParticles = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      particles.current = Array.from({ length: 70 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.4,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -Math.random() * 0.35 - 0.08,
        a: Math.random() * 0.5 + 0.1,
        col: Math.random() > 0.75 ? '245,158,11' : '56,189,248',
      }));
    };

    const animateParticles = () => {
      if (!px) return;
      const w = particlesCanvas.width;
      const h = particlesCanvas.height;
      px.clearRect(0, 0, w, h);

      particles.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        px.beginPath();
        px.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        px.fillStyle = `rgba(${p.col},${p.a})`;
        px.fill();
      });

      animationRef.current = requestAnimationFrame(animateParticles);
    };

    const onResize = () => {
      resize();
      initParticles();
    };

    resize();
    initParticles();
    animationRef.current = requestAnimationFrame(animateParticles);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <>
      <canvas id="hex-canvas" ref={hexRef} />
      <canvas id="particles-canvas" ref={particlesRef} />
    </>
  );
}
