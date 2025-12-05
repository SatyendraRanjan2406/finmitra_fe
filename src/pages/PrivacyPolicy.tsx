import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import finmitraLogo from '@/assets/finmitra-logo.png';

const PrivacyPolicy = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <img src={finmitraLogo} alt="FinMitra" className="h-8 w-auto" />
            </Link>
            <Button variant="ghost" asChild>
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('common.back')}
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Finmitra – Privacy Policy
          </h1>
          <p className="text-muted-foreground mb-8">Last Updated: December 2025</p>
          
          <div className="prose prose-lg max-w-none text-foreground">
            <p className="text-lg leading-relaxed mb-8">
              Finmitra ("we", "our", "us") is committed to protecting your personal data and being transparent about how we collect, use, store, and safeguard your information. This policy outlines how we handle your data in accordance with the UK GDPR, UK Data Protection Act 2018, and India's Digital Personal Data Protection Act (DPDPA) 2023.
            </p>

            {/* Section 1 */}
            <section className="mb-8">
              <h2 className="font-display font-semibold text-2xl text-foreground mb-4">1. What Data We Collect</h2>
              <p className="mb-4">We may collect the following categories of data:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Personal Information:</strong> name, age, contact details.</li>
                <li><strong>Financial & Eligibility Data:</strong> income range, employment type, scheme eligibility inputs.</li>
                <li><strong>Biometric Data (if used):</strong> face recognition or voice input for login/authentication.</li>
                <li><strong>Usage Data:</strong> device details, logs, interactions with our chatbot or app features.</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section className="mb-8">
              <h2 className="font-display font-semibold text-2xl text-foreground mb-4">2. How We Use Your Data</h2>
              <p className="mb-4">We use your information to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide personalised financial recommendations and scheme eligibility.</li>
                <li>Enable secure login and fraud prevention.</li>
                <li>Improve services, analytics, and app performance.</li>
                <li>Communicate updates, alerts, or support messages.</li>
              </ul>
              <p className="mt-4">We process data only for purposes you have consented to or where processing is legally required.</p>
            </section>

            {/* Section 3 */}
            <section className="mb-8">
              <h2 className="font-display font-semibold text-2xl text-foreground mb-4">3. Legal Basis for Processing</h2>
              <p className="mb-4">Depending on your region:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>UK:</strong> Consent, legitimate interest, or contractual necessity under UK GDPR.</li>
                <li><strong>India:</strong> Consent and legitimate uses permitted under DPDPA 2023 (e.g., security, service delivery).</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="mb-8">
              <h2 className="font-display font-semibold text-2xl text-foreground mb-4">4. How We Store & Protect Your Data</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Data is encrypted at rest and in transit.</li>
                <li>Strict access controls and audit logs.</li>
                <li>Sensitive data (biometrics, financial inputs) is stored minimally and only for essential use.</li>
                <li>We do not sell or share personal data with third parties for marketing.</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section className="mb-8">
              <h2 className="font-display font-semibold text-2xl text-foreground mb-4">5. Sharing Your Information</h2>
              <p className="mb-4">We may share data with:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Trusted service providers (e.g., cloud hosting, analytics) under strict confidentiality agreements.</li>
                <li>Regulators when legally required.</li>
              </ul>
              <p className="mt-4">We never share biometric or financial insights with advertisers.</p>
            </section>

            {/* Section 6 */}
            <section className="mb-8">
              <h2 className="font-display font-semibold text-2xl text-foreground mb-4">6. Data Retention</h2>
              <p>We keep your data only for as long as needed for the purpose it was collected, or as required by law. You may request deletion at any time.</p>
            </section>

            {/* Section 7 */}
            <section className="mb-8">
              <h2 className="font-display font-semibold text-2xl text-foreground mb-4">7. Your Rights</h2>
              
              <h3 className="font-semibold text-xl text-foreground mt-6 mb-3">UK Users (UK GDPR)</h3>
              <p className="mb-2">You have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access, correct, delete your data</li>
                <li>Object to processing or withdraw consent</li>
                <li>Port your data</li>
                <li>Lodge a complaint with the UK ICO</li>
              </ul>

              <h3 className="font-semibold text-xl text-foreground mt-6 mb-3">India Users (DPDPA 2023)</h3>
              <p className="mb-2">You have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access and correct your data</li>
                <li>Withdraw consent</li>
                <li>Nominate another person to exercise rights in case of death or incapacity</li>
                <li>Request data erasure where applicable</li>
              </ul>
            </section>

            {/* Section 8 */}
            <section className="mb-8">
              <h2 className="font-display font-semibold text-2xl text-foreground mb-4">8. Children's Privacy</h2>
              <p>Finmitra is not intended for users under 18. We do not knowingly collect children's data.</p>
            </section>

            {/* Section 9 */}
            <section className="mb-8">
              <h2 className="font-display font-semibold text-2xl text-foreground mb-4">9. International Data Transfers</h2>
              <p>Where data is transferred outside your country, we ensure adequate protections such as standard contractual clauses or equivalent safeguards.</p>
            </section>

            {/* Section 10 */}
            <section className="mb-8">
              <h2 className="font-display font-semibold text-2xl text-foreground mb-4">10. Contact Us</h2>
              <p className="mb-4">If you have any questions, concerns, or requests regarding your privacy rights, please contact:</p>
              <div className="bg-muted rounded-lg p-6">
                <p className="mb-2"><strong>Email:</strong> <a href="mailto:privacy@finmitra.co" className="text-accent hover:underline">privacy@finmitra.co</a></p>
                <p><strong>Website:</strong> <a href="https://www.finmitra.co" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">www.finmitra.co</a></p>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-primary-foreground/70">© 2025 FinMitra. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default PrivacyPolicy;
