import type { Metadata } from 'next';
import { RotateCcw, ShieldAlert, AlertTriangle, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Return Policy | Afya Pharmacy Kenya',
  description: 'Afya Pharmacy return and refund policy for medicines and health products in Kenya.',
};

export default function ReturnPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">Return & Refund Policy</h1>
      <p className="text-sm text-muted-foreground mb-8">Last updated: January 2025</p>
      <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 flex gap-3">
          <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
          <div><p className="font-medium text-green-800">Eligible for return</p><p className="text-xs text-green-700">Unopened, unused products in original packaging within 7 days of delivery.</p></div>
        </div>
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex gap-3">
          <ShieldAlert className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <div><p className="font-medium text-red-800">Cannot be returned</p><p className="text-xs text-red-700">Prescription medicines, opened packaging, expired products, or items without a receipt.</p></div>
        </div>
        <h2 className="font-semibold text-foreground text-base">Process</h2>
        <p>Contact us within 7 days of delivery via WhatsApp or phone. Our team will arrange for pickup or return instructions. Refunds are processed within 5-7 business days to your M-Pesa or card.</p>
        <h2 className="font-semibold text-foreground text-base">Damaged or Wrong Items</h2>
        <p>If you receive a damaged, expired, or incorrect product, notify us within 24 hours of delivery. We will replace it at no cost or issue a full refund.</p>
        <div className="rounded-xl border bg-card p-4 flex gap-3">
          <RotateCcw className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div><p className="font-medium text-sm">Need help?</p><p className="text-xs text-muted-foreground">Contact us at +254 700 123 456 or info@afyapharmacy.co.ke</p></div>
        </div>
      </div>
    </div>
  );
}
