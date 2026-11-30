import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CAFE_CONTACT, MENU_ITEMS } from './src/data/bakeryData.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function stripWrappingQuotes(value: string | undefined): string {
  if (!value) return '';
  return value.trim().replace(/^['"]+|['"]+$/g, '').trim();
}

function resolveSupabaseUrl(raw: string | undefined): string {
  const cleaned = stripWrappingQuotes(raw);
  if (!cleaned) return '';

  let candidate = cleaned;
  if (/^[a-z0-9]{10,40}$/i.test(cleaned)) {
    candidate = `https://${cleaned}.supabase.co`;
  } else if (!/^https?:\/\//i.test(cleaned)) {
    candidate = `https://${cleaned}`;
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.origin;
    }
  } catch {
    return '';
  }
  return '';
}

const PORT = Number(process.env.PORT) || 3000;
const SUPABASE_URL = resolveSupabaseUrl(process.env.SUPABASE_URL);
const SUPABASE_SERVICE_KEY = stripWrappingQuotes(
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

let supabaseClient: SupabaseClient | null = null;
if (SUPABASE_URL && SUPABASE_SERVICE_KEY) {
  try {
    supabaseClient = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  } catch (err) {
    console.error('Supabase initialization skipped due to invalid config:', err);
    supabaseClient = null;
  }
}

const PRODUCT_PRICE_MAP = new Map(
  MENU_ITEMS.map((item) => [item.id, item])
);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  const chars = parts.map((p) => p[0]?.toUpperCase() || '').join('');
  return chars || 'TG';
}

const app = express();
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    supabaseConfigured: Boolean(supabaseClient),
  });
});

// 1. Feedback & Customer Reviews
app.get('/api/reviews', async (_req: Request, res: Response) => {
  if (!supabaseClient) {
    res.json({ reviews: [], persisted: false });
    return;
  }

  try {
    const { data, error } = await supabaseClient
      .from('feedback_reviews')
      .select('id, name, role, rating, ordered_item, comment, initials, review_date')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      console.error('Supabase fetch reviews error:', error.message);
      res.json({ reviews: [], persisted: false });
      return;
    }

    const reviews = (data || []).map((row) => ({
      id: String(row.id),
      name: row.name,
      role: row.role,
      rating: row.rating,
      date: row.review_date,
      orderedItem: row.ordered_item,
      comment: row.comment,
      initials: row.initials,
    }));

    res.json({ reviews, persisted: true });
  } catch (err) {
    console.error('Unexpected reviews fetch error:', err);
    res.status(500).json({ error: 'Unable to load customer reviews right now.' });
  }
});

app.post('/api/reviews', async (req: Request, res: Response) => {
  const name = sanitizeString(req.body?.name, 100);
  const role = sanitizeString(req.body?.role, 100) || 'Café Guest';
  const orderedItem =
    sanitizeString(req.body?.orderedItem, 140) || 'Bakery & Coffee Selection';
  const comment = sanitizeString(req.body?.comment, 1200);
  const rawRating = Number(req.body?.rating);
  const rating = Number.isInteger(rawRating) ? Math.min(5, Math.max(1, rawRating)) : 5;

  if (!name || !comment) {
    res.status(400).json({ error: 'Please provide your name and feedback comment.' });
    return;
  }

  const initials = getInitials(name);
  const reviewDate = new Date().toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  if (!supabaseClient) {
    res.status(201).json({
      persisted: false,
      review: {
        id: `rev-${Date.now()}`,
        name,
        role,
        rating,
        date: reviewDate,
        orderedItem,
        comment,
        initials,
      },
    });
    return;
  }

  try {
    const { data, error } = await supabaseClient
      .from('feedback_reviews')
      .insert({
        name,
        role,
        rating,
        ordered_item: orderedItem,
        comment,
        initials,
        review_date: reviewDate,
      })
      .select('id, name, role, rating, ordered_item, comment, initials, review_date')
      .single();

    if (error || !data) {
      console.error('Supabase insert review error:', error?.message);
      res.status(500).json({ error: 'Unable to save your review. Please try again.' });
      return;
    }

    res.status(201).json({
      persisted: true,
      review: {
        id: String(data.id),
        name: data.name,
        role: data.role,
        rating: data.rating,
        date: data.review_date,
        orderedItem: data.ordered_item,
        comment: data.comment,
        initials: data.initials,
      },
    });
  } catch (err) {
    console.error('Unexpected review insert error:', err);
    res.status(500).json({ error: 'Unable to save your review right now.' });
  }
});

