import type { Metadata } from 'next';
import { HairScanThankYou } from '@/components/hair-scan/HairScanThankYou';

export const metadata: Metadata = {
  title: 'Thank You | Eclora Aesthetics Hair Scan',
  description: 'Your hair scan has been shared with the Eclora Aesthetics team.',
  robots: { index: false, follow: false },
};

export default function HairScanThankYouPage() {
  return <HairScanThankYou />;
}
