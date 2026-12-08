import {motion, useReducedMotion} from 'motion/react';

export function OrnamentalDivider({
  light = false,
  className = '',
}: {
  light?: boolean;
  className?: string;
}) {
  const strokeColor = light ? '#D9BD83' : '#A77B36';

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 ${className}`}
    >
      <span
        className={`h-px w-16 sm:w-28 ${
          light
            ? 'bg-gradient-to-r from-transparent to-[#D9BD83]/70'
            : 'bg-gradient-to-r from-transparent to-[#C9A45C]/70'
        }`}
      />
      <svg
        width="34"
        height="18"
        viewBox="0 0 34 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M17 1L20.5 6.5L26 9L20.5 11.5L17 17L13.5 11.5L8 9L13.5 6.5L17 1Z"
          stroke={strokeColor}
          strokeWidth="1.1"
          fill={strokeColor}
          fillOpacity="0.18"
        />
        <circle cx="3" cy="9" r="1.3" fill={strokeColor} />
        <circle cx="31" cy="9" r="1.3" fill={strokeColor} />
      </svg>
      <span
        className={`h-px w-16 sm:w-28 ${
          light
            ? 'bg-gradient-to-l from-transparent to-[#D9BD83]/70'
            : 'bg-gradient-to-l from-transparent to-[#C9A45C]/70'
        }`}
      />
    </div>
  );
}

const PARTICLES = [
  {id: 1, left: '12%', top: '24%', size: 4, duration: 7.5, delay: 0.2},
  {id: 2, left: '28%', top: '68%', size: 3, duration: 8.8, delay: 1.1},
  {id: 3, left: '48%', top: '18%', size: 5, duration: 9.2, delay: 0.5},
  {id: 4, left: '67%', top: '74%', size: 3, duration: 7.8, delay: 1.6},
  {id: 5, left: '84%', top: '34%', size: 4, duration: 8.4, delay: 0.8},
  {id: 6, left: '91%', top: '62%', size: 3, duration: 9.6, delay: 2.0},
];

export function FloatingGoldParticles() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          className="absolute rounded-full bg-[#D9BD83]/60"
          animate={{
            y: [-10, 14, -10],
            opacity: [0.2, 0.75, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
