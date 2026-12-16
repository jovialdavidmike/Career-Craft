import { useState, useEffect, FormEvent, CSSProperties } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';
import { SCHOOL_CONTENT } from '../data/schoolContent';

interface ContactSectionProps {
  selectedTopic: string;
}

export function ContactSection({ selectedTopic }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [topic, setTopic] = useState(selectedTopic || 'General Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  useEffect(() => {
    if (selectedTopic) {
      setTopic(selectedTopic);
    }
  }, [selectedTopic]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !message.trim()) {
      setError('Please enter your name, phone or email, and a short message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setContactInfo('');
    setMessage('');
    setSubmitted(false);
    setError('');
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F4F8FC] border-t border-[#D8E3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#B91C1C] mb-2">
            Contact Career Craft Academy
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#132B4F] tracking-tight">
            Reach Our School Office in Abuja
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            For parent enquiries, school visits, or corporate and NGO partnership conversations,
            reach out using the details or form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details + WhatsApp Placeholder */}
          <div data-reveal className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#D8E3EE] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    School Address
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-[#132B4F]">
                    {SCHOOL_CONTENT.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#D8E3EE]">
                <Phone className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Phone / WhatsApp
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-[#132B4F]">
                    {SCHOOL_CONTENT.contact.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#D8E3EE]">
                <Mail className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Official Email
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-[#132B4F]">
                    {SCHOOL_CONTENT.contact.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#D8E3EE]">
                <Clock className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    School Hours
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-[#132B4F]">
                    {SCHOOL_CONTENT.contact.hours}
                  </p>
                </div>
              </div>

              {/* WhatsApp Button Placeholder */}
              <div className="pt-5 border-t border-[#D8E3EE]">
                {SCHOOL_CONTENT.contact.whatsappHref ? (
                  <a
                    href={SCHOOL_CONTENT.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Message Us on WhatsApp</span>
                  </a>
                ) : (
                  <div>
                    <button
                      type="button"
                      onClick={() => setWhatsappNotice((prev) => !prev)}
                      className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                    >
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp Enquiry — {SCHOOL_CONTENT.contact.whatsappDisplay}</span>
                    </button>
                    {whatsappNotice && (
                      <p
                        role="status"
                        className="mt-2.5 text-xs text-[#475569] bg-[#F4F8FC] border border-[#D8E3EE] rounded-lg p-3 leading-relaxed"
                      >
                        WhatsApp placeholder: Add the school’s official{' '}
                        <code className="font-mono">https://wa.me/234...</code> link inside{' '}
                        <code className="font-mono">schoolContent.ts</code> to activate direct
                        WhatsApp chat.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            data-reveal
            style={{ '--reveal-delay': '100ms' } as CSSProperties}
            className="lg:col-span-7 bg-white border border-[#D8E3EE] rounded-2xl p-6 sm:p-8"
          >
            {submitted ? (
              <div role="status" aria-live="polite" className="py-4">
                <div className="inline-flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span>Message Prepared (Demo Preview)</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#132B4F]">
                  Thank you for reaching out, {name}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  Your <strong className="text-[#132B4F]">{topic}</strong> message is ready. In
                  this preview build, no message is transmitted. Once connected to the school’s
                  hosting and domain, messages will deliver directly to{' '}
                  <span className="font-semibold text-[#132B4F]">
                    {SCHOOL_CONTENT.contact.email}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#132B4F] hover:bg-[#1B3B6B] rounded-lg transition-colors"
                >
                  <span>Send Another Message</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#D8E3EE]">
                  <h3 className="font-display text-xl font-semibold text-[#132B4F]">
                    Send a Message
                  </h3>
                  <span className="text-xs text-[#64748B]">
                    Destination: {SCHOOL_CONTENT.contact.email}
                  </span>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="p-3.5 text-sm font-medium text-red-900 bg-red-50 border border-red-200 rounded-lg"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#132B4F] mb-1.5"
                    >
                      Your Name <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name or organisation"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F4F8FC] border border-[#CBD5E1] rounded-lg text-[#132B4F] placeholder:text-[#94A3B8] focus:outline-none focus:bg-white focus:border-[#132B4F] focus:ring-2 focus:ring-[#7EC4EE]/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block text-sm font-medium text-[#132B4F] mb-1.5"
                    >
                      Phone Number or Email <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="e.g. name@organisation.org or 080..."
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F4F8FC] border border-[#CBD5E1] rounded-lg text-[#132B4F] placeholder:text-[#94A3B8] focus:outline-none focus:bg-white focus:border-[#132B4F] focus:ring-2 focus:ring-[#7EC4EE]/60"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-sm font-medium text-[#132B4F] mb-1.5"
                  >
                    Enquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F4F8FC] border border-[#CBD5E1] rounded-lg text-[#132B4F] focus:outline-none focus:bg-white focus:border-[#132B4F] focus:ring-2 focus:ring-[#7EC4EE]/60"
                  >
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="School Visit">Schedule a School Visit</option>
                    <option value="Corporate / NGO Partnership">
                      Corporate / NGO Partnership & Sponsorship
                    </option>
                    <option value="Admissions">Admissions Question</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#132B4F] mb-1.5"
                  >
                    Message <span className="text-[#B91C1C]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can Career Craft Academy assist you or collaborate with your organisation?"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F8FC] border border-[#CBD5E1] rounded-lg text-[#132B4F] placeholder:text-[#94A3B8] focus:outline-none focus:bg-white focus:border-[#132B4F] focus:ring-2 focus:ring-[#7EC4EE]/60"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#132B4F] hover:bg-[#1B3B6B] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <p className="text-xs text-[#64748B]">
                    Demo preview only — ready for official school email integration.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