// 2. Leads (Contact Enquiries, Service & Catering Requests, Newsletter)
app.post('/api/leads', async (req: Request, res: Response) => {
  const source = sanitizeString(req.body?.source, 40);
  if (
    source !== 'contact_form' &&
    source !== 'service_enquiry' &&
    source !== 'newsletter'
  ) {
    res.status(400).json({ error: 'Invalid enquiry source.' });
    return;
  }

  const name = sanitizeString(req.body?.name, 120);
  const email = sanitizeString(req.body?.email, 160).toLowerCase();
  const phone = sanitizeString(req.body?.phone, 32);
  const serviceType = sanitizeString(req.body?.serviceType, 120);
  const eventDate = sanitizeString(req.body?.eventDate, 32);
  const rawGuests = req.body?.guestCount ? Number(req.body.guestCount) : null;
  const guestCount =
    rawGuests !== null && Number.isFinite(rawGuests) && rawGuests > 0
      ? Math.min(5000, Math.round(rawGuests))
      : null;
  const message = sanitizeString(req.body?.message, 2000);

  if (source === 'newsletter') {
    if (!email || !EMAIL_RE.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
  } else {
    if (!name || !email || !EMAIL_RE.test(email)) {
      res.status(400).json({ error: 'Please enter a valid name and email address.' });
      return;
    }
    if (source === 'contact_form' && !message) {
      res.status(400).json({ error: 'Please enter a message before submitting.' });
      return;
    }
  }

  if (!supabaseClient) {
    res.status(201).json({
      ok: true,
      persisted: false,
    });
    return;
  }

  try {
    const { error: leadError } = await supabaseClient.from('leads').insert({
      source,
      name: name || null,
      email: email || null,
      phone: phone || null,
      service_type: serviceType || null,
      event_date: eventDate || null,
      guest_count: guestCount,
      message: message || null,
    });

    if (leadError) {
      console.error('Supabase insert lead error:', leadError.message);
      res.status(500).json({ error: 'Unable to submit enquiry. Please try again.' });
      return;
    }

    if (name && email) {
      await supabaseClient.from('customers').upsert(
        {
          full_name: name,
          email,
          phone: phone || null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'email' }
      );
    }

    res.status(201).json({ ok: true, persisted: true });
  } catch (err) {
    console.error('Unexpected lead insert error:', err);
    res.status(500).json({ error: 'Unable to save your enquiry right now.' });
  }
});

// 3. Customer Orders & Customer Record Persistence
app.post('/api/orders', async (req: Request, res: Response) => {
  const fullName = sanitizeString(req.body?.fullName, 120);
  const phone = sanitizeString(req.body?.phone, 32);
  const email = sanitizeString(req.body?.email, 160).toLowerCase();
  const address = sanitizeString(req.body?.address, 300);
  const pincode = sanitizeString(req.body?.pincode, 12);
  const notes = sanitizeString(req.body?.notes, 500);
  const fulfilment =
    req.body?.fulfilment === 'takeaway' ? 'takeaway' : 'delivery';
  const paymentMethod =
    req.body?.paymentMethod === 'card' || req.body?.paymentMethod === 'cod'
      ? req.body.paymentMethod
      : 'upi';

  if (!fullName || !phone || !email || !EMAIL_RE.test(email)) {
    res.status(400).json({
      error: 'Please provide a valid full name, mobile number, and email address.',
    });
    return;
  }

  if (fulfilment === 'delivery' && !address) {
    res.status(400).json({ error: 'Please provide a delivery street address.' });
    return;
  }

  const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];
  if (rawItems.length === 0 || rawItems.length > 40) {
    res.status(400).json({ error: 'Your order bag must contain at least one item.' });
    return;
  }

  const verifiedItems: Array<{
    product: (typeof MENU_ITEMS)[number];
    quantity: number;
  }> = [];

  for (const entry of rawItems) {
    const productId = sanitizeString(entry?.productId, 80);
    const quantity = Number(entry?.quantity);
    const product = PRODUCT_PRICE_MAP.get(productId);
    if (
      !product ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 50
    ) {
      res.status(400).json({ error: 'Invalid item or quantity in your order.' });
      return;
    }
    verifiedItems.push({ product, quantity });
  }

  const subtotal = verifiedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const gst = Math.round(subtotal * 0.05);
  const deliveryFee =
    fulfilment === 'takeaway' || subtotal >= 799 ? 0 : 60;
  const total = subtotal + gst + deliveryFee;

  const formattedAddress =
    fulfilment === 'delivery'
      ? `${address}${pincode ? ` - ${pincode}` : ''}`
      : `${CAFE_CONTACT.addressLine1}, ${CAFE_CONTACT.addressLine2}`;

  const orderId = `TST-${Math.floor(1040 + Math.random() * 8900)}`;
  const placedAt = new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const estimatedTime =
    fulfilment === 'delivery' ? '30 – 40 minutes' : '15 minutes';

  const receipt = {
    orderId,
    customerName: fullName,
    phone,
    email,
    fulfilmentType: fulfilment,
    address: formattedAddress,
    paymentMethod,
    items: verifiedItems,
    subtotal,
    gst,
    deliveryFee,
    total,
    placedAt,
    estimatedTime,
  };

  if (!supabaseClient) {
    res.status(201).json({ persisted: false, receipt });
    return;
  }

  try {
    const earnedPoints = Math.floor((subtotal / 100) * 10);

    const { data: existingCustomer } = await supabaseClient
      .from('customers')
      .select('id, loyalty_points')
      .eq('email', email)
      .maybeSingle();

    const updatedPoints =
      (existingCustomer?.loyalty_points || 0) + earnedPoints;

    const { data: customerRow, error: customerError } = await supabaseClient
      .from('customers')
      .upsert(
        {
          full_name: fullName,
          email,
          phone,
          default_address: fulfilment === 'delivery' ? formattedAddress : null,
          loyalty_points: updatedPoints,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'email' }
      )
      .select('id')
      .single();

    if (customerError) {
      console.error('Supabase customer upsert error:', customerError.message);
      res.status(500).json({ error: 'Unable to save customer profile.' });
      return;
    }

    const { error: orderError } = await supabaseClient.from('orders').insert({
      order_code: orderId,
      customer_id: customerRow?.id || null,
      customer_name: fullName,
      phone,
      email,
      fulfilment_type: fulfilment,
      address: formattedAddress,
      payment_method: paymentMethod,
      items: verifiedItems.map(({ product, quantity }) => ({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
      })),
      subtotal,
      gst,
      delivery_fee: deliveryFee,
      total,
      notes: notes || null,
      status: 'confirmed',
    });

    if (orderError) {
      console.error('Supabase order insert error:', orderError.message);
      res.status(500).json({ error: 'Unable to confirm your order right now.' });
      return;
    }

    res.status(201).json({ persisted: true, receipt });
  } catch (err) {
    console.error('Unexpected order processing error:', err);
    res.status(500).json({ error: 'Unable to place your order right now.' });
  }
});

