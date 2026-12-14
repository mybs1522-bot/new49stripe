import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

const DEFAULT_BUNNY = 'https://iframe.mediadelivery.net/embed/489113/7f3a8bfe-d216-44df-b7e3-7a70f0e008df';

type HeroReelPlayerProps = {
  /** MP4 for phones (small, starts fast). */
  src?: string;
  /** Optional sharper MP4 for wide screens. */
  srcHd?: string;
  /** Optional lighter MP4 for slow connections / Data Saver. */
  srcLow?: string;
  poster?: string;
  /** 'portrait' = 9:16 reel, 'landscape' = 16:9 */
  aspect?: 'portrait' | 'landscape';
  /** Bunny Stream embed URL (no query string), used only if the MP4 cannot load at all. */
  bunnyEmbed?: string;
  /** Build-time HTML copy: poster and controls only, no video element. */
  staticPreview?: boolean;
};

/*
 * Native <video> is the most reliable way to autoplay on phones (iOS + Android allow muted, inline autoplay;
 * cross-origin iframe players are often blocked). On top of the autoplay attribute we keep retrying play():
 * when data arrives, when the player scrolls into view, when the tab comes back, and on the visitor's first
 * tap/click/keypress anywhere on the page (that is what un-blocks iOS Low Power Mode and Data Saver).
 */
