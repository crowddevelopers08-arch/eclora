import { SITE } from '@/lib/site';
import { ContactCard, LegalPage, PolicySection } from '@/components/treatments/LegalPage';

export const metadata = {
  title: 'Cancellation & Refund Policy | Eclora Aesthetics',
  description:
    'How cancellations, rescheduling, and refunds work for consultations and treatments booked with Eclora Aesthetics.',
};

export default function CancellationRefundPolicyPage() {
  return (
    <LegalPage
      title="Cancellation & Refund Policy"
      intro={
        <>
          At <span className="font-semibold text-[#1E2115]">{SITE.name}</span>, we aim to keep
          booking simple and fair. This policy explains how you can cancel or reschedule a
          consultation or treatment, and when you are eligible for a refund.
        </>
      }
    >
      <PolicySection title="1. Scope">
        <p>
          This policy applies to paid consultations booked through our website and to treatments and
          packages purchased at our clinic. It should be read together with our{' '}
          <a href="/treatment/terms-and-conditions">Terms &amp; Conditions</a>.
        </p>
      </PolicySection>

      <PolicySection title="2. Rescheduling">
        <ul>
          <li>You may reschedule a consultation or treatment appointment free of charge by informing us at least <strong>24 hours</strong> before your scheduled time.</li>
          <li>Rescheduling requests made with less than 24 hours&rsquo; notice are subject to availability.</li>
          <li>A paid consultation can be rescheduled and must be used within <strong>30 days</strong> of the original booking date.</li>
        </ul>
      </PolicySection>

      <PolicySection title="3. Cancelling a Paid Consultation">
        <ul>
          <li><strong>24 hours or more before your appointment:</strong> you are eligible for a full refund of the consultation fee.</li>
          <li><strong>Less than 24 hours before your appointment:</strong> the consultation fee is non-refundable, but you may reschedule once, subject to availability.</li>
          <li><strong>No-show:</strong> if you do not attend without informing us, the consultation fee is non-refundable.</li>
          <li><strong>After the consultation has taken place:</strong> the consultation fee is non-refundable, as the service has been delivered.</li>
        </ul>
      </PolicySection>

      <PolicySection title="4. Cancellations by the Clinic">
        <p>
          If we need to cancel or reschedule your appointment due to unforeseen circumstances, we will
          inform you as early as possible and offer you an alternative slot. If the new slot does not
          suit you, you will receive a full refund.
        </p>
      </PolicySection>

      <PolicySection title="5. Treatments &amp; Packages">
        <ul>
          <li>Payments for treatment sessions or packages are non-refundable once the treatment has commenced.</li>
          <li>Unused sessions of a package are not refundable or transferable, but may be carried forward within the package validity period.</li>
          <li>If, after your assessment, our team determines that a treatment you paid for in advance is not clinically suitable for you, you will receive a full refund for that treatment or may apply the amount to a suitable alternative.</li>
          <li>Products once sold or opened cannot be returned or refunded for hygiene reasons.</li>
        </ul>
      </PolicySection>

      <PolicySection title="6. Failed or Duplicate Payments">
        <p>
          If your payment was deducted but the booking was not confirmed, or you were charged more
          than once for the same booking, please contact us with your payment reference. Verified
          amounts will be refunded in full.
        </p>
      </PolicySection>

      <PolicySection title="7. How to Request a Cancellation or Refund">
        <p>Call or WhatsApp us on <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>, or email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, with:</p>
        <ul>
          <li>Your full name and registered phone number</li>
          <li>Your appointment date and time</li>
          <li>Your payment reference / Razorpay payment ID (for refunds)</li>
        </ul>
      </PolicySection>

      <PolicySection title="8. Refund Processing">
        <ul>
          <li>Approved refunds are initiated within <strong>3&ndash;5 business days</strong> of approval.</li>
          <li>Refunds are credited to the original payment method. Depending on your bank or card issuer, it may take a further <strong>5&ndash;7 business days</strong> for the amount to reflect in your account.</li>
          <li>We are not able to refund to a different account or payment method.</li>
        </ul>
      </PolicySection>

      <PolicySection title="9. Changes to This Policy">
        <p>
          We may update this policy from time to time. The version in effect on the date of your
          booking will apply to that booking.
        </p>
      </PolicySection>

      <PolicySection title="10. Contact Us">
        <p>For any questions about cancellations or refunds, please reach out to us:</p>
        <ContactCard />
      </PolicySection>
    </LegalPage>
  );
}
