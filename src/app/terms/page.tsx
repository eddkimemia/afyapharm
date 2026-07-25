import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Afya Pharmacy Kenya',
  description: 'Terms and conditions for using Afya Pharmacy Kenya online pharmacy services.',
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">Terms & Conditions</h1>
      <p className="text-sm text-muted-foreground mb-8">Last updated: January 2025</p>
      <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <p>By using Afya Pharmacy Kenya website and services, you agree to these terms. Please read them carefully.</p>
        <h2 className="font-semibold text-foreground">Medical Disclaimer</h2>
        <p>Information on this site is for reference only and does not replace professional medical advice. Always consult a healthcare provider before taking any medication.</p>
        <h2 className="font-semibold text-foreground">Prescription Policy</h2>
        <p>Prescription-only medicines are dispensed only upon presentation of a valid prescription from a registered medical practitioner. We reserve the right to refuse dispensing if the prescription appears invalid.</p>
        <h2 className="font-semibold text-foreground">Pricing & Availability</h2>
        <p>Prices are subject to change without notice. We strive to keep all product information accurate but cannot guarantee availability of all items at all times.</p>
        <h2 className="font-semibold text-foreground">Privacy</h2>
        <p>We protect your personal and health information in accordance with Kenyan data protection laws. We do not share your data with third parties without your consent.</p>
        <h2 className="font-semibold text-foreground">Limitation of Liability</h2>
        <p>Afya Pharmacy shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services.</p>
        <h2 className="font-semibold text-foreground">Contact</h2>
        <p>For questions about these terms, contact us at info@afyapharmacy.co.ke or +254 700 123 456.</p>
      </div>
    </div>
  );
}
