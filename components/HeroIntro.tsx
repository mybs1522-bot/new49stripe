import React from 'react';
import { ArrowRight, Check, Lock } from 'lucide-react';
import { HeroReelPlayer } from './HeroReelPlayer';
import { FRONT_END_PRICE, FRONT_END_ORIGINAL_PRICE } from '../constants';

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
      <span>75% OFF today</span>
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
  /** Countdown shown next to the price; pass a self-ticking node so the hero itself does not re-render every second. */
  timer?: React.ReactNode;
};

/* The 3 software the bundle teaches; sits on a dark strip right under the hero (the logos are white). */
export const CourseLogos: React.FC = () => (
  <section className="bg-slate-950 px-4 py-6 text-white">
    <p className="text-center text-[12px] font-bold uppercase tracking-[0.18em] text-slate-400">3 courses included</p>
    <div className="mx-auto mt-4 flex max-w-xl items-center justify-center gap-6 sm:gap-12">
      <span className="flex items-center gap-2">
        <img src="/logos/sketchup.svg" alt="" className="size-8 sm:size-9" width={36} height={36} />
        <span className="text-[19px] font-bold tracking-tight sm:text-[22px]">SketchUp</span>
      </span>
      <img src="/logos/vray.svg" alt="V-Ray" className="h-9 w-auto sm:h-11" width={95} height={36} />
      <img src="/logos/d5.png" alt="D5 Render" className="h-9 w-auto sm:h-11" width={90} height={36} />
    </div>
  </section>
);

export const HeroIntro: React.FC<HeroIntroProps> = ({ price, originalPrice, onCta, staticPreview = false, ctaRef, timer }) => (
  <div className="mx-auto max-w-xl text-center">
    {/* Badge: the money promise */}
    <div className={`mb-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5${anim(1, staticPreview)}`}>
      <span className="text-balance text-[13px] font-semibold leading-snug text-emerald-800">
        💰 Start charging $500–$1,500 for designing and rendering.
      </span>
    </div>

    {/* Main headline (min-height keeps the page from jumping when the font arrives) */}
    <h1 className={`mb-3 min-h-[106px] font-display font-bold tracking-[-0.03em] text-slate-950 sm:min-h-0${anim(2, staticPreview)}`}>
      <span className="block text-[1.4rem] leading-[1.15] tracking-[-0.02em] sm:text-4xl">We will teach you to Design</span>
      <span className="mt-1 block text-[2.25rem] leading-[1.04] text-emerald-600 sm:text-6xl">
        <span className="block sm:inline">Homes, Offices </span>
        <span className="block sm:inline"><span className="text-slate-950">&amp;</span> Villas</span>
      </span>
    </h1>

    <p className={`mb-5 text-[17px] font-medium text-slate-600 sm:text-xl${anim(3, staticPreview)}`}>
      and get Project Leads worldwide.
    </p>

    {/* Sales video */}
    <div className={anim(4, staticPreview).trim()}>
      <HeroReelPlayer aspect="landscape" staticPreview={staticPreview} {...HERO_VIDEO} />
      <p className="-mt-2 mb-5 text-[15px] font-semibold text-slate-800">
        Learn Complete Interior &amp; Exterior Design in one package.
      </p>
    </div>

    {/* Above-the-fold buy button (a real link, so it works even before JavaScript loads) */}
    <div className={`mx-auto max-w-md${anim(4, staticPreview)}`}>
      {/* Price cut + timer */}
      <div className="mb-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
        <span className="flex items-baseline gap-2">
          <span className="relative text-[20px] font-bold text-slate-400">
            {originalPrice}
            <span className="absolute left-[-6%] top-1/2 h-[2.5px] w-[112%] -rotate-12 rounded-full bg-red-500" aria-hidden />
          </span>
          <span className="font-display text-[32px] font-extrabold leading-none text-slate-950">{price}</span>
          <span className="rounded-md bg-red-50 px-1.5 py-0.5 text-[12px] font-bold text-red-600">75% OFF</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-[13px] font-bold text-white">
          <span className="relative flex size-2 shrink-0">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-white" />
          </span>
          Ends in <span className="tnum inline-block min-w-[62px] text-left">{timer ?? '--:--:--'}</span>
        </span>
      </div>

      <a ref={ctaRef} href="/checkout" onClick={onCta} className="btn-cta group flex-col gap-0.5 px-5 py-3.5">
        <span className="flex items-center gap-2 text-[17px] font-extrabold tracking-tight">
          Get 3 Courses + Freelance Projects
          <ArrowRight size={19} className="shrink-0 stroke-[2.75] transition-transform group-hover:translate-x-0.5" />
        </span>
        <span className="text-[12px] font-medium text-emerald-50/90">
          <span className="line-through opacity-80">{originalPrice}</span> {price} · One-time payment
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
        <HeroIntro staticPreview price={'$' + FRONT_END_PRICE} originalPrice={'$' + FRONT_END_ORIGINAL_PRICE} />
      </section>
    </main>
  </div>
);
