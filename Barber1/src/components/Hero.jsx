import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, MapPin, Clock, Scissors } from 'lucide-react';
import workstationImg from '../assets/images/salon-workstation.jpg';
import receptionImg from '../assets/images/salon-reception.jpg';
import { BUSINESS_INFO } from '../data/salonData';

export function Hero() {
  return (
    <section
      id="home"
      className="relative bg-fluted-sage text-white pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      {/* Ambient architectural lighting glow mirroring the salon's vertical LED mirrors */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-white/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-salon-alabaster/15 to-transparent"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase text-white/95">
                <MapPin className="w-3.5 h-3.5 text-salon-oak" />
                Peelamedu, Coimbatore
              </span>
              <a
                href="#reviews"
                className="inline-flex items-center gap-1.5 bg-salon-olive-dark/70 backdrop-blur-sm border border-salon-oak/35 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white hover:border-salon-oak transition-colors"
              >
                <Star className="w-3.5 h-3.5 fill-salon-brass text-salon-brass" />
                <span>
                  {BUSINESS_INFO.rating}/5 ({BUSINESS_INFO.reviewCount} Google Reviews)
                </span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <p className="font-display text-xs sm:text-sm uppercase tracking-[0.26em] text-salon-oak font-semibold">
                {BUSINESS_INFO.name}
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05] text-white">
                LOOK SHARP.
                <span className="block text-salon-oak mt-1">FEEL CONFIDENT.</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-white/85 max-w-xl leading-relaxed"
            >
              Experience professional men&apos;s grooming with attention to every detail. Your
              style deserves the right touch.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1"
            >
              <a
                href="#appointment"
                className="inline-flex items-center justify-center gap-2.5 bg-salon-crimson hover:bg-salon-crimson-dark text-white font-semibold text-sm sm:text-base px-7 py-4 rounded-full shadow-crimson transition-all hover:-translate-y-0.5"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm sm:text-base px-7 py-4 rounded-full backdrop-blur-sm transition-all"
              >
                <Scissors className="w-4 h-4 text-salon-oak" />
                <span>Explore Our Services</span>
              </a>
            </motion.div>

            {/* Quick Facts Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-white/80"
            >
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-salon-oak shrink-0" />
                <span>Open Daily · Closes {BUSINESS_INFO.closingTime}</span>
              </div>
              <div className="flex items-center gap-2.5 sm:col-span-2">
                <MapPin className="w-4 h-4 text-salon-oak shrink-0" />
                <span>{BUSINESS_INFO.landmark}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Editorial Photography Composition */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-[360px] sm:max-w-[400px]"
            >
              {/* Crimson brand accent backdrop plate */}
              <div
                className="absolute -top-4 -right-4 w-3/4 h-3/4 rounded-3xl bg-salon-crimson/90 -z-0"
                aria-hidden="true"
              />
              {/* Warm oak frame accent */}
              <div
                className="absolute -bottom-4 -left-4 w-2/3 h-2/3 rounded-3xl border-2 border-salon-oak/60 -z-0"
                aria-hidden="true"
              />

              {/* Primary Real Salon Workstation Photograph */}
              <div className="relative z-10 rounded-2xl overflow-hidden bg-salon-olive-dark shadow-2xl border border-white/20">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={workstationImg}
                    alt="Scissors Magic grooming chair, fluted sage-slate wall, and illuminated styling mirror in Peelamedu"
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                  />
                </div>
                <div className="bg-salon-olive-dark/95 px-5 py-3.5 flex items-center justify-between border-t border-white/10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-salon-oak">
                      Inside Our Studio
                    </p>
                    <p className="text-sm font-medium text-white">
                      Peelamedu, Coimbatore
                    </p>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20" />
                </div>
              </div>

              {/* Secondary Real Reception Photograph Inset */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="hidden sm:block absolute -left-14 bottom-12 z-20 w-36 rounded-xl overflow-hidden shadow-2xl border-2 border-white bg-white"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={receptionImg}
                    alt="Scissors Magic reception counter and interior brand plaque"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
