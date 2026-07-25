'use client';

import Link from 'next/link';
import { Bone, Activity, Wind, Stethoscope, Apple, Sparkles, Heart, Thermometer, Baby, Pill } from 'lucide-react';

const concerns = [
  { slug: 'arthritis-joint-pain', name: 'Arthritis & Joint Pain', icon: Bone, count: '15+ products' },
  { slug: 'diabetes', name: 'Diabetes Care', icon: Activity, count: '8+ products' },
  { slug: 'allergies-hayfever', name: 'Allergies & Hay Fever', icon: Wind, count: '12+ products' },
  { slug: 'cough-cold-flu', name: 'Cough, Cold & Flu', icon: Thermometer, count: '10+ products' },
  { slug: 'digestive-health', name: 'Digestive Health', icon: Pill, count: '10+ products' },
  { slug: 'skin-care', name: 'Skin Care', icon: Sparkles, count: '14+ products' },
  { slug: 'blood-pressure', name: 'Blood Pressure', icon: Heart, count: '6+ products' },
  { slug: 'pain-fever', name: 'Pain & Fever', icon: Stethoscope, count: '12+ products' },
  { slug: 'baby-mother', name: 'Baby & Mother', icon: Baby, count: '8+ products' },
  { slug: 'sexual-health', name: 'Sexual Health', icon: Heart, count: '8+ products' },
];

export default function HealthPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Shop by Health Concern</h1>
        <p className="text-sm text-muted-foreground mt-1">Find products for your specific health needs</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
        {concerns.map((c) => (
          <Link
            key={c.slug}
            href={`/health/${c.slug}`}
            className="flex flex-col items-center gap-2.5 rounded-xl border bg-card p-4 sm:p-5 hover:shadow-md hover:border-primary/30 transition-all text-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <c.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium leading-tight">{c.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{c.count}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
