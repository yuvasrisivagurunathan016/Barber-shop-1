import React from 'react';
import { motion } from 'framer-motion';
import {
  Scissors,
  Sparkles,
  Ruler,
  SlidersHorizontal,
  Droplets,
  Palette,
  UserCheck,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES } from '../data/salonData';

const ICON_MAP = {
  Scissors,
  Sparkles,
  Ruler,
  SlidersHorizontal,
  Droplets,
  Palette,
  UserCheck,
};

export function Services({ onSelectService }) {
  return (
    <section id="services" className="py-20 sm:py-28 bg-fluted-light border-y border-salon-sage/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl space-y-3">
            <span className="inline-block font-display text-xs font-semibold uppercase tracking-[0.22em] text-salon-crimson">
              Grooming Menu
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-salon-ink tracking-tight">
              Tailored Men&apos;s Grooming Services
            </h2>
          </div>
          <p className="text-salon-muted text-sm sm:text-base max-w-md leading-relaxed">
            Thoughtful care for hair, beard, and skin. Reach out directly for current service
            pricing or styling advice before your visit.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const IconComponent = ICON_MAP[service.iconName] || Scissors;
            const isLast = index === SERVICES.length - 1;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className={`group bg-white rounded-2xl p-7 border border-salon-sage/20 shadow-soft hover:shadow-card hover:border-salon-crimson/35 transition-all flex flex-col justify-between ${
                  isLast ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-salon-mist group-hover:bg-salon-crimson text-salon-sage-dark group-hover:text-white flex items-center justify-center transition-colors duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="font-display font-semibold text-xs tracking-widest text-salon-sage">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-salon-ink group-hover:text-salon-crimson transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-salon-muted mt-2.5 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-salon-sage/15 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-salon-mist text-salon-sage-dark">
                    {service.pricing}
                  </span>
                  <a
                    href="#appointment"
                    onClick={() => onSelectService?.(service.title)}
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-salon-crimson hover:text-salon-crimson-dark transition-colors"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
