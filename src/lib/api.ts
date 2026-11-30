import { CartItem, OrderReceipt, ReviewItem } from '../types';

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      typeof data?.error === 'string'
        ? data.error
        : 'Request could not be completed. Please try again.'
    );
  }
  return data as T;
}

export async function fetchPersistedReviews(): Promise<ReviewItem[]> {
  try {
    const response = await fetch('/api/reviews');
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data?.reviews) ? data.reviews : [];
  } catch {
    return [];
  }
}

export async function submitReview(payload: {
  name: string;
  role: string;
  orderedItem: string;
  rating: number;
  comment: string;
}): Promise<{ review: ReviewItem; persisted: boolean }> {
  return postJson('/api/reviews', payload);
}

export async function submitLead(payload: {
  source: 'contact_form' | 'service_enquiry' | 'newsletter';
  name?: string;
  email?: string;
  phone?: string;
  serviceType?: string;
  eventDate?: string;
  guestCount?: string;
  message?: string;
}): Promise<{ ok: boolean; persisted: boolean }> {
  return postJson('/api/leads', payload);
}

export async function submitOrder(payload: {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  pincode: string;
  notes: string;
  fulfilment: 'delivery' | 'takeaway';
  paymentMethod: 'upi' | 'card' | 'cod';
  items: CartItem[];
}): Promise<{ receipt: OrderReceipt; persisted: boolean }> {
  return postJson('/api/orders', {
    fullName: payload.fullName,
    phone: payload.phone,
    email: payload.email,
    address: payload.address,
    pincode: payload.pincode,
    notes: payload.notes,
    fulfilment: payload.fulfilment,
    paymentMethod: payload.paymentMethod,
    items: payload.items.map((item) => ({
      productId: item.product.id,
      quantity: item.quantity,
    })),
  });
}

export async function joinLoyaltyClub(payload: {
  name: string;
  contact: string;
  favourite: string;
}): Promise<{
  persisted: boolean;
  member: {
    name: string;
    contact: string;
    favourite: string;
    memberCode: string;
  };
}> {
  return postJson('/api/loyalty', payload);
}
