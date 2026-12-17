import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

export function Location() {
  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-fluted-light border-t border-salon-sage/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl space-y-3 mb-12"
        >
          <span className="inline-block font-display text-xs font-semibold uppercase tracking-[0.22em] text-salon-crimson">
            Visit The Salon
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-salon-ink tracking-tight">
            Find Us in Peelamedu
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 bg-white rounded-3xl p-8 sm:p-10 border border-salon-sage/20 shadow-card flex flex-col justify-between gap-8"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-salon-mist text-salon-crimson flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm uppercase tracking-wider text-salon-ink">
                    Salon Address
                  </h3>
                  <p className="text-sm sm:text-base text-salon-muted mt-1 leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-salon-mist text-salon-crimson flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm uppercase tracking-wider text-salon-ink">
                    Phone &amp; WhatsApp
                  </h3>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-block text-base sm:text-lg font-semibold text-salon-ink hover:text-salon-crimson transition-colors mt-1"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-salon-mist text-salon-crimson flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm uppercase tracking-wider text-salon-ink">
                    Closing Time
                  </h3>
                  <p className="text-sm sm:text-base text-salon-muted mt-1">
                    Closes at <strong className="text-salon-ink">{BUSINESS_INFO.closingTime}</strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-salon-sage/15 flex flex-col sm:flex-row gap-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-salon-crimson hover:bg-salon-crimson-dark text-white font-semibold text-sm px-6 py-3.5 rounded-full shadow-crimson transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 border border-salon-sage/35 hover:border-salon-ink text-salon-ink font-semibold text-sm px-6 py-3.5 rounded-full transition-colors"
              >
                <Phone className="w-4 h-4 text-salon-crimson" />
                <span>Call Now</span>
              </a>
            </div>
          </motion.div>

          {/* Embedded Google Maps Location */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 bg-white rounded-3xl p-3 border border-salon-sage/20 shadow-card min-h-[360px] lg:min-h-[440px] flex flex-col"
          >
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-salon-mist">
              <iframe
                title="Scissors Magic Men's Beauty Salon Location Map"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-full min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
