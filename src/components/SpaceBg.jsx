import { useEffect, useRef } from 'react';
import ColorBends from './ColorBends';

/* ── CSS Falling Stars ── */
function FallingStarsCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let stars = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const STAR_COUNT = 80;
    const SHOOT_COUNT = 5;

    // Twinkling static stars
    const staticStars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.5 + 0.2,
      alpha: Math.random(),
      speed: Math.random() * 0.008 + 0.002,
      phase: Math.random() * Math.PI * 2,
    }));

    // Shooting/falling stars
    const makeShooter = () => ({
      x: Math.random() * window.innerWidth * 1.2,
      y: -20 - Math.random() * 200,
      len: Math.random() * 100 + 50,
      speed: Math.random() * 5 + 3,
      angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.3,
      width: Math.random() * 1.2 + 0.4,
      color: ['#ffffff', '#c4b5fd', '#93c5fd', '#f9a8d4', '#67e8f9'][Math.floor(Math.random() * 5)],
      life: 0,
      maxLife: Math.random() * 100 + 50,
    });

    stars = Array.from({ length: SHOOT_COUNT }, makeShooter);

    const draw = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw twinkling static stars
      staticStars.forEach(s => {
        s.alpha = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.001 * s.speed * 10 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
        ctx.fill();
      });

      // Draw shooting stars
      stars.forEach((s, i) => {
        s.life++;
        const progress = s.life / s.maxLife;
        const fadeAlpha = progress < 0.2 ? progress / 0.2 : progress > 0.8 ? (1 - progress) / 0.2 : 1;
        const alpha = s.alpha * fadeAlpha;

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.angle);

        const alphaVal = Math.max(0, Math.min(255, Math.round(alpha * 255)));
        const alphaValHalf = Math.max(0, Math.min(120, Math.round(alpha * 120)));

        const grad = ctx.createLinearGradient(0, 0, -s.len, 0);
        grad.addColorStop(0, `${s.color}${alphaVal.toString(16).padStart(2, '0')}`);
        grad.addColorStop(0.3, `${s.color}${alphaValHalf.toString(16).padStart(2, '0')}`);
        grad.addColorStop(1, `${s.color}00`);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-s.len, 0);
        ctx.lineWidth = s.width;
        ctx.strokeStyle = grad;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 6;
        ctx.stroke();
        ctx.restore();

        // Move star
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;

        // Reset if out of bounds or life exhausted
        if (s.life >= s.maxLife || s.x > canvas.width + 100 || s.y > canvas.height + 100) {
          stars[i] = makeShooter();
        }
      });

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 3,
      }}
    />
  );
}

export default function SpaceBg() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        background: '#04030a',
      }}
    >
      {/* Layer 1: Deep space nebula photo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/nebula-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.45,
          zIndex: 1,
        }}
      />

      {/* Layer 2: Planets background (prominent, blurred/blended for readability) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/planets-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.35,
          zIndex: 2,
          mixBlendMode: 'screen',
          filter: 'blur(3px)', // subtle blur to keep text readable
        }}
      />

      {/* Layer 3: ColorBends interactive wave animation (blurred to represent space gas) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 4,
          filter: 'blur(35px)', // Heavily blurred to blend with space background
          opacity: 0.65,
          mixBlendMode: 'screen',
        }}
      >
        <ColorBends
          colors={['#8a5cff', '#ff5c7a', '#00ffd1', '#d946ef']}
          rotation={45}
          speed={0.12}
          scale={1.3}
          frequency={0.8}
          warpStrength={1.2}
          mouseInfluence={0.6}
          noise={0.06}
          parallax={0.3}
          iterations={2}
          intensity={1.3}
          bandWidth={5}
          transparent={true}
        />
      </div>

      {/* Layer 4: Twinkling static & falling stars */}
      <FallingStarsCanvas />

      {/* Layer 5: Dark vignette overlay for contrast */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(5,4,15,0.2) 0%, rgba(5,4,15,0.85) 100%)',
          zIndex: 5,
        }}
      />
    </div>
  );
}
