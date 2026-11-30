import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { CAFE_CONTACT } from '../data/bakeryData';
import { submitLead } from '../lib/api';
import { Button } from '../components/Button';
import { InputField, TextareaField } from '../components/InputField';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [mapPinNote, setMapPinNote] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setIsSubmitting(true);
    setSubmitError('');
    try {
      await submitLead({
        source: 'contact_form',
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
      });
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to send message right now.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#F5EBDD] border-b border-[#70452F]/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold mb-2">
            Visit or Write to Us
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29221E] mb-3">
            Get in Touch
          </h1>
          <p className="text-base text-[#29221E]/75 max-w-2xl">
            Have a question about custom celebration cakes, dietary accommodations, table reservations, or event catering? We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Info + Google Maps Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-[#70452F]/10 p-7 space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-[#29221E] mb-4">
                  Café Details &amp; Hours
                </h2>
                <div className="space-y-4 text-sm text-[#29221E]/80">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#F5EBDD] flex items-center justify-center text-[#70452F] shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#29221E]">Café Address</p>
                      <p>{CAFE_CONTACT.addressLine1}</p>
                      <p>{CAFE_CONTACT.addressLine2}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#F5EBDD] flex items-center justify-center text-[#70452F] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#29221E]">Contact Number</p>
                      <p className="tabular-nums">{CAFE_CONTACT.phone}</p>
                      <p className="tabular-nums text-xs text-[#29221E]/60">
                        WhatsApp &amp; Catering: {CAFE_CONTACT.mobile}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#F5EBDD] flex items-center justify-center text-[#70452F] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#29221E]">Email Address</p>
                      <p>{CAFE_CONTACT.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#F5EBDD] flex items-center justify-center text-[#70452F] shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-[#29221E] mb-1">Opening Hours</p>
                      {CAFE_CONTACT.hours.map((row) => (
                        <div
                          key={row.day}
                          className="flex justify-between gap-2 text-xs py-0.5"
                        >
                          <span className="text-[#29221E]/70">{row.day}</span>
                          <span className="font-medium tabular-nums text-[#70452F]">
                            {row.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#70452F]/10 flex items-center justify-between">
                <span className="text-xs font-medium text-[#29221E]/70">
                  Follow Our Daily Bakes
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href="#instagram"
                    onClick={(e) => e.preventDefault()}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#70452F] hover:underline"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>@tostycafebakery</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Styled Google Maps Location Placeholder */}
            <div className="relative rounded-3xl overflow-hidden border border-[#70452F]/15 bg-[#EADBC7] min-h-[260px] flex flex-col justify-between p-5">
              {/* Architectural Neighbourhood Street Grid SVG */}
              <svg
                viewBox="0 0 400 240"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-55"
              >
                <rect width="400" height="240" fill="#EFE4D4" />
                <path
                  d="M0 70 L400 55 M0 155 L400 175 M110 0 L95 240 M265 0 L285 240"
                  stroke="#FAF7F1"
                  strokeWidth="12"
                  fill="none"
                />
                <path
                  d="M180 0 L185 240 M0 115 L400 110"
                  stroke="#FAF7F1"
                  strokeWidth="6"
                  fill="none"
                />
                <circle cx="275" cy="112" r="24" fill="#A66B43" fillOpacity="0.15" />
                <text x="18" y="48" fill="#70452F" fontSize="10" opacity="0.55">
                  Hill Road
                </text>
                <text x="200" y="102" fill="#70452F" fontSize="10" opacity="0.55">
                  Chapel Road
                </text>
                <text x="295" y="195" fill="#70452F" fontSize="10" opacity="0.55">
                  Veronica Quarters
                </text>
              </svg>

              <div className="relative z-10 flex items-center justify-between">
                <span className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-[#70452F] shadow-sm">
                  Google Maps Location · Bandra West
                </span>
              </div>

              {/* Pin Marker */}
              <div className="relative z-10 self-center my-4 flex flex-col items-center">
                <div className="bg-[#70452F] text-[#FAF7F1] px-4 py-2 rounded-2xl shadow-lg text-center">
                  <p className="font-serif italic text-base leading-none">Tosty</p>
                  <p className="text-[10px] tracking-wider uppercase opacity-80 mt-0.5">
                    14 Chapel Road
                  </p>
                </div>
                <div className="w-3 h-3 bg-[#70452F] rotate-45 -mt-1.5" />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-2 bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-sm">
                <span className="text-xs text-[#29221E]/80">
                  2 mins walk from St. Veronica Lane
                </span>
                <button
                  type="button"
                  onClick={() => setMapPinNote((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#70452F] hover:underline cursor-pointer shrink-0"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>{mapPinNote ? 'Hide Landmark' : 'Directions'}</span>
                </button>
              </div>

              {mapPinNote && (
                <div className="relative z-10 mt-2 rounded-xl bg-[#29221E] text-[#F5EBDD] px-3.5 py-2.5 text-xs">
                  Landmark: Opposite Old Banyan Courtyard, 14 Chapel Road, Bandra West (Complimentary cycle &amp; valet parking available).
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Contact Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-[#70452F]/10 p-7 sm:p-10 shadow-sm">
              <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold mb-1">
                Send a Note
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#29221E] mb-2">
                We’d love to hear from you
              </h2>
              <p className="text-sm text-[#29221E]/70 mb-8">
                Whether you are reserving a sunlit corner table or planning a bespoke dessert table, send us a quick message below.
              </p>

              {submitted ? (
                <div className="rounded-2xl bg-[#F5EBDD]/65 border border-[#70452F]/15 p-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-white text-[#70452F] flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#29221E]">
                    Message Sent Successfully
                  </h3>
                  <p className="text-sm text-[#29221E]/75 max-w-md mx-auto">
                    Thank you for reaching out to Tosty Café &amp; Bakery. Our café manager will reply shortly.
                  </p>
                  <Button
                    variant="primary"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <InputField
                      label="Full Name"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Riya Kapoor"
                    />
                    <InputField
                      label="Email Address"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="riya@example.com"
                    />
                  </div>

                  <InputField
                    label="Phone Number"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+91 98200 12345"
                  />

                  <TextareaField
                    label="Message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell us how we can make your day or celebration warmer..."
                  />

                  {submitError && (
                    <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                      {submitError}
                    </p>
                  )}

                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
