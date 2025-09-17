import React, { useEffect, useRef } from 'react';

type TickerProps = {
  items: string[];
};

const Ticker: React.FC<TickerProps> = ({ items }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let raf: number;
    let x = 0;
    const speed = 0.6; // pixels per frame
    const step = () => {
      x -= speed;
      if (x <= -el.scrollWidth / 2) x = 0; // seamless loop
      el.style.transform = `translateX(${x}px)`;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-gray-200 bg-white">
      <div className="relative">
        <div className="whitespace-nowrap py-3" style={{ willChange: 'transform' }}>
          <div ref={containerRef} className="inline-flex items-center">
            {doubled.map((text, idx) => (
              <span key={idx} className="mx-6 text-sm text-gray-700">
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ticker;


