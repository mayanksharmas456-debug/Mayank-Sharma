import React, { useState } from 'react';
import { ArrowRight, Check, CheckCircle2, X } from 'lucide-react';
import { SERVICES_LIST } from '../data/bakeryData';
import { submitLead } from '../lib/api';
import { PageRoute, ServiceItem } from '../types';
import { Button } from '../components/Button';
import { InputField, TextareaField } from '../components/InputField';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    guestCount: '',
    notes: '',
  });
  const [submittedService, setSubmittedService] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleOpenEnquiry = (service: ServiceItem) => {
    if (service.id === 'srv-online-ordering' || service.id === 'srv-takeaway') {
      onNavigate('order-online');
      return;
    }
    setActiveService(service);
    setSubmittedService(null);
    setSubmitError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeService) return;
    setIsSubmitting(true);
    setSubmitError('');
    try {
      await submitLead({
        source: 'service_enquiry',
        name: formState.name.trim(),
        email: formState.email.trim(),
        phone: formState.phone.trim(),
        serviceType: activeService.title,
        eventDate: formState.eventDate,
        guestCount: formState.guestCount,
        message: formState.notes.trim() || `Enquiry for ${activeService.title}`,
      });
      setSubmittedService(activeService.title);
      setFormState({
        name: '',
        email: '',
        phone: '',
        eventDate: '',
        guestCount: '',
        notes: '',
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to submit enquiry right now.'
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
            Hospitality &amp; Bespoke Baking
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29221E] mb-4 max-w-3xl">
            Thoughtful Services for Every Table &amp; Gathering
          </h1>
          <p className="text-base text-[#29221E]/75 max-w-2xl leading-relaxed">
            Whether you are stopping by for a quiet morning espresso, ordering breakfast to your desk, or hosting a hundred-guest celebration, Tosty brings artisanal warmth to every occasion.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col bg-white rounded-2xl border border-[#70452F]/10 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#70452F]/8"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5EBDD]">
                <SafeImage
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs text-[#A66B43] font-medium mb-1">
                  {service.subtitle}
                </p>
                <h2 className="text-xl font-semibold text-[#29221E] mb-2.5">
                  {service.title}
                </h2>
                <p className="text-sm text-[#29221E]/75 leading-relaxed mb-5">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-6 flex-1">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[#29221E]/80"
                    >
                      <Check className="w-3.5 h-3.5 text-[#70452F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => handleOpenEnquiry(service)}
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Enquiry Modal */}
      {activeService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#29221E]/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={`Enquire about ${activeService.title}`}
        >
          <div
            className="fixed inset-0"
            onClick={() => setActiveService(null)}
          />
          <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#70452F]/15 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A66B43] mb-1">
                  Service Enquiry
                </p>
                <h3 className="text-2xl font-semibold text-[#29221E]">
                  {activeService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close enquiry modal"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#29221E]/60 hover:bg-[#F5EBDD] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedService ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#F5EBDD] text-[#70452F] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-semibold text-[#29221E]">
                  Enquiry Received
                </h4>
                <p className="text-sm text-[#29221E]/75 max-w-sm mx-auto leading-relaxed">
                  Thank you! Our hospitality team will respond to your{' '}
                  <strong>{submittedService}</strong> request within 4 business hours.
                </p>
                <div className="pt-2">
                  <Button
                    variant="primary"
                    onClick={() => setActiveService(null)}
                  >
                    Done
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <InputField
                  label="Full Name"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  placeholder="Aarav Sharma"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Email Address"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    placeholder="aarav@example.com"
                  />
                  <InputField
                    label="Phone Number"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState({ ...formState, phone: e.target.value })
                    }
                    placeholder="+91 98200 12345"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Preferred Date"
                    type="date"
                    value={formState.eventDate}
                    onChange={(e) =>
                      setFormState({ ...formState, eventDate: e.target.value })
                    }
                  />
                  <InputField
                    label="Estimated Guests"
                    type="number"
                    min="1"
                    value={formState.guestCount}
                    onChange={(e) =>
                      setFormState({ ...formState, guestCount: e.target.value })
                    }
                    placeholder="25"
                  />
                </div>
                <TextareaField
                  label="Flavour Preferences or Details"
                  rows={3}
                  value={formState.notes}
                  onChange={(e) =>
                    setFormState({ ...formState, notes: e.target.value })
                  }
                  placeholder="Tell us about dietary preferences, cake flavours, or seating requests..."
                />
                {submitError && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                    {submitError}
                  </p>
                )}

                <div className="pt-2 flex justify-end gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setActiveService(null)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
