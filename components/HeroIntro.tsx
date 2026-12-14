import React from 'react';
import { ArrowRight, Check, Lock, Star } from 'lucide-react';
import { HeroReelPlayer } from './HeroReelPlayer';

/*
 * Offer bar + above-the-fold hero. Rendered twice:
 *  - at build time into index.html (scripts/prerender.mjs), so phones paint the headline, video poster and
 *    buy button before any JavaScript has loaded (the button is a real link to /checkout, so it works then too);
 *  - by React as usual. When the build-time copy was shown, React's copy skips the entrance animation,
 *    because the visitor already saw it play.
 */

declare global {
  interface Window { __PRERENDERED__?: boolean }
}

const anim = (n: number, staticPreview: boolean) =>
  staticPreview || typeof window === 'undefined' || !window.__PRERENDERED__ ? ` phone-landing-${n}` : '';

export const HERO_VIDEO = {
  src: 'https://vz-51ff2d50-cfd.b-cdn.net/3c7fcde8-d05d-4877-adc3-670947e72db3/play_360p.mp4',
  srcHd: 'https://vz-51ff2d50-cfd.b-cdn.net/3c7fcde8-d05d-4877-adc3-670947e72db3/play_720p.mp4',
  srcLow: 'https://vz-51ff2d50-cfd.b-cdn.net/3c7fcde8-d05d-4877-adc3-670947e72db3/play_240p.mp4',
  poster: '/landing/hero-video-poster.webp',
  bunnyEmbed: 'https://iframe.mediadelivery.net/embed/494628/3c7fcde8-d05d-4877-adc3-670947e72db3',
};

/* Slim offer bar at the very top. The timer is filled in by React; the build-time copy shows a placeholder of the same width. */
export const OfferBar: React.FC<{ timer?: string }> = ({ timer }) => (
  <div className="bg-slate-950 text-white">
    <div className="mx-auto flex max-w-2xl items-center justify-center gap-2 px-4 py-2 text-[13px] font-semibold">
      <span className="relative flex size-2 shrink-0">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-75" />
        <span className="relative inline-flex size-2 rounded-full bg-red-500" />
      </span>
      <span>66% OFF today</span>
      <span className="text-slate-500">•</span>
      <span className="text-slate-300">Ends in</span>
      <span className="tnum inline-block min-w-[66px] rounded-md bg-red-600 px-1.5 py-0.5 text-center font-bold">
        {timer ?? '--:--:--'}
      </span>
    </div>
  </div>
);

type HeroIntroProps = {
  price: string;
  originalPrice: string;
  onCta?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  staticPreview?: boolean;
  ctaRef?: React.Ref<HTMLAnchorElement>;
};

const AVATARS = [
  { l: 'E', c: '#059669' },
  { l: 'D', c: '#0f172a' },
  { l: 'O', c: '#ea580c' },
  { l: 'M', c: '#2563eb' },
  { l: 'S', c: '#7c3aed' },
];

export const HeroIntro: React.FC<HeroIntroProps> = ({ price, originalPrice, onCta, staticPreview = false, ctaRef }) => (
  <div className="mx-auto max-w-xl text-center">
    {/* Badge: the money promise */}
    <div className={`mb-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5${anim(1, staticPreview)}`}>
      <span className="text-balance text-[13px] font-semibold leading-snug text-emerald-800">
        💰 Start charging $500–$1,500 for designing and rendering.
      </span>
    </div>

    {/* Main headline (min-height keeps the page from jumping when the font arrives) */}
    <h1 className={`mb-3 min-h-[118px] font-display font-bold tracking-[-0.03em] text-slate-950 sm:min-h-0${anim(2, staticPreview)}`}>
      <span className="block text-[2.25rem] leading-[1.04] sm:text-6xl">Learn to Design</span>
      <span className="mt-1 block text-[2.25rem] leading-[1.04] text-emerald-600 sm:text-6xl">
        <span className="block sm:inline">Homes, Offices </span>
        <span className="block sm:inline"><span className="text-slate-950">&amp;</span> Villas</span>
      </span>
    </h1>

    <p className={`mb-4 text-[17px] font-medium text-slate-600 sm:text-xl${anim(3, staticPreview)}`}>
      and show real 3D to clients.
    </p>

    {/* Social proof directly under the promise */}
    <div className={`mb-5 flex items-center justify-center gap-2.5${anim(3, staticPreview)}`}>
      <div className="flex -space-x-2">
        {AVATARS.map((a) => (
          <span key={a.l} className="flex size-7 items-center justify-center rounded-full text-[11px] font-bold text-white ring-2 ring-white" style={{ background: a.c }}>
            {a.l}
          </span>
        ))}
      </div>
      <div className="text-left leading-tight">
        <div className="flex gap-px text-amber-400">
          {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} className="fill-amber-400" />)}
        </div>
        <span className="text-[13px] font-semibold text-slate-700">50,000+ Students Worldwide</span>
      </div>
    </div>

    {/* Sales video */}
    <div className={anim(4, staticPreview).trim()}>
      <HeroReelPlayer aspect="landscape" staticPreview={staticPreview} {...HERO_VIDEO} />
      <p className="-mt-2 mb-5 text-[15px] font-semibold text-slate-800">
        Learn Complete Interior &amp; Exterior Design in one package.
      </p>
    </div>

    {/* Above-the-fold buy button (a real link, so it works even before JavaScript loads) */}
    <div className={`mx-auto max-w-md${anim(4, staticPreview)}`}>
      <a ref={ctaRef} href="/checkout" onClick={onCta} className="btn-cta group flex-col gap-0.5 px-5 py-3.5">
        <span className="flex items-center gap-2 text-[17px] font-extrabold tracking-tight">
          Get Instant Access — {price}
          <ArrowRight size={19} className="shrink-0 stroke-[2.75] transition-transform group-hover:translate-x-0.5" />
        </span>
        <span className="text-[12px] font-medium text-emerald-50/90">
          <span className="line-through opacity-80">{originalPrice}</span> · 66% OFF · One-time payment
        </span>
      </a>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] font-medium text-slate-600">
        <span className="inline-flex items-center gap-1"><Check size={15} className="stroke-[3] text-emerald-600" />Lifetime Access</span>
        <span className="inline-flex items-center gap-1"><Check size={15} className="stroke-[3] text-emerald-600" />7-Day Money-Back Guarantee</span>
        <span className="inline-flex items-center gap-1"><Lock size={13} className="text-slate-500" />Secure checkout</span>
      </div>
    </div>
  </div>
);

/* Same wrappers as LandingPage, so the build-time copy sits exactly where React's will. */
export const HeroPrerenderShell: React.FC = () => (
  <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-clip">
    <OfferBar />
    <main>
      <section className="bg-gradient-to-b from-slate-50 to-white px-4 pb-8 pt-6 sm:pt-10">
        <HeroIntro staticPreview price="$27" originalPrice="$79" />
      </section>
    </main>
  </div>
);
