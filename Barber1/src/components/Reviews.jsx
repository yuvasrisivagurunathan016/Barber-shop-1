import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, FEATURED_REVIEW } from '../data/salonData';

export function Reviews() {
  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-fluted-light border-y border-salon-sage/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Rating Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 bg-salon-olive-dark text-white rounded-3xl p-8 sm:p-10 shadow-card relative overflow-hidden"
          >
            <div
              className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-salon-crimson/25 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative z-10 space-y-6">
              <span className="inline-block font-display text-xs font-semibold uppercase tracking-[0.22em] text-salon-oak">
                Customer Trust
              </span>

              <div className="flex items-baseline gap-3">
                <span className="font-display font-extrabold text-5xl sm:text-6xl tracking-tight text-white">
                  {FEATURED_REVIEW.rating}
                </span>
                <span className="font-display text-xl text-white/60 font-semibold">/ 5</span>
              </div>

              <div className="flex items-center gap-1.5" aria-label="4.8 out of 5 stars">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-5 h-5 fill-salon-brass text-salon-brass"
                  />
                ))}
              </div>

              <div className="space-y-1 pt-2 border-t border-white/15">
                <p className="font-display font-bold text-lg tracking-wide text-white uppercase">
                  {FEATURED_REVIEW.rating} / 5 GOOGLE RATING
                </p>
                <p className="font-display font-semibold text-sm tracking-widest text-salon-oak uppercase">
                  {FEATURED_REVIEW.totalReviews} CUSTOMER REVIEWS
                </p>
              </div>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-white text-salon-ink hover:bg-salon-oak hover:text-salon-ink font-semibold text-sm px-6 py-3.5 rounded-full transition-colors shadow-soft"
              >
                <span>View Google Reviews</span>
                <ExternalLink className="w-4 h-4 text-salon-crimson" />
              </a>
            </div>
          </motion.div>

          {/* Featured Genuine Customer Testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 border border-salon-sage/20 shadow-card relative"
          >
            <Quote
              className="w-12 h-12 text-salon-crimson/15 mb-6"
              aria-hidden="true"
            />
            <blockquote className="font-editorial italic text-2xl sm:text-3xl text-salon-ink leading-snug sm:leading-relaxed">
              &ldquo;{FEATURED_REVIEW.quote}&rdquo;
            </blockquote>

            <div className="mt-8 pt-6 border-t border-salon-sage/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-sm text-salon-ink uppercase tracking-wider">
                  {FEATURED_REVIEW.source}
                </p>
                <p className="text-xs text-salon-muted mt-0.5">
                  Peelamedu, Coimbatore
                </p>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-salon-brass text-salon-brass"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
