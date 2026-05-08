import Razorpay from 'razorpay'
import crypto from 'crypto'

const key_id = process.env.RAZORPAY_KEY_ID
const key_secret = process.env.RAZORPAY_KEY_SECRET

if (!key_id || !key_secret) {
  console.warn('RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET is not set in environment variables')
}

export const razorpay = new Razorpay({
  key_id: key_id || '',
  key_secret: key_secret || '',
})

export const verifyPaymentSignature = (
  razorpay_order_id: string,
  razorpay_payment_id: string,
  razorpay_signature: string
) => {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return false;

  const generated_signature = crypto
    .createHmac('sha256', secret)
    .update(razorpay_order_id + '|' + razorpay_payment_id)
    .digest('hex');

  return generated_signature === razorpay_signature;
};
