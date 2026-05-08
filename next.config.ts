import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  env: {
    NEXT_PUBLIC_RAZORPAY_KEY_ID:
      process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || "",
    NEXT_PUBLIC_CREATE_ORDER_URL:
      process.env.NEXT_PUBLIC_CREATE_ORDER_URL ||
      "https://bwc07ph3p2.execute-api.ap-south-1.amazonaws.com/prod/create-order",
    NEXT_PUBLIC_VERIFY_PAYMENT_URL:
      process.env.NEXT_PUBLIC_VERIFY_PAYMENT_URL ||
      "https://bwc07ph3p2.execute-api.ap-south-1.amazonaws.com/prod/verify-payment",
    NEXT_PUBLIC_GOOGLE_SHEET_URL_CHECKOUT:
      process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL_CHECKOUT || "",
    NEXT_PUBLIC_GOOGLE_SHEET_URL_BOOKING:
      process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL_BOOKING || "",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