export const HeroReelPlayer: React.FC<HeroReelPlayerProps> = ({
  src = '/videos/hero-reel.mp4',
  srcHd,
  srcLow,
  poster = '/videos/hero-poster.webp',
  aspect = 'portrait',
  bunnyEmbed = DEFAULT_BUNNY,
  staticPreview = false,
}) => {
  const landscape = aspect === 'landscape';
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const isMutedRef = useRef(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const [useIframe, setUseIframe] = useState(false);
  const [chosenSrc] = useState(() => {
    if (typeof window === 'undefined') return src;
    if (srcHd && window.innerWidth >= 768) return srcHd;
    const c = (navigator as any).connection;
    if (srcLow && c && (c.saveData || /(^|-)2g|3g/.test(c.effectiveType || ''))) return srcLow;
    return src;
  });
  // The video file is the heaviest thing on the page. Hold it back until the page itself has loaded
  // (the poster shows meanwhile), so text, button and tracking get the connection first.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (staticPreview) return;
    let done = false;
    const arm = () => { if (!done) { done = true; setArmed(true); } };
    if (document.readyState === 'complete') { const t = window.setTimeout(arm, 0); return () => window.clearTimeout(t); }
    window.addEventListener('load', arm, { once: true });
    const fallback = window.setTimeout(arm, 2500); // never wait longer than this
    return () => { window.removeEventListener('load', arm); window.clearTimeout(fallback); };
  }, [staticPreview]);

  const tryPlay = () => {
    const v = videoRef.current;
    if (!v || userPaused.current) return;
    v.muted = isMutedRef.current; // muted is what browsers require for autoplay
    v.playsInline = true;
    const p = v.play();
    if (p) {
      p.then(() => setBlocked(false)).catch(() => {
        // if unmuted playback was refused, fall back to muted so it still plays
        if (!v.muted) {
          v.muted = true;
          isMutedRef.current = true;
          setIsMuted(true);
          v.play().then(() => setBlocked(false)).catch(() => setBlocked(true));
        } else {
          setBlocked(true);
        }
      });
    }
  };
  const tryPlayRef = useRef(tryPlay);
  tryPlayRef.current = tryPlay;

  useEffect(() => {
    if (useIframe || !armed) return;
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');

    const play = () => tryPlayRef.current();
    play();

    // retry as soon as data is available
    const mediaEvents = ['loadedmetadata', 'loadeddata', 'canplay'] as const;
    mediaEvents.forEach((e) => v.addEventListener(e, play));

    // a stall or an OS-forced pause should not leave it frozen
    const onPause = () => { if (!userPaused.current) setTimeout(play, 300); };
    v.addEventListener('pause', onPause);

    // first gesture anywhere on the page unlocks playback even in Low Power Mode / Data Saver
    // (taps on the player itself are handled by its own play/pause controls)
    const gestureEvents = ['touchend', 'click', 'keydown', 'pointerup'] as const;
    const onGesture = (e: Event) => {
      if (wrapRef.current && e.target instanceof Node && wrapRef.current.contains(e.target)) return;
      play();
      if (!v.paused) gestureEvents.forEach((ev) => window.removeEventListener(ev, onGesture, true));
    };
    gestureEvents.forEach((e) => window.addEventListener(e, onGesture, { capture: true, passive: true }));

    // coming back to the tab or scrolling the player into view
    const onVisible = () => { if (document.visibilityState === 'visible') play(); };
    document.addEventListener('visibilitychange', onVisible);
    let io: IntersectionObserver | undefined;
    if (wrapRef.current && 'IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => entries.forEach((en) => en.isIntersecting && play()), { threshold: 0.25 });
      io.observe(wrapRef.current);
    }

    // watchdog for the first seconds in case every event above was missed
    const watchdog = window.setInterval(() => { if (v.paused && !userPaused.current) play(); }, 1500);
    const stopWatchdog = window.setTimeout(() => window.clearInterval(watchdog), 15000);

    return () => {
      mediaEvents.forEach((e) => v.removeEventListener(e, play));
      v.removeEventListener('pause', onPause);
      gestureEvents.forEach((e) => window.removeEventListener(e, onGesture, true));
      document.removeEventListener('visibilitychange', onVisible);
      io?.disconnect();
      window.clearInterval(watchdog);
      window.clearTimeout(stopWatchdog);
    };
  }, [useIframe, armed]);

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      tryPlay();
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    isMutedRef.current = v.muted;
    setIsMuted(v.muted);
    userPaused.current = false;
    if (v.paused) tryPlay();
  };

  return (
    <div ref={wrapRef} className={`w-full ${landscape ? 'max-w-[860px]' : 'max-w-[340px] sm:max-w-[380px]'} mx-auto mb-6 rounded-2xl sm:rounded-3xl shadow-2xl border border-zinc-800/80 bg-black overflow-hidden relative group`}>
      <div
        className="w-full overflow-hidden bg-black relative cursor-pointer select-none"
        style={{ paddingTop: landscape ? '56.25%' : '177.78%' }}
        onClick={() => togglePlay()}
      >
        {/* poster paints instantly, before any video data arrives */}
        <img src={poster} alt="" fetchPriority="high" decoding="async" className="absolute inset-0 w-full h-full object-cover" />

        {staticPreview ? null : !useIframe ? (
          <video
            ref={videoRef}
            src={armed ? chosenSrc : undefined}
            poster={poster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            controlsList="nodownload noplaybackrate"
            onError={() => bunnyEmbed && setUseIframe(true)}
            onPlaying={() => { setIsPlaying(true); setBlocked(false); }}
            onPause={() => setIsPlaying(false)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <iframe
            src={`${bunnyEmbed}?autoplay=true&loop=true&muted=true&preload=true&responsive=true&playsinline=true`}
            loading="eager"
            title="Course preview video"
            style={{ border: 0, position: 'absolute', top: 0, left: 0, height: '100%', width: '100%' }}
            allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        )}

        {/* Only if the browser still refuses (iOS Low Power Mode before any tap): one tap starts it */}
        {!useIframe && blocked && !isPlaying && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 z-20">
            <div className="size-16 rounded-full bg-white/95 text-zinc-950 flex items-center justify-center shadow-2xl active:scale-90 transition-transform">
              <Play className="size-7 ml-1 fill-zinc-950 text-zinc-950" />
            </div>
            <span className="mt-3 text-xs font-heading font-bold text-white bg-black/75 px-3 py-1 rounded-full border border-white/20 shadow-md">
              Tap to Play
            </span>
          </div>
        )}

        {!useIframe && (
          <div className="absolute bottom-3 inset-x-3 flex items-center justify-between z-20 pointer-events-auto">
            <button
              type="button"
              onClick={togglePlay}
              className="p-2 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/15 text-white shadow-xs transition-colors"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5 fill-white" />}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/15 text-white shadow-xs text-[11px] font-mono transition-colors"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? (
                <>
                  <VolumeX className="size-3.5 text-zinc-300" />
                  <span>Tap for Sound</span>
                </>
              ) : (
                <>
                  <Volume2 className="size-3.5 text-emerald-400 animate-pulse" />
                  <span className="text-emerald-300 font-bold">Sound ON</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
