import type { VideoSource } from '@/components/paid/VideoFrame';

/**
 * Shared data for the paid funnel: /skin-hair-consultation (landing) and
 * /skin-hair-consultation/checkout.
 *
 * Payment config lives in env (server only — never NEXT_PUBLIC):
 *  - RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET  API keys
 *  - RAZORPAY_CONSULTATION_AMOUNT           price in rupees, e.g. 999
 *  - RAZORPAY_WEBHOOK_SECRET                for /api/razorpay/webhook
 *
 * OFFER_PRICE and PAYMENT_ENABLED read those env vars, so they are only
 * meaningful on the server. Client components get them as props.
 *
 * TODO before launch: CLIENT_VIDEOS need a YouTube id or MP4 URL each.
 */

export const CHECKOUT_HREF = '/skin-hair-consultation/checkout';

/** Consultation price in rupees, or null when RAZORPAY_CONSULTATION_AMOUNT is unset/invalid. */
export function consultationPrice(): number | null {
  const rupees = Number(process.env.RAZORPAY_CONSULTATION_AMOUNT);
  return Number.isFinite(rupees) && rupees > 0 ? rupees : null;
}

export const OFFER_PRICE = consultationPrice();

/** Keys and a price are all set, so checkout can open Razorpay. */
export const PAYMENT_ENABLED =
  Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) && OFFER_PRICE !== null;

export const OFFER_ITEMS: { label: string; value: number }[] = [
  { label: '1:1 Skin & Hair Consultation', value: 1500 },
  { label: 'Skin & Hair Concern Assessment', value: 500 },
  { label: 'Treatment Suitability Guidance', value: 500 },
  { label: 'Personalised Treatment Plan', value: 1000 },
  { label: 'Advanced Treatment Recommendation', value: 500 },
  { label: 'Skin & Scalp Analysis', value: 500 },
  { label: 'Personalised Skin Care Guidance', value: 500 },
  { label: 'Follow-up & Treatment Guidance', value: 1000 },
];

export const TOTAL_VALUE = OFFER_ITEMS.reduce((sum, item) => sum + item.value, 0);

export const SAVINGS = OFFER_PRICE !== null ? TOTAL_VALUE - OFFER_PRICE : null;

const CLOUDINARY_VIDEO = 'https://res.cloudinary.com/liu8jcpl/video/upload';

/** Cloudinary video + an auto-generated poster frame (1s in, sized for the 9:16 card). */
export const cloudinaryVideo = (title: string, path: string): VideoSource => ({
  title,
  videoUrl: `${CLOUDINARY_VIDEO}/${path}.mp4`,
  poster: `${CLOUDINARY_VIDEO}/so_1,w_540,c_limit,q_auto,f_jpg/${path}.jpg`,
});

/** Hero stacked carousel on /skin-hair-consultation (components/paid/VideoStack.tsx). */
export const HERO_VIDEOS: VideoSource[] = [
  cloudinaryVideo('Pigmentation treatment', 'v1795174934/PIGMENTATION_1'),
  cloudinaryVideo('Microneedling for acne', 'v1795174931/microneedling_for_acne_1'),
  cloudinaryVideo('Skin booster', 'v1795174929/skin_booster_1'),
];

export const CLIENT_VIDEOS: VideoSource[] = [
  cloudinaryVideo('Client story 1', 'v1795173482/IMG_9686_1_1'),
  cloudinaryVideo('Client story 2', 'v1795173429/IMG_5153_1_1'),
  cloudinaryVideo('Client story 3', 'v1795173402/YSM_64'),
  cloudinaryVideo(
    'Client story 4',
    'v1795173299/Taking_myself_out_of_the_chaos_one_self-care_day_at_a_time_eclora_aesthetics_..Self_care_Me'
  ),
];

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
