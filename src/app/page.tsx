'use client';

import { PromoBar } from '@/components/pharmacy/PromoBar';
import { Hero } from '@/components/pharmacy/Hero';
import { CategoryGrid } from '@/components/pharmacy/CategoryGrid';
import { FeaturedProducts } from '@/components/pharmacy/FeaturedProducts';
import { DealsSection } from '@/components/pharmacy/DealsSection';
import { AboutSection } from '@/components/pharmacy/AboutSection';
import { HowItWorks } from '@/components/pharmacy/HowItWorks';
import { DeliverySection } from '@/components/pharmacy/DeliverySection';
import { TrustSection } from '@/components/pharmacy/TrustSection';
import { Testimonials } from '@/components/pharmacy/Testimonials';

export default function Home() {
  return (
    <>
      <PromoBar />
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      <DealsSection />
      <AboutSection />
      <DeliverySection />
      <HowItWorks />
      <TrustSection />
      <Testimonials />
    </>
  );
}
