import { serve } from 'https://deno.land/std@0.208.0/http/server.ts';

/*
 * Meta Conversions API sender (kept under its old name so existing callers keep working).
 *
 * Two kinds of caller:
 *  - the browser (lib/meta.ts) for PageView / ViewContent / InitiateCheckout / AddPaymentInfo / Lead / Contact,
 *    with from_browser: true. The visitor's IP and user agent are read from this request.
 *  - the Stripe / PayPal webhooks for Purchase, authorised with the service-role key. A Purchase is
 *    refused from anyone else, so the public endpoint can't be used to fake sales.
 *
 * event_id must equal the eventID the browser pixel used, so Meta deduplicates the pair.
 */

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const BROWSER_EVENTS = new Set(['PageView', 'ViewContent', 'InitiateCheckout', 'AddPaymentInfo', 'AddToCart', 'Lead', 'Contact', 'CompleteRegistration']);

async function sha256(value: string): Promise<string> {
  const data = new TextEncoder().encode(value.trim().toLowerCase());
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const body = await req.json();
    const {
      event_name = 'Purchase',
      event_id,
      email,
      value,
      currency = 'USD',
      custom_data,
      event_source_url = '',
      fbp,
      fbc,
      external_id,
      country,
      client_ip,
      client_user_agent,
      from_browser = false,
    } = body ?? {};

    const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
    const isServer = !!SERVICE_KEY && req.headers.get('authorization') === `Bearer ${SERVICE_KEY}`;
    if (!isServer && !BROWSER_EVENTS.has(event_name)) return json({ error: `event ${event_name} not accepted from the browser` }, 403);

    const FB_PIXEL_ID = '1182291347532958'; // Meta dataset (new setup, Dec 2026)
    const FB_ACCESS_TOKEN = Deno.env.get('FB_ACCESS_TOKEN') ?? '';
    if (!FB_ACCESS_TOKEN) throw new Error('FB_ACCESS_TOKEN not set');

    // Visitor details: from the request itself when the browser calls, from the payload when a webhook forwards them
    const ip = from_browser
      ? (req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '')
      : (client_ip ?? '');
    const ua = from_browser ? (req.headers.get('user-agent') ?? '') : (client_user_agent ?? '');

    const user_data: Record<string, unknown> = {};
    if (email) user_data.em = [await sha256(String(email))];
    if (external_id) user_data.external_id = [await sha256(String(external_id))];
    if (country && /^[a-z]{2}$/i.test(String(country))) user_data.country = [await sha256(String(country))];
    if (ip) user_data.client_ip_address = ip;
    if (ua) user_data.client_user_agent = ua;
    if (fbp) user_data.fbp = fbp;
    if (fbc) user_data.fbc = fbc;

    const data: Record<string, unknown> = {
      event_name,
      event_time: Math.floor(Date.now() / 1000),
      action_source: 'website',
      event_source_url: event_source_url || 'https://avada.archbysha.com',
      user_data,
    };
    if (event_id) data.event_id = String(event_id);
    const cd = { ...(custom_data ?? {}) } as Record<string, unknown>;
    if (value !== undefined) { cd.value = Number(value); cd.currency = currency; }
    if (Object.keys(cd).length) data.custom_data = cd;

    const testCode = Deno.env.get('FB_TEST_EVENT_CODE');
    const res = await fetch(`https://graph.facebook.com/v21.0/${FB_PIXEL_ID}/events?access_token=${FB_ACCESS_TOKEN}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [data], ...(testCode ? { test_event_code: testCode } : {}) }),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error?.message ?? 'FB CAPI error');

    console.log(`[fb-capi] ${event_name} ${event_id ?? ''} sent, received:`, result.events_received);
    return json({ success: true, events_received: result.events_received });
  } catch (err: any) {
    console.error('[fb-capi]', err.message);
    return json({ error: err.message }, 500);
  }
});
