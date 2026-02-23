'use client';

import { useState } from 'react';
import { Hero } from '@/components/home/Hero';
import { TrustBar } from '@/components/home/TrustBar';
import { ServicesShowcase } from '@/components/home/ServicesShowcase';
import { FeaturedProductsCarousel } from '@/components/home/FeaturedProductsCarousel';
import { TournamentTeaser } from '@/components/home/TournamentTeaser';
import { WhyChoose } from '@/components/home/WhyChoose';
import { SocialProof } from '@/components/home/SocialProof';
import { Newsletter } from '@/components/home/Newsletter';
import { QuickViewModal } from '@/components/ui/QuickViewModal';
import type { Product } from '@/components/ui/ProductCard';

export default function HomePage() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
  };

  const handleAddToCart = (product: Product) => {
    // Placeholder: wire to cart context/API later
    setQuickViewProduct(null);
  };

  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesShowcase />
      <FeaturedProductsCarousel
        onQuickView={handleQuickView}
        onAddToCart={handleAddToCart}
      />
      <TournamentTeaser />
      <WhyChoose />
      <SocialProof />
      <Newsletter />
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </>
  );
}
