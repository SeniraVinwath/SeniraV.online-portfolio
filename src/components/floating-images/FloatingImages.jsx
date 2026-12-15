import { useEffect, useRef } from 'react';
import './FloatingImages.css';

function FloatingImages({ images }) {
  const container = useRef(null);
  const sprites = images.flatMap((source) => [source, source, source]);

  useEffect(() => {
    const elements = [...container.current.children];
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let items = [];
    let frame = 0;
    let lastFrame = 0;

    function initialise() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      items = elements.map((element) => {
        const size = 40 + Math.floor(Math.random() * 50);
        const maxX = Math.max(20, width - size - 20);
        const maxY = Math.max(20, height - size - 20);
        const x = 20 + Math.random() * (maxX - 20);
        const y = 20 + Math.random() * (maxY - 20);
        const angle = Math.random() * 360;
        const animation = 1 + Math.floor(Math.random() * 6);

        element.className = `floating-image floating-animation-${animation}`;
        element.style.width = `${size}px`;
        element.style.height = `${size}px`;
        element.style.opacity = (.15 + Math.random() * .1).toFixed(2);
        element.style.animationDelay = `-${Math.floor(Math.random() * 15)}s`;
        element.style.animationDuration = `${35 + Math.floor(Math.random() * 35)}s`;
        element.style.translate = `${x}px ${y}px`;
        element.style.rotate = `${angle}deg`;

        return {
          element, x, y, maxX, maxY, angle,
          vx: Math.random() * .85 - .425,
          vy: Math.random() * .85 - .425,
          rotation: Math.random() * .2 - .1,
        };
      });
    }

    function tick(now) {
      if (!lastFrame || now - lastFrame >= 32) {
        const steps = lastFrame ? Math.min((now - lastFrame) / (1000 / 60), 3) : 1;
        lastFrame = now;
        for (const item of items) {
          item.x += item.vx * steps;
          item.y += item.vy * steps;
          item.angle += item.rotation * steps;
          if (item.x < 20 || item.x > item.maxX) item.vx *= -1;
          if (item.y < 20 || item.y > item.maxY) item.vy *= -1;
          item.x = Math.max(20, Math.min(item.x, item.maxX));
          item.y = Math.max(20, Math.min(item.y, item.maxY));
          item.element.style.translate = `${item.x}px ${item.y}px`;
          item.element.style.rotate = `${item.angle}deg`;
        }
      }

      frame = requestAnimationFrame(tick);
    }

    function updatePlayback() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      if (!motion.matches && !document.hidden) frame = requestAnimationFrame(tick);
    }

    initialise();
    updatePlayback();
    window.addEventListener("resize", initialise);
    document.addEventListener("visibilitychange", updatePlayback);
    motion.addEventListener("change", updatePlayback);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", initialise);
      document.removeEventListener("visibilitychange", updatePlayback);
      motion.removeEventListener("change", updatePlayback);
    };
  }, []);

  return (
    <div className="floating-images-container" ref={container} aria-hidden="true">
      {sprites.map((source, index) => (
        <img key={index} src={source} alt="" className="floating-image" decoding="async" fetchPriority="low" />
      ))}
    </div>
  );
}

export default FloatingImages;
