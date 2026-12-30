import React, { useMemo } from 'react';

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const HERO_COLORS = [
  'bg-accent',
  'bg-light-primary-container',
  'bg-dark-primary',
  'bg-light-primary',
];
const ABOUT_COLORS = [
  'bg-dark-surface',
  'bg-light-on-primary-container',
  'bg-light-primary',
  'bg-accent',
  'bg-light-primary-container',
];
const PACKET_COLORS = [
  'bg-dark-surface',
  'bg-light-on-primary-container',
  'bg-accent',
  'bg-light-primary',
  'bg-dark-primary',
];

const SIZES_HERO = ['w-1 h-1', 'w-1.5 h-1.5', 'w-1 h-1.5', 'w-2 h-1', 'w-0.5 h-1'];
const SIZES_ABOUT = ['w-1 h-1', 'w-1.5 h-1', 'w-1 h-1.5', 'w-1.5 h-1.5', 'w-0.5 h-1', 'w-2 h-1'];
const SIZES_PACKET = ['w-1 h-1', 'w-1.5 h-1', 'w-1 h-1.5', 'w-1.5 h-1.5'];
const SHAPES = [
  '45% 55% 40% 60%',
  '65% 35% 55% 45%',
  '2px 4px 1px 3px',
  '30% 70% 60% 40%',
  '9999px',
];

