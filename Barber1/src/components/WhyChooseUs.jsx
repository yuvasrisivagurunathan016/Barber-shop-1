import React from 'react';
import { motion } from 'framer-motion';
import { Ear, Sliders, Scissors, MapPin, Award } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/salonData';

const ICON_MAP = {
  Ear,
  Sliders,
  Scissors,
  MapPin,
  Award,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="py-20 sm:py-28 bg-fluted-sage text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-5 lg:sticky lg:top-28"
          >
            <span className="inline-block font-display text-xs font-semibold uppercase tracking-[0.22em] text-salon-oak">
              Why Choose Us
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              Precision That Respects Your Style.
            </h2>
            <p className="text-white/80 text-base sm:text-lg leading-relaxed">
              Great grooming isn&apos;t rushed or one-size-fits-all. Customers across Peelamedu
              choose Scissors Magic because every detail follows your preferences.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm text-sm text-white/90">
                <span className="w-2 h-2 rounded-full bg-salon-crimson ring-4 ring-salon-crimson/30" />
                <span>Cut to your instructions, every visit</span>
              </div>
            </div>
          </motion.div>

          {/* 5 Pillars Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_US.map((item, idx) => {
              const IconComponent = ICON_MAP[item.iconName] || Scissors;
              const isFullRow = idx === WHY_CHOOSE_US.length - 1;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`rounded-2xl p-6 bg-salon-olive-dark/55 backdrop-blur-sm border border-white/15 hover:border-salon-oak/60 transition-colors ${
                    isFullRow ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-salon-oak mb-4">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/75 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
