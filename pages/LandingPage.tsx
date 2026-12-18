import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, X, ChevronDown, ArrowRight, Zap, Gift, MessageCircle, Check, ShieldCheck, Lock, Users, Layers, Rocket, Headset, Sparkles } from 'lucide-react';
import { FRONT_END_COURSES, FRONT_END_PRICE, FRONT_END_ORIGINAL_PRICE } from '../constants';
import { useCurrency } from '../contexts/CurrencyContext';
import { HeroIntro, OfferBar, CourseLogos } from '../components/HeroIntro';
import { trackMeta } from '../lib/meta';
import { AnimatedPriceSlash } from '../components/AnimatedPriceSlash';
// below-the-fold pieces that use the animation library load in their own file, after the first screen
const LiveClassesBanner = React.lazy(() => import('../components/PromoBanners').then((m) => ({ default: m.LiveClassesBanner })));
const RendersBanner = React.lazy(() => import('../components/PromoBanners').then((m) => ({ default: m.RendersBanner })));
const SketchToRenderShowcase = React.lazy(() => import('../components/SketchToRender').then((m) => ({ default: m.SketchToRenderShowcase })));
import TeamSection from '../components/ui/team';
import {
  Logo,
  WHO_IS_THIS_FOR, TRANSFORMATION_STORIES,
  FREE_BONUSES, TESTIMONIALS_LANDING, FAQ_ITEMS_LANDING,
  SocialCommentsSlider
} from './LandingHelpers';

const getSameDayDate = () => {
  const d = new Date();
  const day = d.getDate();
  const month = d.toLocaleString('en-US', { month: 'short' });
  const s = ['th', 'st', 'nd', 'rd'];
  const v = day % 100;
  const suffix = s[(v - 20) % 10] || s[v] || s[0];
  return `${day}${suffix} ${month}`;
};

/* ─── Sticky-bar label that flips between two calls to action ─── */
const STICKY_LABELS = ['Get Access', 'Start Today'];
const RotatingCtaLabel = () => (
  /* pure CSS (see .cta-flip in index.css): same slide-up swap, without loading an animation library */
  <span className="relative inline-grid overflow-hidden" aria-live="off">
    {STICKY_LABELS.map((l, n) => (
      <span key={l} className={`cta-flip col-start-1 row-start-1 whitespace-nowrap text-center${n ? ' cta-flip-2' : ''}`} aria-hidden={n ? true : undefined}>{l}</span>
    ))}
  </span>
);

