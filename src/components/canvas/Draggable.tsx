import { useEffect, useRef, useState, type ReactNode, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

/** Sticky that can be dragged with mouse/touch, or moved with arrow keys when focused. */
export function Draggable({ children, className, label, rotate = 0, appearance = "sticky" }: { children: ReactNode; className?: string; label: string; rotate?: number; appearance?: "sticky" | "plain" }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const start = useRef({ x: 0, y: 0, px: 0, py: 0 });
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sec = el.current?.closest("section");
    if (!sec) return;
    const reset = () => setPos({ x: 0, y: 0 });
    sec.addEventListener("sticky-reset", reset);
    return () => sec.removeEventListener("sticky-reset", reset);
  }, []);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
    setDragging(true);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setPos({ x: start.current.px + e.clientX - start.current.x, y: start.current.py + e.clientY - start.current.y });
  };
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 40 : 10;
    const d: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const v = d[e.key];
    if (v) {
      e.preventDefault();
      setPos((p) => ({ x: p.x + v[0], y: p.y + v[1] }));
    }
  };

  return (
    <div
      ref={el}
      data-drag
      tabIndex={0}
      role="group"
      aria-roledescription={appearance === "sticky" ? "draggable sticky note" : "draggable tool"}
      aria-label={`${label}. Use arrow keys to move.`}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={() => setDragging(false)}
      onKeyDown={key}
      className={cn("relative touch-none select-none cursor-grab transition-[box-shadow,transform] duration-300", appearance === "sticky" && "sticky-note", dragging && "duration-0 cursor-grabbing z-20", dragging && appearance === "sticky" && "shadow-float", className)}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px) rotate(${dragging ? 0 : rotate}deg)` }}
    >
      {children}
    </div>
  );
}
