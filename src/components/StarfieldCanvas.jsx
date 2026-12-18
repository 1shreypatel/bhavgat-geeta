import { useEffect, useRef } from 'react';

export default function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animationId = null;

    const createStar = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.45 + 0.25,
      a: Math.random(),
      da: (Math.random() - 0.5) * 0.008,
      speed: Math.random() * 0.08 + 0.02,
      goldTint: Math.random() > 0.72,
    });

    const starCount = window.innerWidth < 640 ? 95 : 165;
    const stars = Array.from({ length: starCount }, createStar);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        s.a = Math.max(0.06, Math.min(1, s.a + s.da));
        if (s.a <= 0.07 || s.a >= 0.98) s.da *= -1;
        s.y += s.speed;
        if (s.y > height) {
          s.y = 0;
          s.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.goldTint
          ? `rgba(245, 215, 110, ${s.a * 0.85})`
          : `rgba(255, 255, 224, ${s.a * 0.8})`;
        ctx.fill();
      }
      animationId = window.requestAnimationFrame(draw);
    };

    window.addEventListener('resize', handleResize);
    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} id="bg-canvas" aria-hidden="true" />
      <div className="bg-mesh" aria-hidden="true" />
    </>
  );
}
