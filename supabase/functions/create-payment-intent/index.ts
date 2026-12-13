import { serve } from 'https://deno.land/std@0.208.0/http/server.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const STRIPE_SECRET = () => Deno.env.get('STRIPE_SECRET_KEY') ?? '';
const STRIPE_API = 'https://api.stripe.com/v1';

async function stripePost(endpoint: string, params: Record<string, string>) {
  const res = await fetch(`${STRIPE_API}${endpoint}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${STRIPE_SECRET()}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'Stripe-Version': '2024-12-18.acacia',
    },
    body: new URLSearchParams(params).toString(),
  });
  return res.json();
}

async function stripeGet(endpoint: string, params?: Record<string, string>) {
  const qs = params ? '?' + new URLSearchParams(params).toString() : '';
  const res = await fetch(`${STRIPE_API}${endpoint}${qs}`, {
    headers: {
      Authorization: `Bearer ${STRIPE_SECRET()}`,
      'Stripe-Version': '2024-12-18.acacia',
    },
  });
  return res.json();
}


// Visitor details for Meta's Conversions API, kept on the PaymentIntent so the webhook can send a well-matched Purchase
function fbMetadata(req: Request, fb: any): Record<string, string> {
  const ip = req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '';
  const m: Record<string, string> = {
    'metadata[fb_ip]': ip,
    'metadata[fb_ua]': (req.headers.get('user-agent') ?? '').slice(0, 450),
    'metadata[fb_fbp]': String(fb?.fbp ?? '').slice(0, 450),
    'metadata[fb_fbc]': String(fb?.fbc ?? '').slice(0, 450),
    'metadata[fb_vid]': String(fb?.external_id ?? '').slice(0, 100),
    'metadata[fb_cc]': String(fb?.country ?? '').slice(0, 2),
    'metadata[fb_url]': String(fb?.event_source_url ?? '').slice(0, 450),
  };
  for (const k of Object.keys(m)) if (!m[k]) delete m[k];
  return m;
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { email, amount, currency, paymentIntentId, fb } = await req.json();
    const fbMeta = fbMetadata(req, fb);
    let numericAmount = 900; // default $9
    if (amount) {
      const cleanAmount = amount.replace(/[^0-9.]/g, '');
      numericAmount = Math.round(parseFloat(cleanAmount) * 100);
    }

    // Find or create customer (required to save card)
    let customerId: string | undefined = undefined;
    if (email) {
      const existing = await stripeGet('/customers', { email, limit: '1' });
      if (existing.data?.length > 0) {
        customerId = existing.data[0].id;
      } else {
        const newCust = await stripePost('/customers', { email });
        customerId = newCust.id;
      }
    }

    // If paymentIntentId is provided, update existing PI with customer
    if (paymentIntentId && customerId) {
      const updated = await stripePost(`/payment_intents/${paymentIntentId}`, {
        customer: customerId,
        receipt_email: email || '',
        ...fbMeta,
      });
      if (updated.error) {
        throw new Error(updated.error.message);
      }
      return new Response(
        JSON.stringify({ clientSecret: updated.client_secret, customerId }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create PaymentIntent with config (controls which methods show)
    const piParams: Record<string, string> = {
      amount: String(numericAmount),
      currency: currency || 'usd',
      setup_future_usage: 'off_session',
      statement_descriptor: 'AVADADESIGN',
      statement_descriptor_suffix: 'COURSE',
      description: 'Avada Design - Online Course Bundle',
      'metadata[product]': 'Avada Design Bundle',
      'metadata[email]': email || '',
      payment_method_configuration: 'pmc_1TVz0fGGsoQTkhyve6oTQ6jG',
      ...fbMeta,
    };
    if (customerId) piParams.customer = customerId;
    if (email) piParams.receipt_email = email;

    const paymentIntent = await stripePost('/payment_intents', piParams);

    if (paymentIntent.error) {
      throw new Error(paymentIntent.error.message);
    }

    return new Response(
      JSON.stringify({ clientSecret: paymentIntent.client_secret, customerId }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err: any) {
    console.error('[create-payment-intent] Error:', err.message);
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