export const CoffeeBeansStage: React.FC = () => {
  const beans = useMemo(() => {
    const rand = seededRandom(101);
    const beanCount = 16;
    return Array.from({ length: beanCount }, (_, i) => {
      const leftPct = 4 + i * (92 / beanCount) + (rand() * 5 - 2.5);
      const dur = 9 + rand() * 8;
      const delay = -(rand() * dur);
      const bxStart = (rand() - 0.5) * 40;
      const bxEnd = bxStart + (rand() - 0.5) * 70;
      const brot = (rand() > 0.5 ? 1 : -1) * (180 + rand() * 240);
      const bscale = 0.65 + rand() * 0.65;
      const bop = 0.28 + rand() * 0.34;
      return {
        id: i,
        style: {
          left: `${leftPct.toFixed(1)}%`,
          '--bdur': `${dur.toFixed(2)}s`,
          '--bdelay': `${delay.toFixed(2)}s`,
          '--bx-start': `${bxStart.toFixed(0)}px`,
          '--bx-end': `${bxEnd.toFixed(0)}px`,
          '--brot': `${brot.toFixed(0)}deg`,
          '--bscale': bscale.toFixed(2),
          '--bop': bop.toFixed(2),
        } as React.CSSProperties,
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-10"
    >
      {beans.map((bean) => (
        <div key={bean.id} className="floating-coffee-bean" style={bean.style}>
          <svg
            width="26"
            height="36"
            viewBox="0 0 26 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <ellipse
              cx="13"
              cy="18"
              rx="10.5"
              ry="15"
              fill="#4C2600"
              stroke="#C68B59"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <path
              d="M13.5 4.5C10.5 11 16 17.5 12.8 24.5C11.7 27 12.2 29.8 13.2 31.5"
              stroke="#17120F"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <ellipse
              cx="9.5"
              cy="12"
              rx="2.5"
              ry="5"
              transform="rotate(-15 9.5 12)"
              fill="#C68B59"
              fillOpacity="0.22"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};

export const HeroPowderStream: React.FC = () => {
  const grains = useMemo(() => {
    const rand = seededRandom(202);
    return Array.from({ length: 56 }, (_, i) => {
      const color = HERO_COLORS[Math.floor(rand() * HERO_COLORS.length)];
      const size = SIZES_HERO[Math.floor(rand() * SIZES_HERO.length)];
      const shape = SHAPES[Math.floor(rand() * SHAPES.length)];
      const left = 22 + rand() * 56;
      const dur = 1.5 + rand() * 1.1;
      const delay = -(rand() * dur);
      const driftStart = (rand() - 0.5) * 38;
      const driftEnd = (rand() - 0.5) * 18;
      return {
        id: i,
        className: `coffee-grain ${color} ${size}`,
        style: {
          left: `${left.toFixed(1)}%`,
          borderRadius: shape,
          '--dur': `${dur.toFixed(2)}s`,
          '--delay': `${delay.toFixed(2)}s`,
          '--drift-start': `${driftStart.toFixed(0)}px`,
          '--drift-end': `${driftEnd.toFixed(0)}px`,
        } as React.CSSProperties,
      };
    });
  }, []);

  return (
    <div aria-hidden="true" className="relative w-64 h-0 pointer-events-none">
      {grains.map((g) => (
        <span key={g.id} className={g.className} style={g.style} />
      ))}
    </div>
  );
};

export const AboutPowderStage: React.FC = () => {
  const grains = useMemo(() => {
    const rand = seededRandom(303);
    const grainCount = 105;
    return Array.from({ length: grainCount }, (_, i) => {
      const color = ABOUT_COLORS[i % ABOUT_COLORS.length];
      const size = SIZES_ABOUT[i % SIZES_ABOUT.length];
      const shape = SHAPES[i % SHAPES.length];
      const leftPct = 1 + i * (98 / grainCount) + (rand() * 3 - 1.5);
      const dur = 2.8 + rand() * 3.4;
      const delay = -(rand() * dur);
      const xStart = (rand() - 0.5) * 32;
      const xEnd = xStart + (rand() - 0.5) * 40;
      const rot = (rand() > 0.5 ? 1 : -1) * (160 + rand() * 260);
      const op = 0.42 + rand() * 0.42;
      return {
        id: i,
        className: `about-powder-grain ${color} ${size}`,
        style: {
          left: `${leftPct.toFixed(1)}%`,
          borderRadius: shape,
          '--ap-dur': `${dur.toFixed(2)}s`,
          '--ap-delay': `${delay.toFixed(2)}s`,
          '--ap-x-start': `${xStart.toFixed(0)}px`,
          '--ap-x-end': `${xEnd.toFixed(0)}px`,
          '--ap-rot': `${rot.toFixed(0)}deg`,
          '--ap-op': op.toFixed(2),
        } as React.CSSProperties,
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden z-0"
    >
      {grains.map((g) => (
        <span key={g.id} className={g.className} style={g.style} />
      ))}
    </div>
  );
};

export const PacketPowderStage: React.FC<{ seedOffset?: number }> = ({
  seedOffset = 0,
}) => {
  const grains = useMemo(() => {
    const rand = seededRandom(404 + seedOffset * 17);
    return Array.from({ length: 24 }, (_, i) => {
      const color = PACKET_COLORS[Math.floor(rand() * PACKET_COLORS.length)];
      const size = SIZES_PACKET[Math.floor(rand() * SIZES_PACKET.length)];
      const shape = SHAPES[Math.floor(rand() * SHAPES.length)];
      const rightPx = 22 + rand() * 24;
      const dur = 1.35 + rand() * 0.85;
      const delay = -(rand() * dur);
      const xStart = (rand() - 0.5) * 18;
      const xEnd = (rand() - 0.5) * 6;
      return {
        id: i,
        className: `packet-powder-grain ${color} ${size}`,
        style: {
          right: `${rightPx.toFixed(1)}px`,
          borderRadius: shape,
          '--pp-dur': `${dur.toFixed(2)}s`,
          '--pp-delay': `${delay.toFixed(2)}s`,
          '--pp-x-start': `${xStart.toFixed(0)}px`,
          '--pp-x-end': `${xEnd.toFixed(0)}px`,
        } as React.CSSProperties,
      };
    });
  }, [seedOffset]);

  return (
    <div
      className="absolute inset-0 pointer-events-none z-10 overflow-hidden"
      aria-hidden="true"
    >
      {grains.map((g) => (
        <span key={g.id} className={g.className} style={g.style} />
      ))}
    </div>
  );
};
