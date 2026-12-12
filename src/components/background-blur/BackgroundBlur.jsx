import { useEffect, useRef } from 'react';

export default function BackgroundBlur() {
  const cursorBlurRef = useRef(null);

  useEffect(() => {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let posX = mouseX;
    let posY = mouseY;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    document.addEventListener("mousemove", handleMouseMove);

    let animationFrameId;
    const animateBlur = () => {
      posX += (mouseX - posX) * 0.08;
      posY += (mouseY - posY) * 0.08;
      if (cursorBlurRef.current) {
        cursorBlurRef.current.style.transform = `translate(${posX - 175}px, ${posY - 175}px)`;
      }
      animationFrameId = requestAnimationFrame(animateBlur);
    };
    animateBlur();

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="blur-container">
      <div className="blur blur1"></div>
      <div className="blur blur2"></div>
      <div className="blur blur3"></div>
      <div className="blur blur-cursor" ref={cursorBlurRef}></div>
    </div>
  );
}