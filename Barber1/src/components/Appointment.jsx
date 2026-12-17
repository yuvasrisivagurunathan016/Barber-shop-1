import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  Calendar,
  Clock,
  CheckCircle2,
  User,
  Scissors,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/salonData';

export function Appointment({ preselectedService }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: SERVICES[0].title,
    date: '',
    time: '',
    notes: '',
  });
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hello Scissors Magic Men's Beauty Salon,`,
      `I would like to enquire about an appointment:`,
      ``,
      `• Name: ${formData.name.trim()}`,
      `• Phone: ${formData.phone.trim()}`,
      `• Preferred Service: ${formData.service}`,
      `• Preferred Date: ${formData.date || 'Flexible'}`,
      `• Preferred Time: ${formData.time || 'Any available slot (before 9:30 PM)'}`,
    ];
    if (formData.notes.trim()) {
      lines.push(`• Styling Notes: ${formData.notes.trim()}`);
    }
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('Please enter your name and phone number so we can confirm your slot.');
      return;
    }
    const url = buildWhatsAppUrl();
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <section id="appointment" className="py-20 sm:py-28 bg-salon-alabaster">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-card border border-salon-sage/20 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Editorial Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 bg-fluted-sage text-white p-8 sm:p-12 flex flex-col justify-between gap-10"
          >
            <div className="space-y-5">
              <span className="inline-block font-display text-xs font-semibold uppercase tracking-[0.22em] text-salon-oak">
                Appointments &amp; Enquiries
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight leading-tight">
                YOUR NEXT LOOK STARTS HERE.
              </h2>
              <p className="text-white/80 text-base leading-relaxed">
                Send your preferred service, date, and time straight to our salon via WhatsApp, or
                call us directly to check availability.
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-salon-olive-dark/60 border border-white/15 p-5 space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="w-4 h-4 text-salon-oak shrink-0" />
                  <span>Open daily · Closes at {BUSINESS_INFO.closingTime}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-salon-oak shrink-0" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </div>
              </div>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-white text-salon-ink hover:bg-salon-oak font-semibold text-sm px-6 py-4 rounded-full transition-colors shadow-soft"
              >
                <Phone className="w-4 h-4 text-salon-crimson" />
                <span>Call {BUSINESS_INFO.phoneDisplay} Directly</span>
              </a>
            </div>
          </motion.div>

          {/* Right Appointment Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 p-8 sm:p-12"
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="appt-name"
                    className="block text-xs font-display font-semibold uppercase tracking-wider text-salon-ink mb-2"
                  >
                    Customer Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-salon-sage absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="appt-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-salon-sage/30 bg-salon-alabaster/60 text-salon-ink placeholder:text-salon-muted/60 focus:outline-none focus:ring-2 focus:ring-salon-crimson/30 focus:border-salon-crimson transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="appt-phone"
                    className="block text-xs font-display font-semibold uppercase tracking-wider text-salon-ink mb-2"
                  >
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-salon-sage absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="appt-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-salon-sage/30 bg-salon-alabaster/60 text-salon-ink placeholder:text-salon-muted/60 focus:outline-none focus:ring-2 focus:ring-salon-crimson/30 focus:border-salon-crimson transition-all text-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="appt-service"
                  className="block text-xs font-display font-semibold uppercase tracking-wider text-salon-ink mb-2"
                >
                  Preferred Service
                </label>
                <div className="relative">
                  <Scissors className="w-4 h-4 text-salon-sage absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="appt-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-salon-sage/30 bg-salon-alabaster/60 text-salon-ink focus:outline-none focus:ring-2 focus:ring-salon-crimson/30 focus:border-salon-crimson transition-all text-sm"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="Complete Grooming Package">Complete Grooming Package</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="appt-date"
                    className="block text-xs font-display font-semibold uppercase tracking-wider text-salon-ink mb-2"
                  >
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-salon-sage absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="appt-date"
                      name="date"
                      type="date"
                      min={todayStr}
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-salon-sage/30 bg-salon-alabaster/60 text-salon-ink focus:outline-none focus:ring-2 focus:ring-salon-crimson/30 focus:border-salon-crimson transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="appt-time"
                    className="block text-xs font-display font-semibold uppercase tracking-wider text-salon-ink mb-2"
                  >
                    Preferred Time (Before 9:30 PM)
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-salon-sage absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="appt-time"
                      name="time"
                      type="time"
                      max="21:15"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-salon-sage/30 bg-salon-alabaster/60 text-salon-ink focus:outline-none focus:ring-2 focus:ring-salon-crimson/30 focus:border-salon-crimson transition-all text-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="appt-notes"
                  className="block text-xs font-display font-semibold uppercase tracking-wider text-salon-ink mb-2"
                >
                  Styling Preferences (Optional)
                </label>
                <textarea
                  id="appt-notes"
                  name="notes"
                  rows={2}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Share any cut, fade, or beard styling instructions..."
                  className="w-full px-4 py-3 rounded-xl border border-salon-sage/30 bg-salon-alabaster/60 text-salon-ink placeholder:text-salon-muted/60 focus:outline-none focus:ring-2 focus:ring-salon-crimson/30 focus:border-salon-crimson transition-all text-sm resize-none"
                />
              </div>

              {error && (
                <p className="text-sm text-salon-crimson font-medium bg-salon-crimson-tint px-4 py-2.5 rounded-xl border border-salon-crimson/20">
                  {error}
                </p>
              )}

              {submittedUrl && (
                <div className="text-sm text-salon-olive-dark bg-salon-mist px-4 py-3 rounded-xl border border-salon-sage/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-salon-olive shrink-0" />
                    <span>WhatsApp enquiry prepared for Scissors Magic.</span>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold uppercase tracking-wider text-salon-crimson underline"
                  >
                    Open WhatsApp Again
                  </a>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 bg-salon-crimson hover:bg-salon-crimson-dark text-white font-semibold text-sm sm:text-base px-6 py-4 rounded-full shadow-crimson transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send WhatsApp Enquiry</span>
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-salon-sage/35 hover:border-salon-ink text-salon-ink font-semibold text-sm px-6 py-4 rounded-full transition-colors"
                >
                  <Phone className="w-4 h-4 text-salon-crimson" />
                  <span>Call Salon</span>
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
