import type { Metadata } from 'next';
import { ShieldCheck, BadgeCheck, Users, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Afya Pharmacy Kenya | Trusted Online Pharmacy',
  description: 'Learn about Afya Pharmacy Kenya — a licensed online pharmacy serving all 47 counties with genuine medicines, fast delivery, and professional care.',
};

const values = [
  { icon: ShieldCheck, title: 'Licensed & Regulated', desc: 'Registered with the Pharmacy and Poisons Board of Kenya. All medications sourced from licensed manufacturers.' },
  { icon: BadgeCheck, title: 'Genuine Products', desc: 'We guarantee 100% authentic medicines from trusted pharmaceutical companies.' },
  { icon: Users, title: 'Expert Pharmacists', desc: 'Our team of licensed pharmacists reviews every prescription before dispensing.' },
  { icon: Heart, title: 'Patient First', desc: 'We prioritize your health with personalized care, affordable prices, and reliable service.' },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">About Afya Pharmacy</h1>
      <p className="text-sm text-muted-foreground mb-8">Kenya&apos;s trusted online pharmacy since 2024</p>
      <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
        <p>
          Afya Pharmacy is a licensed online pharmacy in Kenya, registered with the Pharmacy and Poisons Board. 
          We are committed to making quality healthcare accessible to every Kenyan, no matter where they live.
        </p>
        <p>
          Our platform offers a wide range of genuine medicines, vitamins, supplements, skincare products, 
          baby care essentials, and medical devices. We serve customers across all 47 counties in Kenya 
          with fast and reliable delivery.
        </p>
        <p>
          We accept M-Pesa, Visa, and Mastercard payments, and offer free delivery on orders above KSh 2,000. 
          Our licensed pharmacists verify every prescription before dispensing, ensuring your safety.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
        {values.map((v) => (
          <div key={v.title} className="flex gap-3 rounded-xl border bg-card p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><v.icon className="h-5 w-5" /></div>
            <div><h3 className="font-semibold text-sm">{v.title}</h3><p className="text-xs text-muted-foreground mt-0.5">{v.desc}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
