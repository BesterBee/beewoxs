import { useEffect, useRef } from 'react';

export default function Cursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const mx = useRef(0);
  const my = useRef(0);
  const rx = useRef(0);
  const ry = useRef(0);

  useEffect(() => {
    const onMouseMove = (e) => {
      mx.current = e.clientX;
      my.current = e.clientY;
    };

    document.addEventListener('mousemove', onMouseMove);

    const onEnter = () => ringRef.current?.classList.add('hover');
    const onLeave = () => ringRef.current?.classList.remove('hover');

    const hoverEls = document.querySelectorAll(
      'a,button,.client-logo-area,.project-card,.skill-card,.award-card'
    );
    hoverEls.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    let rafId;
    const loop = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${mx.current - 5}px,${my.current - 5}px)`;
      }
      rx.current += (mx.current - rx.current) * 0.15;
      ry.current += (my.current - ry.current) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx.current - 16}px,${ry.current - 16}px)`;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      hoverEls.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}
