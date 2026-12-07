import { SITE } from '@/lib/site';
import { ContactCard, LegalPage, PolicySection } from '@/components/treatments/LegalPage';

export const metadata = {
  title: 'Terms & Conditions | Eclora Aesthetics',
  description:
    'The terms and conditions that govern the use of the Eclora Aesthetics website, consultation bookings, and treatments.',
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro={
        <>
          Welcome to <span className="font-semibold text-[#1E2115]">{SITE.name}</span>. These Terms
          &amp; Conditions govern your use of our website and your booking of consultations and
          treatments with us. By using this website, submitting an enquiry, or making a payment, you
          agree to be bound by these terms. Please read them carefully.
        </>
      }
    >
      <PolicySection title="1. About Us">
        <p>
          {SITE.name} is an aesthetic clinic located at {SITE.address}, offering skin, hair and body
          treatments. References to &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo; refer
          to {SITE.name}; &ldquo;you&rdquo; refers to the visitor, patient or customer.
        </p>
      </PolicySection>

      <PolicySection title="2. Eligibility">
        <p>
          You must be at least 18 years of age to book a consultation or treatment. Treatment for a
          minor is provided only with the consent and presence of a parent or legal guardian.
        </p>
      </PolicySection>

      <PolicySection title="3. Website Content">
        <p>
          The information on this website is for general awareness only and does not constitute
          medical advice, diagnosis, or a guarantee of results. Treatment suitability is determined
          only after an in-person assessment by our team.
        </p>
        <p>
          Before-and-after images and testimonials reflect individual experiences. Results vary from
          person to person depending on skin and hair type, medical history, lifestyle, and adherence
          to aftercare.
        </p>
      </PolicySection>

      <PolicySection title="4. Consultations &amp; Bookings">
        <ul>
          <li>Appointments are subject to availability and are confirmed only once you receive a confirmation from our team by call, SMS, WhatsApp, or email.</li>
          <li>You agree to provide accurate personal and medical information, including existing conditions, allergies, medications, and previous treatments. Withholding relevant information may affect your safety and treatment outcomes.</li>
          <li>Please arrive on time. Late arrivals may result in a shortened session or rescheduling.</li>
          <li>We reserve the right to decline or postpone a treatment if, in our clinical judgement, it is not suitable or safe for you.</li>
        </ul>
      </PolicySection>

      <PolicySection title="5. Pricing &amp; Payments">
        <ul>
          <li>All prices are in Indian Rupees (INR) and inclusive of applicable taxes unless stated otherwise.</li>
          <li>Prices shown on this website, including promotional and offer prices, may change without notice. Offers are valid for a limited period and cannot be combined with other offers unless stated.</li>
          <li>The final cost of any treatment is confirmed after your consultation and depends on your assessment and treatment plan.</li>
          <li>Online payments are processed securely through our payment partner, Razorpay. We do not store your card, UPI, or bank details.</li>
          <li>A paid consultation booking is confirmed only after successful payment.</li>
        </ul>
      </PolicySection>

      <PolicySection title="6. Cancellations &amp; Refunds">
        <p>
          Cancellations, rescheduling and refunds are governed by our{' '}
          <a href="/treatment/cancellation-and-refund-policy">Cancellation &amp; Refund Policy</a>, which forms
          part of these Terms &amp; Conditions.
        </p>
      </PolicySection>

      <PolicySection title="7. Treatment Consent &amp; Results">
        <p>
          Before any procedure you will be informed of its nature, expected benefits, possible risks,
          and aftercare, and asked to sign a consent form. Aesthetic treatments carry inherent risks
          and individual results cannot be guaranteed. Following the aftercare instructions given by
          our team is essential to achieving the best outcome.
        </p>
      </PolicySection>

      <PolicySection title="8. Patient Conduct">
        <p>
          We expect respectful conduct towards our staff and other patients. We reserve the right to
          refuse service in the event of abusive, unsafe, or inappropriate behaviour.
        </p>
      </PolicySection>

      <PolicySection title="9. Intellectual Property">
        <p>
          All content on this website, including text, images, logos, graphics, and videos, is the
          property of {SITE.name} or its licensors and may not be copied, reproduced, or used without
          our prior written permission.
        </p>
      </PolicySection>

      <PolicySection title="10. Privacy">
        <p>
          Your use of this website and our services is also governed by our{' '}
          <a href="/treatment/privacy-policy">Privacy Policy</a>, which explains how we collect, use, and
          protect your personal and health information.
        </p>
      </PolicySection>

      <PolicySection title="11. Limitation of Liability">
        <p>
          To the maximum extent permitted by law, {SITE.name} shall not be liable for any indirect,
          incidental, or consequential loss arising from the use of this website or our services. Our
          total liability in connection with any service shall not exceed the amount paid by you for
          that service.
        </p>
      </PolicySection>

      <PolicySection title="12. Third-Party Links">
        <p>
          This website may link to third-party websites such as Google, social media platforms, or
          payment gateways. We are not responsible for the content, policies, or practices of those
          websites.
        </p>
      </PolicySection>

      <PolicySection title="13. Governing Law">
        <p>
          These terms are governed by the laws of India. Any disputes shall be subject to the
          exclusive jurisdiction of the courts at Gurugram, Haryana.
        </p>
      </PolicySection>

      <PolicySection title="14. Changes to These Terms">
        <p>
          We may update these Terms &amp; Conditions from time to time. Changes take effect when
          posted on this page. Continued use of our website or services after changes are posted
          constitutes acceptance of the updated terms.
        </p>
      </PolicySection>

      <PolicySection title="15. Contact Us">
        <p>For any questions about these Terms &amp; Conditions, please contact us:</p>
        <ContactCard />
      </PolicySection>
    </LegalPage>
  );
}
