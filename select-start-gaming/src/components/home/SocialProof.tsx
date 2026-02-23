'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';

const reviews = [
  {
    name: 'Marcus J.',
    text: 'Best gaming store in the Caribbean. Got my PS5 and the team helped me set everything up. Tournament scene is legit!',
    rating: 5,
    verified: true,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
  },
  {
    name: 'Shanice T.',
    text: 'Same-day repair on my laptop. Professional and fairly priced. Will definitely come back for my next build.',
    rating: 5,
    verified: true,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
  },
  {
    name: 'David K.',
    text: 'Starlink Mini rental was seamless for our event. Fast internet, easy pickup. Select Start is the go-to for tech in Antigua.',
    rating: 5,
    verified: true,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
  },
];

const instagramPlaceholders = [
  'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop',
].map((image, i) => ({ id: String(i + 1), image, alt: `Instagram post ${i + 1}` }));

export function SocialProof() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="mx-auto max-w-7xl px-4 py-[var(--section-padding)]"
      aria-labelledby="social-proof-heading"
    >
      <h2
        id="social-proof-heading"
        className="sr-only"
      >
        Customer reviews and social
      </h2>

      <div className="mb-12">
        <p className="text-center font-heading text-sm font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
          What Our Customers Say
        </p>
        <p className="mt-2 text-center text-2xl font-heading font-bold text-[var(--text-primary)]">
          4.8 / 5.0 <span className="text-[var(--text-secondary)]">(156 reviews)</span>
        </p>
        <div
          ref={scrollRef}
          className="mt-8 flex gap-6 overflow-x-auto scroll-smooth pb-4"
          role="region"
          aria-label="Customer reviews carousel"
        >
          {reviews.map((review, index) => (
            <article
              key={review.name}
              className={`min-w-[300px] max-w-[360px] flex-shrink-0 rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface)] p-6 transition-opacity ${
                index === currentReview ? 'opacity-100' : 'opacity-70'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full bg-[var(--bg-dark)]">
                  <Image
                    src={review.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">{review.name}</p>
                  {review.verified && (
                    <p className="text-xs text-[var(--accent-green)]">Verified Purchase</p>
                  )}
                </div>
              </div>
              <p className="mt-3 text-[var(--text-secondary)]">&ldquo;{review.text}&rdquo;</p>
              <p className="mt-2 text-sm text-[var(--accent-cyan)]" aria-label={`Rating: ${review.rating} out of 5`}>
                {'★'.repeat(review.rating)}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div>
        <p className="text-center font-heading text-sm font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
          Follow Us
        </p>
        <p className="mt-2 text-center font-heading text-xl font-bold text-[var(--text-primary)]">
          @selectstartag
        </p>
        <div className="mt-6 grid grid-cols-4 gap-2 md:grid-cols-4 lg:grid-cols-8">
          {instagramPlaceholders.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com/selectstartag"
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square overflow-hidden rounded-lg bg-[var(--surface)] transition-transform hover:scale-105"
              aria-label={`View post ${post.id} on Instagram`}
            >
              <Image
                src={post.image}
                alt={post.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 25vw, 12.5vw"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
