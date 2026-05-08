import type { RazorpayInstance, RazorpayOptions } from "@/types/razorpay";

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

export {};
