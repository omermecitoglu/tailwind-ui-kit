import { type MouseEvent, useEffect, useRef, useState } from "react";

type Ripple = { x: number, y: number, size: number, id: number };

const RIPPLE_DURATION = 600;

export function useRipples() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);
  const timeouts = useRef(new Set<ReturnType<typeof setTimeout>>());

  useEffect(() => {
    const pending = timeouts.current;
    return () => {
      pending.forEach(clearTimeout);
      pending.clear();
      // Their removal was just cancelled: drop them too, or a page hidden by <Activity> shows them again
      setRipples([]);
    };
  }, []);

  const handleClick = (e: MouseEvent<Element>) => {
    // No ripples at all for users who prefer reduced motion, so callers never have to check it
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    // Grows to 4x this size, which covers the farthest corner from any click point (radius 2·max ≥ diagonal)
    const size = Math.max(rect.width, rect.height);

    // Keyboard-triggered clicks (space/enter) have no pointer position: start from the center
    const fromKeyboard = e.detail === 0;
    const x = fromKeyboard ? (rect.width / 2) - (size / 2) : e.clientX - rect.left - (size / 2);
    const y = fromKeyboard ? (rect.height / 2) - (size / 2) : e.clientY - rect.top - (size / 2);

    const id = nextId.current++;
    setRipples(prev => [...prev, { x, y, size, id }]);

    const timeout = setTimeout(() => {
      timeouts.current.delete(timeout);
      setRipples(prev => prev.filter(r => r.id !== id));
    }, RIPPLE_DURATION);
    timeouts.current.add(timeout);
  };

  const ripplesNode = (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[inherit]">
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          // Inserted at its `starting:` (@starting-style) values, then grows and fades out once
          className="absolute rounded-full bg-current scale-400 opacity-0 transition-[scale,opacity] duration-600 ease-linear starting:scale-0 starting:opacity-10"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
    </div>
  );

  return [handleClick, ripplesNode] as const;
}
