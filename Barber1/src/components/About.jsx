import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import receptionImg from '../assets/images/salon-reception.jpg';
import storefrontImg from '../assets/images/salon-storefront.jpg';

const ABOUT_HIGHLIGHTS = [
  {
    title: 'Customer-Focused Grooming',
    detail: 'Every visit starts with listening closely to what suits you best.',
  },
  {
    title: 'Attention to Individual Preferences',
    detail: 'Your preferred length, texture, and finish guide every step.',
  },
  {
    title: 'Professional Haircutting',
    detail: 'Clean technique and crisp detailing across classic and modern styles.',
  },
  {
    title: 'Comfortable Salon Experience',
    detail: 'A calm, well-kept studio in Peelamedu built for unhurried care.',
  },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-salon-alabaster relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Real Photography Layout */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[380px]">
              {/* Main Reception Photo */}
              <div className="rounded-2xl overflow-hidden shadow-card border border-salon-sage/20 bg-white p-2.5">
                <div className="aspect-[3/4] rounded-xl overflow-hidden">
                  <img
                    src={receptionImg}
                    alt="Scissors Magic Men's Beauty Salon reception desk with fluted sage paneling and wall plaque"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Storefront Accent Card */}
              <div className="hidden sm:block absolute -bottom-6 -right-8 w-40 rounded-xl overflow-hidden shadow-card border-2 border-white bg-white p-1.5">
                <div className="aspect-[3/4] rounded-lg overflow-hidden">
                  <img
                    src={storefrontImg}
                    alt="Scissors Magic Peelamedu storefront signage"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-salon-crimson font-display font-semibold text-xs uppercase tracking-[0.22em]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About Scissors Magic</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-salon-ink tracking-tight leading-tight">
                MORE THAN JUST A HAIRCUT.
              </h2>
            </div>

            <div className="space-y-4 text-salon-muted text-base sm:text-lg leading-relaxed">
              <p>
                Located on Vetrilaikara Street in Peelamedu, Coimbatore,{' '}
                <strong className="text-salon-ink font-semibold">
                  Scissors Magic Men&apos;s Beauty Salon
                </strong>{' '}
                is a dedicated men&apos;s grooming destination built around one simple standard:
                getting your style right the way you want it.
              </p>
              <p>
                From the calm fluted sage-slate interior and comfortable styling chairs to careful
                finishing in front of well-lit mirrors, every detail is designed to make your
                grooming session relaxed, personal, and consistently sharp.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-4 border border-salon-sage/15 shadow-soft flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-salon-crimson shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-semibold text-sm sm:text-base text-salon-ink">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-salon-muted mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
