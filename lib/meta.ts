/*
 * Meta (Facebook) Pixel + Conversions API, sent as pairs.
 *
 * Every event goes to Meta twice: from the browser (fbq) and from our server (Supabase function
 * `fb-purchase-event`). Both copies carry the same event ID, so Meta counts it once ("deduplication")
 * but still gets it when an ad blocker or iOS stops the browser copy.
 *
 * Purchases are special: the browser sends them with the Stripe PaymentIntent ID (or PayPal order ID)
 * as the event ID, and the server copy comes from the Stripe / PayPal webhook with the same ID and the
 * real amount charged. The browser never sends a server Purchase, so nobody can fake one.
 */

export const META_PIXEL_ID = '1182291347532958';

const SUPABASE_URL = 'https://aexrgtpxyzfxjecozstf.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFleHJndHB4eXpmeGplY296c3RmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyOTY0MjcsImV4cCI6MjA4Nzg3MjQyN30._ZSmh9iTP3etyGj5XrkEGJtRp9kR8z6jAmLOMesIvkg';
const CAPI_URL = `${SUPABASE_URL}/functions/v1/fb-purchase-event`;

type Fbq = (...args: unknown[]) => void;
const fbq = (): Fbq | undefined => (typeof window !== 'undefined' ? (window as any).fbq : undefined);

const readCookie = (name: string) =>
  typeof document === 'undefined'
    ? ''
    : decodeURIComponent(document.cookie.split('; ').find((c) => c.startsWith(name + '='))?.split('=')[1] ?? '');

const store = {
  get: (k: string) => { try { return localStorage.getItem(k) ?? ''; } catch { return ''; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

let knownEmail = '';
let knownCountry = store.get('avada_cc');

/** Anonymous visitor ID (created in index.html), sent to Meta as external_id on both sides. */
export const visitorId = () => {
  let id = store.get('avada_vid');
  if (!id) {
    id = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    store.set('avada_vid', id);
  }
  return id;
};

/** Browser identifiers Meta uses to match a server event to a person: the _fbp cookie, the ad click ID, the page. */
export const metaBrowserData = () => ({
  fbp: readCookie('_fbp'),
  // _fbc is set by the pixel; index.html also keeps the ad click (fbclid) in case the cookie isn't there yet
  fbc: readCookie('_fbc') || store.get('avada_fbc'),
  external_id: visitorId(),
  country: knownCountry || undefined,
  event_source_url: typeof location !== 'undefined' ? location.href : '',
});

export const newEventId = (name: string) =>
  `${name}.${Date.now().toString(36)}.${Math.random().toString(36).slice(2, 10)}`;


// re-init the pixel with everything we know about the visitor ("advanced matching"); the pixel hashes these itself
const reinitPixel = () => {
  const ud: Record<string, string> = { external_id: visitorId() };
  if (knownEmail) ud.em = knownEmail;
  if (knownCountry) ud.country = knownCountry;
  fbq()?.('init', META_PIXEL_ID, ud);
};

/** Remember the buyer's email (once typed at checkout) so later events match better. */
export const setMetaEmail = (email?: string) => {
  const e = (email ?? '').trim().toLowerCase();
  if (!e || !e.includes('@') || e === knownEmail) return;
  knownEmail = e;
  reinitPixel();
};

/** Remember the visitor's country (2-letter code from the currency lookup). */
export const setMetaCountry = (code?: string) => {
  const c = (code ?? '').trim().toLowerCase();
  if (!/^[a-z]{2}$/.test(c) || c === knownCountry) return;
  knownCountry = c;
  store.set('avada_cc', c);
  reinitPixel();
};

// Local/dev visits never reach Meta: the payload is logged instead (and kept on window.__capiLog for checking)
const IS_LOCAL = typeof location !== 'undefined' && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

const sendServer = (eventName: string, eventId: string, customData: Record<string, unknown>) => {
  try {
    const payload = {
      event_name: eventName,
      event_id: eventId,
      custom_data: customData,
      email: knownEmail || undefined,
      from_browser: true,
      ...metaBrowserData(),
    };
    if (IS_LOCAL) {
      ((window as any).__capiLog ??= []).push(payload);
      console.debug('[meta capi, not sent on localhost]', payload);
      return;
    }
    fetch(CAPI_URL, {
      method: 'POST',
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        apikey: SUPABASE_ANON_KEY,
      },
      body: JSON.stringify(payload),
    }).catch(() => {});
  } catch { /* never let tracking break the page */ }
};

/** Track a standard event (ViewContent, InitiateCheckout, AddPaymentInfo, Lead, Contact...) in browser + server. */
export const trackMeta = (eventName: string, customData: Record<string, unknown> = {}, eventId = newEventId(eventName)) => {
  fbq()?.('track', eventName, customData, { eventID: eventId });
  sendServer(eventName, eventId, customData);
  return eventId;
};

/** Browser half of a Purchase. paymentId = Stripe PaymentIntent ID or PayPal order ID (the webhook sends the server half with the same ID). */
export const trackPurchase = (paymentId: string | undefined, value: number, email?: string) => {
  setMetaEmail(email);
  fbq()?.('track', 'Purchase', { value, currency: 'USD' }, paymentId ? { eventID: paymentId } : undefined);
};

/** Server copy of the PageView the inline snippet in index.html already sent from the browser. */
export const sendPageViewToServer = () => {
  const id = (window as any).__pvId as string | undefined;
  if (id) sendServer('PageView', id, {});
};
