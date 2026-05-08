"use client";

const DEFAULT_CREATE_ORDER_URL =
  "https://bwc07ph3p2.execute-api.ap-south-1.amazonaws.com/prod/create-order";
const DEFAULT_VERIFY_PAYMENT_URL =
  "https://bwc07ph3p2.execute-api.ap-south-1.amazonaws.com/prod/verify-payment";
const DEFAULT_CHECKOUT_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbzP4aOf--NElrUrHrdFbpwNVjTC8YJCyatYJhl0kHxHa1EC4tYqax_uZKlXSi9rCDI/exec";
const DEFAULT_BOOKING_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbzz3jxmBDplzgpip3vFLW5sPyNz9_F2mHZTPRLYR3CsdGTc7ZK5rp7sdXO7n69j4hlhHg/exec";

const CREATE_ORDER_URL =
  process.env.NEXT_PUBLIC_CREATE_ORDER_URL || DEFAULT_CREATE_ORDER_URL;
const VERIFY_PAYMENT_URL =
  process.env.NEXT_PUBLIC_VERIFY_PAYMENT_URL || DEFAULT_VERIFY_PAYMENT_URL;
const CHECKOUT_SHEET_URL =
  process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL_CHECKOUT || DEFAULT_CHECKOUT_SHEET_URL;
const BOOKING_SHEET_URL =
  process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL_BOOKING || DEFAULT_BOOKING_SHEET_URL;

type CreateOrderResponse = {
  orderId?: string;
  order_id?: string;
  id?: string;
  amount?: number;
  currency?: string;
};

export async function createPaymentOrder(amount: number, currency = "INR") {
  const response = await fetch(CREATE_ORDER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount, currency }),
  });

  if (!response.ok) {
    throw new Error("Failed to create Razorpay order");
  }

  const data = (await response.json()) as CreateOrderResponse;
  const orderId = data.orderId || data.order_id || data.id;

  if (!orderId) {
    throw new Error("Missing order id in create-order response");
  }

  return {
    orderId,
    amount: data.amount,
    currency: data.currency || currency,
  };
}

export async function verifyPayment(payload: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}) {
  const response = await fetch(VERIFY_PAYMENT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  let data: { verified?: boolean; success?: boolean } = {};

  try {
    data = (await response.json()) as typeof data;
  } catch (error) {
    console.error("Unable to parse verify-payment response", error);
  }

  if (!response.ok) {
    throw new Error("Failed to verify payment");
  }

  return Boolean(data.verified ?? data.success);
}

export function getRazorpayKey() {
  return (
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || ""
  );
}

function getSheetUrl(kind: "checkout" | "booking") {
  return kind === "checkout" ? CHECKOUT_SHEET_URL : BOOKING_SHEET_URL;
}

export async function recordPayment(payload: {
  kind: "checkout" | "booking";
  data: Record<string, string>;
}) {
  const sheetUrl = getSheetUrl(payload.kind);

  if (!sheetUrl) {
    console.warn(`Missing Google Sheet URL for ${payload.kind} payments.`);
    return false;
  }

  await fetch(sheetUrl, {
    method: "POST",
    body: JSON.stringify(payload.data),
  });

  return true;
}
