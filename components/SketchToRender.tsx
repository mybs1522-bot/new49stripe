import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useTransform } from 'framer-motion';
import { ArrowRight, ChevronsLeftRight } from 'lucide-react';

/*
 * "SketchUp model → final render" showcase.
 * Images live in /public/before-after as {id}-sketch.webp and {id}-render.webp (same size, same camera).
 */

/* One drag-to-compare pair first, then plain finished renders from /public/showcase. */
export const SKETCH_PAIRS = [{ id: 'kitchen-3', title: 'Island Kitchen', tool: 'SketchUp + Enscape' }];

const RENDER_NAMES: [string, string][] = [
  ['living-01', 'Japandi Living'], ['living-02', 'Double-Height Lounge'], ['living-03', 'Modern Indian Living'], ['living-04', 'Scandinavian Living'],
  ['living-05', 'Mediterranean Villa'], ['living-06', 'Leather & Walnut Lounge'], ['living-07', 'Open-Plan Dining'], ['living-08', 'Skyline Penthouse'],
  ['bedroom-09', 'Master Bedroom'], ['bedroom-10', 'Hotel-Style Bedroom'], ['bedroom-11', 'Japandi Bedroom'], ['bedroom-12', 'Kids Bedroom'],
  ['bedroom-13', 'Modern Indian Bedroom'], ['bedroom-14', 'Forest-View Bedroom'], ['bedroom-15', 'Villa Bedroom'], ['bedroom-16', 'Walk-in Wardrobe'],
  ['washroom-17', 'Marble Bathroom'], ['washroom-18', 'Green Spa Bathroom'], ['washroom-19', 'Concrete Bathroom'], ['washroom-20', 'Compact Washroom'],
  ['washroom-21', 'Double Vanity Bath'], ['washroom-22', 'Japandi Bathroom'], ['washroom-23', 'Monochrome Washroom'], ['washroom-24', 'Garden Bathroom'],
];

const shot = (id: string, thumb = false) => `/showcase/${id}${thumb ? '-thumb' : ''}.webp`;


const src = (id: string, kind: 'sketch' | 'render') => `/before-after/${id}-${kind}.webp`;

/* Drag-to-compare slider. Each pair wipes sketch -> render on its own, then calls onDone so the showcase moves to the next pair.
 * Dragging pauses it; it resumes 3 s after the visitor lets go. */
const CompareSlider: React.FC<{ id: string; title: string; tool: string; onDone: () => void }> = ({ id, title, tool, onDone }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const pos = useMotionValue(100);
  const clip = useTransform(pos, (p) => `inset(0 0 0 ${p}%)`);
  const left = useTransform(pos, (p) => `${p}%`);
  const [touched, setTouched] = useState(false);
  const [pct, setPct] = useState(100);
  const resumeTimer = useRef<number>();
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useMotionValueEvent(pos, 'change', (p) => setPct(Math.round(p)));

  useEffect(() => {
    if (!inView || touched) return;
    let cancelled = false;
    let controls: ReturnType<typeof animate> | undefined;
    const wait = (ms: number) => new Promise<void>((res) => setTimeout(res, ms));
    (async () => {
      if (pos.get() > 95) await wait(350); // show the SketchUp model first
      if (cancelled) return;
      controls = animate(pos, 0, { duration: 1.1 * (pos.get() / 100) + 0.2, ease: [0.65, 0, 0.35, 1] });
      await controls;
      if (cancelled) return;
      await wait(800); // hold on the render
      if (!cancelled) doneRef.current();
    })();
    return () => { cancelled = true; controls?.stop(); };
  }, [inView, touched, id, pos]);

  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);
  const releaseLater = () => {
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setTouched(false), 3000);
  };

  const moveTo = (clientX: number) => {
    const r = ref.current!.getBoundingClientRect();
    pos.set(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl"
      onPointerDown={(e) => {
        setTouched(true);
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        window.clearTimeout(resumeTimer.current);
        moveTo(e.clientX);
      }}
      onPointerUp={releaseLater}
      onPointerCancel={releaseLater}
      onPointerMove={(e) => e.buttons && moveTo(e.clientX)}
      role="slider"
      aria-label={`${title}: SketchUp model compared with final render`}
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          setTouched(true);
          releaseLater();
          pos.set(Math.min(100, Math.max(0, pos.get() + (e.key === 'ArrowLeft' ? -5 : 5))));
        }
      }}
    >
      <img src={src(id, 'sketch')} alt={`${title} SketchUp model`} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <motion.img
        src={src(id, 'render')}
        alt={`${title} final render`}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: clip }}
        draggable={false}
      />

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11.5px] font-bold uppercase tracking-wide text-zinc-900 shadow">
        SketchUp model
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-zinc-950/85 px-2.5 py-1 text-[11.5px] font-bold uppercase tracking-wide text-emerald-300 shadow">
        Final render
      </span>
      <span className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-md bg-zinc-950/80 px-2 py-1 text-[12px] font-medium text-zinc-100">
        <span className="size-1.5 rounded-full bg-emerald-400" />
        {title} · {tool}
      </span>

      <motion.div className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]" style={{ left }}>
        <div className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-zinc-950/70 text-white backdrop-blur">
          <ChevronsLeftRight className="size-5" />
        </div>
      </motion.div>
    </div>
  );
};

/* One row of renders sliding sideways forever (pure CSS, the list is doubled so the loop is seamless). */
const RenderRow: React.FC<{ ids: string[]; reverse?: boolean }> = ({ ids, reverse }) => (
  <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
    <div className={`marquee-track flex w-max gap-3 pr-3 ${reverse ? 'marquee-reverse' : ''}`}>
      {[...ids, ...ids].map((id, i) => (
        <img
          key={i}
          src={shot(id, true)}
          alt={i < ids.length ? 'Interior render' : ''}
          aria-hidden={i >= ids.length}
          loading="lazy"
          decoding="async"
          width={480}
          height={272}
          className="h-36 w-auto shrink-0 rounded-xl border border-zinc-800 object-cover sm:h-48"
          draggable={false}
        />
      ))}
    </div>
  </div>
);

export const SketchToRenderShowcase: React.FC = () => {
  const pair = SKETCH_PAIRS[0];
  const ids = RENDER_NAMES.map(([id]) => id);
  const half = Math.ceil(ids.length / 2);

  return (
    <div className="w-full">
      <div className="mb-4 px-3 text-center sm:px-4">
        <h2 className="h2 !text-white">
          You can create these <span className="whitespace-nowrap text-emerald-400">in 15 days</span>
        </h2>
      </div>

      <div className="mx-auto max-w-3xl px-3 sm:px-4">
        <CompareSlider id={pair.id} title={pair.title} tool={pair.tool} onDone={() => {}} />
      </div>

      <div className="mt-5 space-y-3">
        <RenderRow ids={ids.slice(0, half)} />
        <RenderRow ids={ids.slice(half)} reverse />
      </div>
    </div>
  );
};