// 4. Loyalty Club Membership Sign-up
app.post('/api/loyalty', async (req: Request, res: Response) => {
  const name = sanitizeString(req.body?.name, 120);
  const contact = sanitizeString(req.body?.contact, 160);
  const favourite =
    sanitizeString(req.body?.favourite, 120) || 'French Butter Croissant';

  if (!name || !contact) {
    res.status(400).json({ error: 'Please provide your name and mobile number or email.' });
    return;
  }

  const memberCode = `TST-CRUMB-${Math.floor(1000 + Math.random() * 8999)}`;

  if (!supabaseClient) {
    res.status(201).json({
      persisted: false,
      member: { name, contact, favourite, memberCode },
    });
    return;
  }

  try {
    const { error } = await supabaseClient.from('loyalty_members').insert({
      member_code: memberCode,
      full_name: name,
      contact,
      favourite_bake: favourite,
      points_balance: 50,
    });

    if (error) {
      console.error('Supabase loyalty insert error:', error.message);
      res.status(500).json({ error: 'Unable to complete loyalty sign-up right now.' });
      return;
    }

    if (EMAIL_RE.test(contact.toLowerCase())) {
      await supabaseClient.from('customers').upsert(
        {
          full_name: name,
          email: contact.toLowerCase(),
          loyalty_points: 50,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'email' }
      );
    }

    res.status(201).json({
      persisted: true,
      member: { name, contact, favourite, memberCode },
    });
  } catch (err) {
    console.error('Unexpected loyalty insert error:', err);
    res.status(500).json({ error: 'Unable to join the loyalty club right now.' });
  }
});

// Handle malformed JSON payloads cleanly
app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (err instanceof SyntaxError) {
    res.status(400).json({ error: 'Invalid JSON request payload.' });
    return;
  }
  next(err);
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tosty Café & Bakery server listening on port ${PORT}`);
  });
}

startServer();