/* ─── Shared section heading ─── */
const SectionHead = ({
  eyebrow,
  title,
  sub,
  dark = false,
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  sub?: React.ReactNode;
  dark?: boolean;
}) => (
  <div className="mx-auto mb-7 max-w-xl text-center">
    <span className={`eyebrow rounded-full px-3 py-1.5 ${dark ? 'bg-white/10 text-emerald-300' : 'bg-emerald-50 text-emerald-700'}`}>{eyebrow}</span>
    <h2 className={`h2 mt-3 ${dark ? '!text-white' : ''}`}>{title}</h2>
    {sub && <p className={`mt-2.5 text-[15px] leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{sub}</p>}
  </div>
);

const two = (v: number) => v.toString().padStart(2, '0');

/* ─── Countdown: each display ticks by itself, so the rest of the page does not re-render every second ─── */
const calcTimeLeft = () => {
  const D = (3 * 3600 + 36 * 60 + 20) * 1000, r = D - (Date.now() % D);
  return { h: Math.floor((r / 3600000) % 24), m: Math.floor((r / 60000) % 60), s: Math.floor((r / 1000) % 60) };
};
const useCountdownText = () => {
  const [t, setT] = useState(calcTimeLeft);
  useEffect(() => { const id = window.setInterval(() => setT(calcTimeLeft()), 1000); return () => window.clearInterval(id); }, []);
  return `${two(t.h)}:${two(t.m)}:${two(t.s)}`;
};
const CountdownText = () => <>{useCountdownText()}</>;
const LiveOfferBar = () => <OfferBar timer={useCountdownText()} />;

/* ─── Main offer box: urgency, price, big green button, trust ─── */
const CtaWithTimer = ({
  showTimer = true,
  onClick,
  variant = 'default',
  title = 'Get All 4 Courses Now',
}: {
  showTimer?: boolean;
  onClick: () => void;
  variant?: 'default' | 'dark' | 'white';
  title?: string;
}) => {
  const isDark = variant === 'dark';
  return (
    <div
      className={`mx-auto max-w-md rounded-3xl border p-4 text-center sm:p-5 ${
        isDark
          ? 'border-slate-700 bg-slate-900 text-white'
          : 'border-slate-200 bg-white text-slate-950 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)]'
      }`}
    >
      <div className="flex flex-col items-center gap-3">
        {/* Urgency row */}
        <div
          className={`flex w-full items-center justify-between gap-2 rounded-2xl px-3 py-2 ${
            isDark ? 'bg-slate-950/70 text-slate-200' : 'bg-red-50 text-red-900'
          }`}
        >
          <span className="flex min-w-0 items-center gap-2 text-left text-[13px] font-semibold leading-tight">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-red-500" />
            </span>
            <span>
              Offer ends <span className="whitespace-nowrap">{getSameDayDate()}</span>
            </span>
          </span>
          {showTimer && (
            <span className="tnum shrink-0 rounded-lg bg-red-600 px-2 py-1 text-[13px] font-bold text-white">
              <CountdownText />
            </span>
          )}
        </div>

        <AnimatedPriceSlash isDark={isDark} />

        <button onClick={onClick} className="btn-cta group cursor-pointer select-none gap-2 px-5 py-4 text-[17px] font-extrabold tracking-tight">
          <span>{title}</span>
          <ArrowRight size={19} className="shrink-0 stroke-[2.75] transition-transform group-hover:translate-x-0.5" />
        </button>

        <div className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          <span className="inline-flex items-center gap-1"><Check size={15} className="shrink-0 stroke-[3] text-emerald-500" />Instant Access</span>
          <span className="inline-flex items-center gap-1"><Check size={15} className="shrink-0 stroke-[3] text-emerald-500" />Free AI Software</span>
          <span className="inline-flex items-center gap-1"><Check size={15} className="shrink-0 stroke-[3] text-emerald-500" />7-Day Money-Back</span>
        </div>
        <div className={`-mt-1 flex items-center justify-center gap-1.5 text-[12px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          <Lock size={12} className="shrink-0" /> Secure checkout · One-time payment
        </div>
      </div>
    </div>
  );
};

/* ─── Slim button + one reassurance line, for between sections (keeps the big box from repeating) ─── */
const InlineCta = ({ onClick, label, dark = false }: { onClick: () => void; label: string; dark?: boolean }) => {
  const { formatPrice } = useCurrency();
  return (
    <div className="mx-auto mt-7 max-w-md text-center">
      <button onClick={onClick} className="btn-cta group cursor-pointer select-none gap-2 px-5 py-3.5 text-[16px] font-extrabold tracking-tight">
        <span>{label}</span>
        <ArrowRight size={18} className="shrink-0 stroke-[2.75] transition-transform group-hover:translate-x-0.5" />
      </button>
      <p className={`mt-2.5 text-[13px] font-medium ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
        <span className="line-through">{formatPrice(FRONT_END_ORIGINAL_PRICE)}</span>{' '}
        <strong className={dark ? 'text-white' : 'text-slate-900'}>{formatPrice(FRONT_END_PRICE)}</strong> one-time · 7-day money-back guarantee
      </p>
    </div>
  );
};

/* ─── FLUID CHANGING AUDIENCE TEXT ─── */
const ChangingAudienceText: React.FC = () => {
  const audiences = [
    'Newcomers',
    'Students',
    'Interior Designers',
    'Architects',
    'Contractors',
    'Freelancers',
    'Civil Engineers',
    '3D Artists'
  ];
  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % audiences.length);
        setIsTransitioning(false);
      }, 220);
    }, 2200);
    return () => clearInterval(timer);
  }, [audiences.length]);

  return (
    <div className="mb-4 flex flex-wrap items-center justify-center gap-2 px-2 text-[15px] font-medium text-slate-600">
      <span>This course is perfect for</span>
      <span className="inline-flex h-8 min-w-[160px] items-center justify-center overflow-hidden rounded-full bg-slate-950 px-3.5 font-bold text-white">
        <span
          className={`inline-block transition-transform transition-opacity duration-200 ease-out ${
            isTransitioning ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >
          {audiences[index]}
        </span>
      </span>
    </div>
  );
};

/* ─── Autoplaying muted video that only downloads when it is about to scroll into view ─── */
const LazyAutoplayVideo: React.FC<{ src: string; className?: string }> = ({ src, className }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (!('IntersectionObserver' in window)) { setNear(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); v.play().catch(() => {}); } else if (!v.paused) v.pause();
    }, { rootMargin: '400px 0px' });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      autoPlay
      loop
      muted
      playsInline
      preload={near ? 'auto' : 'none'}
      className={className}
    />
  );
};

/* ─── Value stack: everything in the bundle added up against today's price ─── */
const ValueStack: React.FC = () => {
  const { formatPrice } = useCurrency();
  const coursesValue = FRONT_END_COURSES.reduce((sum, c) => sum + (c.originalPrice || 0), 0);
  const bonusRows = FREE_BONUSES.filter((b) => /^\$[\d,]+$/.test(b.worth));
  const total = coursesValue + bonusRows.reduce((sum, b) => sum + Number(b.worth.replace(/[^\d]/g, '')), 0);
  return (
    <div className="mx-auto mb-6 max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)]">
      <div className="bg-slate-950 px-4 py-3 text-center">
        <span className="eyebrow text-emerald-300">Everything you get today</span>
      </div>
      <ul className="divide-y divide-slate-100 px-4">
        <li className="flex items-center justify-between gap-3 py-3">
          <span className="flex items-start gap-2.5 text-[15px] font-semibold leading-snug text-slate-900">
            <Check className="mt-0.5 size-[18px] shrink-0 stroke-[3] text-emerald-600" />All 4 Courses: SketchUp, V-Ray, D5 &amp; AI for Designers
          </span>
          <span className="tnum shrink-0 text-[14px] font-medium text-slate-400 line-through">{formatPrice(coursesValue)}</span>
        </li>
        {bonusRows.map((b) => (
          <li key={b.id} className="flex items-center justify-between gap-3 py-3">
            <span className="flex items-start gap-2.5 text-[15px] font-semibold leading-snug text-slate-900">
              <Check className="mt-0.5 size-[18px] shrink-0 stroke-[3] text-emerald-600" />{b.title}
            </span>
            <span className="tnum shrink-0 text-[14px] font-medium text-slate-400 line-through">{b.worth}</span>
          </li>
        ))}
      </ul>
      <div className="m-3 mt-1 flex items-center justify-between rounded-2xl bg-emerald-50 px-4 py-3">
        <div>
          <div className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">Total value</div>
          <div className="tnum font-display text-xl font-bold text-slate-400 line-through">
            {formatPrice(total).replace(/\d+/, (n) => Number(n).toLocaleString('en-US'))}+
          </div>
        </div>
        <div className="text-right">
          <div className="text-[12px] font-bold uppercase tracking-wide text-emerald-700">Your price today</div>
          <div className="tnum font-display text-4xl font-bold leading-none text-slate-950">{formatPrice(FRONT_END_PRICE)}</div>
        </div>
      </div>
    </div>
  );
};

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const heroCtaRef = useRef<HTMLAnchorElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  // Sticky buy bar appears once the hero button has scrolled away (no doubled CTAs on the first screen)
  useEffect(() => {
    const el = heroCtaRef.current;
    if (!el || !('IntersectionObserver' in window)) { setShowSticky(true); return; }
    const io = new IntersectionObserver(([e]) => setShowSticky(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [showExitModal, setShowExitModal] = useState(false);
  const [hasShownExitModal, setHasShownExitModal] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    trackMeta('ViewContent', {
      content_name: 'Avada Design — SketchUp + V-Ray + D5 Render AI',
      value: FRONT_END_PRICE,
      currency: 'USD'
    });
  }, []);

  // Exit-Intent Trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownExitModal) {
        setShowExitModal(true);
        setHasShownExitModal(true);
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);

    // Phones have no mouse: treat a quick flick back toward the top, after reading 40%+ of the page, as leaving
    let lastY = window.scrollY, lastT = performance.now();
    const onScroll = () => {
      const y = window.scrollY, t = performance.now();
      const speed = (lastY - y) / Math.max(t - lastT, 1); // px per ms, positive when scrolling up
      const depth = y / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      lastY = y; lastT = t;
      let seen = false;
      try { seen = sessionStorage.getItem('exitShown') === '1'; } catch { /* ignore */ }
      if (!hasShownExitModal && !seen && speed > 3 && depth > 0.4) {
        try { sessionStorage.setItem('exitShown', '1'); } catch { /* ignore */ }
        setShowExitModal(true);
        setHasShownExitModal(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [hasShownExitModal]);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (showExitModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showExitModal]);


  const openPaymentModal = () => {
    setShowExitModal(false);
    trackMeta('InitiateCheckout', { value: FRONT_END_PRICE, currency: 'USD' });
    navigate('/checkout');
  };

  const ctaClick = (e: React.MouseEvent<HTMLAnchorElement>) => { e.preventDefault(); openPaymentModal(); };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-clip">
      <LiveOfferBar />
      <main>

        {/* ═══ 1. HERO ═══ */}
        <section className="bg-gradient-to-b from-slate-50 to-white px-4 pb-8 pt-6 sm:pt-10">
          <HeroIntro
            price={formatPrice(FRONT_END_PRICE)}
            originalPrice={formatPrice(FRONT_END_ORIGINAL_PRICE)}
            onCta={ctaClick}
            ctaRef={heroCtaRef}
            timer={<CountdownText />}
          />

        </section>

        {/* ═══ 1-. THE 4 COURSES: LOGOS ═══ */}
        <CourseLogos />

        {/* ═══ 1a. WE HELP YOU TO ═══ */}
        <section className="bg-slate-50 px-4 py-12 sm:py-16">
          <h2 className="text-balance text-center font-display text-[30px] font-bold leading-tight text-slate-950 sm:text-[38px]">We Help You To</h2>
          <div className="mx-auto mt-7 max-w-3xl space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { e: '💼', t: 'Get a Better Job', d: 'Higher-paying design roles' },
                { e: '🏢', t: 'Own Design Firm', d: 'Freelance & studio projects' },
              ].map(({ e, t, d }) => (
                <div key={t} className="flex items-start gap-4 rounded-2xl border-2 border-[#fde047] bg-white p-5">
                  <span className="text-[26px] leading-none" aria-hidden>{e}</span>
                  <div>
                    <h3 className="text-[17px] font-bold text-slate-950">{t}</h3>
                    <p className="mt-0.5 text-[14.5px] text-slate-500">{d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-4 rounded-2xl border-2 border-[#fdba74] bg-[#fff6ec] p-5">
              <span className="text-[26px] leading-none" aria-hidden>🎨</span>
              <div>
                <h3 className="text-[17px] font-bold text-slate-950">3 Interior Design Freelance Projects</h3>
                <p className="mt-1 text-[14.5px] text-slate-500">Freelance paid projects to every student to gather real experience</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#f97316] px-4 py-1.5 text-[15px] font-bold text-white">Worth $200</span>
                  <span className="flex items-center gap-1.5 text-[13.5px] font-semibold text-emerald-700">
                    <ShieldCheck size={16} className="shrink-0" /> Certificate on Completion
                  </span>
                </div>
              </div>
            </div>

            {/* the main reason people join: highlighted */}
            <div className="relative rounded-2xl border-2 border-slate-950 bg-slate-950 px-5 pb-6 pt-7 text-center text-white shadow-[4px_4px_0_#f97316]">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-slate-950 bg-amber-300 px-3 py-0.5 text-[11px] font-black uppercase tracking-wider text-slate-950">
                ⭐ #1 reason people join us
              </span>
              <p className="text-balance font-display text-[24px] font-bold leading-[1.15] sm:text-[30px]">
                What you pay us, <span className="text-amber-300">we give you back in 30 days</span> in freelance projects
              </p>
              <p className="text-pretty mx-auto mt-3 max-w-lg text-[15.5px] leading-relaxed text-slate-300">
                These projects build your <strong className="font-bold text-white">connections</strong> and <strong className="font-bold text-white">references</strong> in the industry. Most people join us for this reason.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 2. THE "WHY" STORY (PDR) ═══ */}
        <section className="px-4 pb-10 pt-2">
          <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.35)] sm:p-7">
            <p className="text-[17px] font-bold text-slate-950">
              Learn <span className="text-emerald-700">PDR</span> — Planning, Designing &amp; Rendering
            </p>
            <ul className="mt-4 space-y-2.5">
              {[
                <>One bundle. Everything included. Only <strong className="text-slate-950">{formatPrice(FRONT_END_PRICE)}</strong></>,
                <>Lifetime Access With Updates</>,
                <>In Architecture and Design, <strong className="text-slate-950">Planning, Design and Rendering</strong> matter the most</>,
                <>The question isn't <em>if</em> you can. It's <strong className="text-red-600">how to do it FASTER?</strong></>,
                <>A complete blueprint, from software basics to client-ready renders</>,
                <>Designed to make you <span className="font-bold text-slate-950 underline decoration-emerald-400 decoration-2 underline-offset-4">job or business ready in just 15 days</span></>,
              ].map((t, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[15.5px] leading-snug text-slate-700">
                  <Check size={18} className="mt-0.5 shrink-0 stroke-[3] text-emerald-600" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            {/* highlighted: the asset library */}
            <div className="relative mt-5 flex items-center gap-3.5 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 p-4 pt-5">
              <span className="absolute -top-2.5 left-4 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10.5px] font-black uppercase tracking-wider text-slate-950">Included free</span>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-2xl">🎁</span>
              <p className="text-[16px] leading-snug text-slate-800">
                <span className="block font-display text-[26px] font-extrabold leading-none text-slate-950">10,000+</span>
                Models, Materials &amp; Textures
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 4. STUDENT WORK: SKETCHUP → RENDER ═══ */}
        <section className="bg-slate-950 py-12 text-white sm:py-16">
          <React.Suspense fallback={<div className="min-h-[640px]" />}><SketchToRenderShowcase /></React.Suspense>
          <div className="px-4">
            <InlineCta onClick={openPaymentModal} label="I Want to Make Renders Like These" dark />
          </div>
        </section>

        {/* ═══ 7. THE 4 COURSES ═══ */}
        <section className="px-4 py-12 sm:py-16">
          <SectionHead eyebrow="📚 Complete 4-course pipeline, AI in every step" title="SketchUp + V-Ray + D5 Render + AI in One Access Pass" />

          <div className="mx-auto grid max-w-xl gap-3.5 lg:max-w-6xl lg:grid-cols-4">
            {FRONT_END_COURSES.map((c) => (
              <div key={c.id} className="flex gap-3.5 rounded-3xl border border-slate-200 bg-white p-3 shadow-[0_14px_40px_-28px_rgba(15,23,42,0.45)] lg:flex-col">
                <div className="relative size-[116px] shrink-0 overflow-hidden rounded-2xl bg-slate-100 lg:aspect-square lg:size-auto">
                  <img src={c.imageUrl} alt={c.title} className="h-full w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
                </div>
                <div className="min-w-0 flex-1 py-0.5">
                  <div className="mb-1 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[12px] font-semibold text-white">{c.software}</span>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[12px] font-semibold text-emerald-700">{c.students} learners</span>
                  </div>
                  <h3 className="font-display text-[17px] font-bold leading-tight text-slate-950">{c.title}</h3>
                  <p className="mt-1 line-clamp-2 text-[14px] leading-snug text-slate-600">{c.description}</p>
                  <ul className="mt-2 space-y-1">
                    {c.learningPoints.slice(0, 4).map((pt) => (
                      <li key={pt} className="flex items-start gap-1.5 text-[13.5px] leading-snug text-slate-700">
                        <Check size={15} className="mt-px shrink-0 stroke-[3] text-emerald-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-[13px] font-semibold text-slate-500">
                    <span className="line-through">{formatPrice(c.originalPrice)}</span>{' '}
                    <span className="text-emerald-700">· Included in {formatPrice(FRONT_END_PRICE)}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ 7b. AI IN EVERY STEP OF THE WORKFLOW ═══ */}
        <section className="cv-auto relative overflow-hidden bg-slate-950 px-4 py-12 text-white sm:py-16">
          <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[640px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-3xl" />
          <div className="relative">
            <SectionHead
              dark
              eyebrow={<><Sparkles size={14} /> AI built into every step</>}
              title={<>Design <span className="text-emerald-300">faster with AI</span>, the correct way</>}
              sub="AI is not a shortcut that replaces design skill. We teach you where it actually saves time in a real project, and where you still need your own eye."
            />
            <ol className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { n: '01', t: 'Concept', tool: 'AI for Designers', d: 'Mood boards, style options and layout ideas for the client brief in minutes, not days.' },
                { n: '02', t: 'Model', tool: 'SketchUp + AI', d: 'Turn a sketch or reference photo into a starting model, then refine it with real dimensions.' },
                { n: '03', t: 'Render', tool: 'V-Ray + D5 AI', d: 'AI lighting, materials, denoising and upscaling for clean 4K renders in a fraction of the time.' },
                { n: '04', t: 'Present', tool: 'D5 AI', d: 'Swap moods, seasons and finishes live while the client watches, and close the project faster.' },
              ].map(({ n, t, tool, d }) => (
                <li key={n} className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[13px] font-bold text-emerald-300">{n}</span>
                    <span className="rounded-full bg-gradient-to-r from-fuchsia-500/25 to-emerald-400/25 px-2.5 py-1 text-[11.5px] font-semibold text-white ring-1 ring-white/15">{tool}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[22px] font-bold tracking-tight">{t}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-300">{d}</p>
                </li>
              ))}
            </ol>
            <InlineCta onClick={openPaymentModal} label="Learn the AI Design Workflow" dark />
          </div>
        </section>

        {/* ═══ 2b. SOCIAL PROOF: 50,000+ STUDENTS ═══ */}
        <section className="px-4 pb-10 pt-0">
          {/* Proof strip: one row on phones */}
          <div className="mx-auto mb-7 grid max-w-xl grid-cols-4 divide-x divide-slate-100 rounded-2xl border border-slate-200 bg-white py-3 shadow-[0_12px_32px_-24px_rgba(15,23,42,0.45)]">
            {[
              { Icon: Users, k: '50,000+', v: 'Students worldwide', c: 'bg-emerald-50 text-emerald-600' },
              { Icon: Layers, k: '4 in 1', v: 'SketchUp, V‑Ray, D5 & AI', c: 'bg-sky-50 text-sky-600' },
              { Icon: Rocket, k: '15 Days', v: 'To job or business ready', c: 'bg-amber-50 text-amber-600' },
              { Icon: Headset, k: '24/7', v: 'WhatsApp support', c: 'bg-green-50 text-green-600' },
            ].map(({ Icon, k, v, c }) => (
              <div key={k} className="flex min-w-0 flex-col items-center px-1 text-center sm:px-2">
                <span className={`mb-1.5 flex size-8 items-center justify-center rounded-full sm:size-9 ${c}`}>
                  <Icon className="size-4 sm:size-[18px]" strokeWidth={2.25} aria-hidden="true" />
                </span>
                <div className="tnum font-display text-[15px] font-bold leading-tight text-slate-950 sm:text-lg">{k}</div>
                <div className="mt-0.5 text-[10.5px] font-medium leading-tight text-slate-500 sm:text-xs">{v}</div>
              </div>
            ))}
          </div>
            <div className="mx-auto max-w-3xl space-y-3">
              <p className="h2 text-center">50,000+ Students Worldwide</p>
              <img
                src="/landing/students-collage.webp"
                width={1200}
                height={675}
                alt="50,000+ Students Worldwide"
                className="h-auto w-full rounded-3xl border border-slate-200"
                loading="lazy"
              />
              <img
                src="/landing/student-success.webp"
                width={1200}
                height={250}
                alt="Student Success"
                className="h-auto w-full rounded-3xl border border-slate-200"
                loading="lazy"
              />
            </div>

        </section>

        {/* ═══ 3. WHAT STUDENTS WRITE ═══ */}
        <section className="cv-auto bg-slate-50 py-10">
          <SocialCommentsSlider />
        </section>

        {/* ═══ 5. WHAT YOU GET + FIRST OFFER BOX ═══ */}
        <section className="cv-auto px-4 py-12 sm:py-16">
          <SectionHead
            eyebrow="✅ You'll Get"
            title={<>Go from zero to <span className="text-emerald-600">client-ready 3D renders</span> in 15 days</>}
            sub="With SketchUp, V-Ray & D5 Render AI."
          />

          <div className="mx-auto max-w-xl">
            <ul className="mb-5 space-y-2.5 rounded-3xl bg-emerald-50 p-4 sm:p-5">
              {[
                'No design degree or experience needed',
                'Charge $2,000–$5,000+ for full design projects',
                `Lifetime access for a one-time ${formatPrice(FRONT_END_PRICE)}`,
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[16px] font-semibold leading-snug text-slate-950">
                  <span className="mt-px flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-600">
                    <Check className="size-3.5 stroke-[3.5] text-white" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {[
                { icon: '📐', title: 'All 4 Courses: SketchUp, V-Ray, D5 & AI for Designers' },
                { icon: '🛋️', title: '10,000+ Textures & 2,000+ 3D Models' },
                { icon: '⚡', title: 'Free / Student Software Download Links' },
                { icon: '📁', title: 'Freelance Interior Design Projects ($1,000 Value)' },
                { icon: '💬', title: '24/7 Dedicated WhatsApp Team Support' },
                { icon: '📜', title: 'Certified Digital Diploma & 7-Day Guarantee' },
              ].map((pt) => (
                <div key={pt.title} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[22px]">{pt.icon}</span>
                  <span className="text-[15px] font-semibold leading-snug text-slate-900">{pt.title}</span>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <ChangingAudienceText />
            </div>

            <CtaWithTimer onClick={openPaymentModal} title="Get All 4 Courses Now" />
          </div>
        </section>

        {/* ═══ 6. LEARN, WORK & EARN + LIVE CLASSES + RENDERS ═══ */}
        <section className="cv-auto bg-slate-50 px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-xl">
            <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-emerald-50 p-5 shadow-sm">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-[12px] font-bold uppercase tracking-wide text-white">Learn, Work &amp; Earn</span>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[12px] font-bold uppercase tracking-wide text-amber-900">Community Benefit</span>
              </div>
              <div className="flex items-start gap-3.5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-2xl">💼</span>
                <div>
                  <h3 className="font-display text-[19px] font-bold leading-snug text-slate-950">
                    $1,000 Worth of Freelance Projects to Every Student in Our Community
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
                    Don&apos;t just watch tutorials — get real freelance projects inside our community so you can <strong className="text-slate-950">Learn, Work &amp; Earn</strong> from day one.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <React.Suspense fallback={null}><LiveClassesBanner onClick={openPaymentModal} className="max-w-[500px] drop-shadow-sm" /></React.Suspense>
            </div>
            <div className="mt-4 flex justify-center">
              <React.Suspense fallback={null}><RendersBanner onClick={openPaymentModal} className="max-w-[480px] drop-shadow-sm" /></React.Suspense>
            </div>
          </div>
        </section>

        {/* ═══ 8. BONUSES + VALUE STACK + SECOND OFFER BOX ═══ */}
        <section className="cv-auto bg-slate-50 px-4 py-12 sm:py-16">
          <SectionHead
            eyebrow={<><Gift size={14} /> $1,426+ worth bonuses free today</>}
            title="Unlock 6 Exclusive Super-Bonuses"
          />

          <div className="mx-auto grid max-w-xl gap-3 lg:max-w-6xl lg:grid-cols-4">
            {FREE_BONUSES.map((b) => (
              <div key={b.id} className="rounded-3xl border border-slate-200 bg-white p-4">
                <div className="flex items-start gap-3">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-2xl">{b.icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11.5px] font-bold uppercase tracking-wide text-amber-900">{b.badge}</span>
                      <span className="text-[13px] font-medium text-slate-400 line-through">{b.worth}</span>
                      <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[11.5px] font-bold uppercase tracking-wide text-white">Free</span>
                    </div>
                    <h3 className="font-display text-[17px] font-bold leading-snug text-slate-950">{b.title}</h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-slate-600">{b.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <ValueStack />
            <CtaWithTimer onClick={openPaymentModal} title="Claim All 6 Free Bonuses" />
          </div>
        </section>

        {/* ═══ 9. TESTIMONIALS ═══ */}
        <section className="cv-auto px-4 py-12 sm:py-16">
          <SectionHead eyebrow="💬 Verified student reviews" title="What Designers & Architects Say" />

          <div className="mx-auto grid max-w-xl gap-3.5 lg:max-w-4xl lg:grid-cols-2">
            {TRANSFORMATION_STORIES.map((s) => (
              <div key={s.name} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_14px_40px_-28px_rgba(15,23,42,0.45)]">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-slate-900 font-bold text-white">{s.name.charAt(0)}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[15px] font-bold leading-tight text-slate-950">{s.name}</h3>
                    <span className="text-[13px] text-slate-500">{s.role}</span>
                  </div>
                  <div className="flex text-amber-400">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} className="fill-amber-400" />)}</div>
                </div>
                <div className="space-y-2">
                  <p className="rounded-2xl bg-rose-50 p-3 text-[14.5px] leading-relaxed text-slate-600">
                    <strong className="mb-0.5 block text-[12px] font-bold uppercase tracking-wide text-rose-600">Before</strong>{s.before}
                  </p>
                  <p className="rounded-2xl bg-emerald-50 p-3 text-[14.5px] leading-relaxed text-slate-800">
                    <strong className="mb-0.5 block text-[12px] font-bold uppercase tracking-wide text-emerald-700">After</strong>{s.after}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Swipeable reviews on phones, grid on desktop */}
          <div className="-mx-4 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-auto lg:grid lg:max-w-5xl lg:grid-cols-4 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
            {TESTIMONIALS_LANDING.slice(0, 8).map((t) => (
              <div key={t.name} className="flex w-[84%] max-w-[340px] shrink-0 snap-center flex-col justify-between rounded-3xl border border-slate-200 bg-white p-4 lg:w-auto">
                <div>
                  <div className="mb-2 flex text-amber-400">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} className="fill-amber-400" />)}</div>
                  <p className="text-[14.5px] leading-relaxed text-slate-700">"{t.content}"</p>
                </div>
                <div className="mt-3 border-t border-slate-100 pt-2.5">
                  <span className="block text-[14px] font-bold text-slate-950">{t.name}</span>
                  <span className="block text-[12.5px] text-slate-500">{t.role} · {t.location}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-[12.5px] font-medium text-slate-400 lg:hidden">Swipe for more reviews →</p>

          <InlineCta onClick={openPaymentModal} label="Get Job-Ready in 15 Days" />
        </section>

        {/* ═══ 10. D5 RENDER AI ═══ */}
        <section className="cv-auto bg-slate-50 px-4 py-12 sm:py-16">
          <SectionHead
            eyebrow="⚡ AI-Powered Rendering"
            title={<>Learn <span className="text-emerald-600">D5 Render AI</span></>}
            sub="Create stunning photorealistic renders in real-time — free AI tools that run locally on your system."
          />
          <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-lg">
            <LazyAutoplayVideo src="https://rendair-landingpage.s3.us-east-1.amazonaws.com/rendair-ai-chat-03-cc.mp4" className="block aspect-video h-auto w-full" />
          </div>
        </section>

        {/* ═══ 12. WHO IS THIS FOR ═══ */}
        <section className="cv-auto bg-slate-50 px-4 py-12 sm:py-16">
          <SectionHead eyebrow="🎯 Who this bundle is for" title="Designed for Anyone Who Wants to Design Spaces" />
          <div className="mx-auto grid max-w-xl gap-3 lg:max-w-4xl lg:grid-cols-2">
            {WHO_IS_THIS_FOR.map((item) => (
              <div key={item.role} className="flex items-start gap-3.5 rounded-3xl border border-slate-200 bg-white p-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-2xl">{item.icon}</span>
                <div className="min-w-0">
                  <span className="text-[12px] font-bold uppercase tracking-wide text-emerald-700">{item.badge}</span>
                  <h3 className="font-display text-[17px] font-bold leading-snug text-slate-950">{item.role}</h3>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <InlineCta onClick={openPaymentModal} label="Yes, This Is for Me" />
        </section>

        {/* ═══ 13. MENTORS ═══ */}
        <section className="cv-auto overflow-hidden bg-white">
          <TeamSection />
        </section>

        {/* ═══ 14. GUARANTEE ═══ */}
        <section className="cv-auto bg-emerald-50 px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-xl text-center">
            <div className="mx-auto mb-4 flex size-24 items-center justify-center rounded-full border-[5px] border-emerald-600 bg-white shadow-[0_10px_30px_-10px_rgba(5,150,105,0.6)]">
              <div className="leading-none">
                <div className="font-display text-4xl font-bold text-emerald-700">7</div>
                <div className="mt-0.5 text-[12px] font-bold uppercase tracking-wider text-emerald-800">Days</div>
              </div>
            </div>
            <h2 className="h2">7-Day 100% Money-Back Guarantee</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-slate-700">
              Get instant access, start the lessons and use the files. If within 7 days you feel it isn&apos;t for you, message our 24/7 WhatsApp team and get a full refund. You risk nothing; the only way to lose is to keep waiting.
            </p>
            <InlineCta onClick={openPaymentModal} label="Try It Risk-Free" />
          </div>
        </section>

        {/* ═══ 15. FAQ ═══ */}
        <section className="cv-auto px-4 py-12 sm:py-16">
          <SectionHead eyebrow="❓ Frequently asked questions" title="Frequently Asked Questions" />
          <div className="mx-auto max-w-xl space-y-2.5">
            {FAQ_ITEMS_LANDING.map((faq, i) => {
              const open = openFaqIndex === i;
              return (
                <div key={faq.question} className={`overflow-hidden rounded-2xl border bg-white transition-colors ${open ? 'border-slate-300 shadow-sm' : 'border-slate-200'}`}>
                  <button
                    onClick={() => setOpenFaqIndex(open ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left text-[16px] font-semibold text-slate-950"
                    aria-expanded={open}
                  >
                    <span>{faq.question}</span>
                    <span className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-colors ${open ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-600'}`}>
                      <ChevronDown size={16} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                    </span>
                  </button>
                  {open && <div className="px-4 pb-4 text-[15px] leading-relaxed text-slate-600">{faq.answer}</div>}
                </div>
              );
            })}
          </div>
          <p className="mx-auto mt-5 max-w-xl text-center text-[14px] text-slate-500">
            Still have a question?{' '}
            <a href="https://wa.me/918545015333" target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 underline underline-offset-2">
              Ask us on WhatsApp
            </a>{' '}
            — we reply 24/7.
          </p>
        </section>

        {/* ═══ 16. FINAL OFFER ═══ */}
        <section className="cv-auto bg-slate-950 px-4 py-12 text-white sm:py-16">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="h2 !text-white">
              Learn to Design <span className="text-emerald-400">Homes, Offices &amp; Villas</span>
            </h2>
            <p className="mb-6 mt-3 text-[15px] leading-relaxed text-slate-400">
              SketchUp + V-Ray + D5 Render + AI for Designers, $1,426+ in bonuses and $1,000 of freelance projects. One bundle. Everything included.
            </p>
            <CtaWithTimer onClick={openPaymentModal} variant="dark" title="Yes, Give Me All 4 Courses" />
          </div>
        </section>
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-white px-4 pb-32 pt-10 text-center">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-3">
          <Logo />
          <p className="text-[13px] text-slate-500">© 2026 Avada Design. All rights reserved. Helping 50,000+ designers worldwide succeed.</p>
          <div className="flex flex-col items-center gap-1 text-[13px] font-medium text-slate-500">
            <span>7-Day Money-Back Guarantee</span>
            <a href="https://wa.me/918545015333" target="_blank" rel="noreferrer" className="hover:text-slate-900">24/7 WhatsApp Support</a>
          </div>
        </div>
      </footer>

      {/* ═══ WHATSAPP FLOATING BUTTON ═══ */}
      <a
        href="https://wa.me/918545015333?text=Hi%20Avada%20Team%2C%20I%20have%20a%20question%20about%20the%20SketchUp%20%2B%20V-Ray%20%2B%20D5%20Render%20Bundle"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Support"
        onClick={() => trackMeta('Contact')}
        className={`fixed ${showSticky ? 'bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))]' : 'bottom-[calc(1rem+env(safe-area-inset-bottom,0px))]'} right-3.5 z-[75] flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 sm:size-auto sm:gap-1.5 sm:px-4 sm:py-2.5`}
        style={{ boxShadow: '0 6px 18px rgba(37,211,102,0.45)' }}
      >
        <MessageCircle size={22} className="fill-white" />
        <span className="hidden text-[14px] font-semibold sm:inline">WhatsApp Help</span>
      </a>

      {/* ═══ STICKY BOTTOM BAR ═══ */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-[70] border-t border-slate-200 bg-white/95 pb-[calc(0.6rem+env(safe-area-inset-bottom,0px))] shadow-[0_-8px_30px_rgba(15,23,42,0.12)] backdrop-blur-md transition-transform duration-300 ${showSticky ? 'translate-y-0' : 'translate-y-full'}`}
        aria-hidden={!showSticky}
      >
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3 px-3.5 pt-2.5">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-[26px] font-bold leading-none text-slate-950">{formatPrice(FRONT_END_PRICE)}</span>
              <span className="text-[14px] font-medium text-slate-400 line-through">{formatPrice(FRONT_END_ORIGINAL_PRICE)}</span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-semibold text-red-600">
              <span className="size-1.5 shrink-0 animate-pulse rounded-full bg-red-500" />
              Ends in <span className="tnum"><CountdownText /></span>
            </div>
          </div>
          <button
            onClick={openPaymentModal}
            tabIndex={showSticky ? 0 : -1}
            className="btn-cta !w-auto shrink-0 cursor-pointer select-none gap-1.5 px-5 py-3 text-[15px] font-extrabold"
          >
            <RotatingCtaLabel />
            <ArrowRight size={17} className="shrink-0 stroke-[2.75]" />
          </button>
        </div>
      </div>

      {/* ═══ EXIT-INTENT MODAL ═══ */}
      {showExitModal && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center bg-slate-950/60 p-3 backdrop-blur-xs animate-[fadeIn_0.2s_ease] sm:items-center sm:p-4">
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-5 text-center shadow-2xl sm:p-6">
            <button
              onClick={() => setShowExitModal(false)}
              aria-label="Close"
              className="absolute right-3 top-3 flex size-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
            >
              <X size={16} />
            </button>

            <span className="eyebrow rounded-full bg-red-50 px-3 py-1.5 text-red-600">Special offer active</span>
            <h3 className="mt-3 font-display text-[22px] font-bold leading-tight text-slate-950">
              Wait! Don't Miss This {formatPrice(FRONT_END_PRICE)} Offer!
            </h3>
            <p className="mb-4 mt-2 text-[15px] leading-relaxed text-slate-600">
              Over <strong className="text-slate-900">50,000+ designers</strong> are already building paid 3D design skills with SketchUp, V-Ray &amp; D5 Render AI. If you leave now, the price returns to <strong className="text-slate-900">{formatPrice(FRONT_END_ORIGINAL_PRICE)}</strong>!
            </p>

            <ul className="mb-4 space-y-2 rounded-2xl bg-slate-50 p-3.5 text-left text-[15px] font-semibold text-slate-900">
              {['Instant Access in 60 Seconds', '24/7 Dedicated WhatsApp Support Team', '7-Day 100% Money-Back Guarantee'].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <Check size={17} className="shrink-0 stroke-[3] text-emerald-600" />
                  {t}
                </li>
              ))}
            </ul>

            <button
              onClick={() => { setShowExitModal(false); openPaymentModal(); }}
              className="btn-cta cursor-pointer gap-2 px-5 py-4 text-[17px] font-extrabold"
            >
              <Zap size={17} className="fill-white" />
              Lock My {formatPrice(FRONT_END_PRICE)} Access Now
            </button>
            <button
              onClick={() => setShowExitModal(false)}
              className="mt-3 cursor-pointer py-1 text-[13px] text-slate-400 hover:text-slate-600"
            >
              No thanks, I will pay {formatPrice(FRONT_END_ORIGINAL_PRICE)} later
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
