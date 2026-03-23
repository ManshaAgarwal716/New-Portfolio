import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const trail = trailRef.current;
    if (!cursor || !trail) return;

    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;
    let animId: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    };

    function animateTrail() {
      trailX += (mouseX - trailX) * 0.07;
      trailY += (mouseY - trailY) * 0.07;
      trail!.style.left = `${trailX}px`;
      trail!.style.top = `${trailY}px`;
      animId = requestAnimationFrame(animateTrail);
    }
    animateTrail();

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      {/* large ambient glow trail */}
      <div
        ref={trailRef}
        className="fixed pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: 320,
          height: 320,
          background: "radial-gradient(circle, rgba(74,144,217,0.05) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />
      {/* tight dot cursor */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: 6,
          height: 6,
          background: "#4a90d9",
          borderRadius: "50%",
          boxShadow: "0 0 8px rgba(74,144,217,0.8)",
        }}
      />
    </>
  );
}
