import type { Metadata } from 'next';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const metadata: Metadata = {
  title: 'FAQ | Afya Pharmacy Kenya',
  description: 'Frequently asked questions about ordering from Afya Pharmacy Kenya — delivery, payments, prescriptions, returns, and more.',
};

const faqs = [
  { q: 'How do I place an order?', a: 'Browse our catalog, add items to your cart, proceed to checkout, enter your delivery details, and pay via M-Pesa or card. For prescription items, upload your prescription during checkout.' },
  { q: 'How long does delivery take?', a: 'Same-day delivery within Nairobi for orders placed before 4 PM. Countrywide delivery takes 24-48 hours depending on your location.' },
  { q: 'Is delivery free?', a: 'Free delivery on orders above KSh 2,000. A flat fee of KSh 250 applies to orders below this amount.' },
  { q: 'What payment methods do you accept?', a: 'We accept M-Pesa, Visa, Mastercard, and cash on delivery (selected areas).' },
  { q: 'Do I need a prescription to order?', a: 'Only for prescription-only medicines (marked with Rx). You can upload your prescription during checkout for pharmacist verification.' },
  { q: 'How do I upload my prescription?', a: 'During checkout, click "Upload Prescription" to upload a photo or PDF. Our pharmacists will verify it before dispensing.' },
  { q: 'Can I cancel or change my order?', a: 'You can cancel within 1 hour of placing the order. Contact us via WhatsApp or phone for changes.' },
  { q: 'What is your return policy?', a: 'We accept returns of unopened, unused products within 7 days of delivery with a valid receipt. Prescription medicines cannot be returned for safety reasons.' },
  { q: 'Is my personal information secure?', a: 'Yes. We use SSL encryption and comply with Kenyan data protection laws. Your health information is confidential.' },
  { q: 'Do you accept insurance?', a: 'Yes, we work with major insurance providers in Kenya. Contact us to verify your coverage.' },
];

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">Frequently Asked Questions</h1>
      <p className="text-sm text-muted-foreground mb-8">Everything you need to know about ordering from Afya Pharmacy</p>
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`}>
            <AccordionTrigger className="text-sm font-medium text-left">{f.q}</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
