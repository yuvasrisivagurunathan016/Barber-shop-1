import React from 'react';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BUSINESS_INFO, NAV_LINKS, SERVICES } from '../data/salonData';

export function Footer({ onSelectService }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-salon-ink text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark variant="light" />
            <p className="text-xs font-display tracking-[0.18em] text-salon-oak uppercase font-semibold">
              {BUSINESS_INFO.subTagline}
            </p>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Professional men&apos;s grooming in Peelamedu, Coimbatore—focused on clean cuts,
              sharp beard styling, and personal attention to your instructions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-salon-oak">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-salon-oak">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#appointment"
                    onClick={() => onSelectService?.(service.title)}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-salon-oak">
              Contact &amp; Location
            </h3>
            <ul className="space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-salon-crimson shrink-0 mt-1" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-salon-crimson shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-white transition-colors font-medium"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-salon-crimson shrink-0" />
                <span>Closes at {BUSINESS_INFO.closingTime}</span>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-salon-oak hover:text-white transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Peelamedu, Coimbatore, Tamil Nadu – 641004</p>
        </div>
      </div>
    </footer>
  );
}
