import { useState, FormEvent, CSSProperties } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { SCHOOL_CONTENT } from '../data/schoolContent';

interface AdmissionFormState {
  parentName: string;
  phone: string;
  childName: string;
  classApplyingFor: string;
  message: string;
}

const INITIAL_FORM: AdmissionFormState = {
  parentName: '',
  phone: '',
  childName: '',
  classApplyingFor: 'JSS1',
  message: '',
};

export function AdmissionsSection() {
  const [form, setForm] = useState<AdmissionFormState>(INITIAL_FORM);
  const [submittedData, setSubmittedData] = useState<AdmissionFormState | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.parentName.trim() || !form.phone.trim() || !form.childName.trim()) {
      setError('Please complete the parent name, phone/WhatsApp number, and child’s name.');
      return;
    }
    setError('');
    setSubmittedData(form);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmittedData(null);
    setError('');
  };

  return (
    <section id="admissions" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#B91C1C] mb-2">
            {SCHOOL_CONTENT.admissions.sectionEyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#132B4F] tracking-tight">
            {SCHOOL_CONTENT.admissions.heading}
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            {SCHOOL_CONTENT.admissions.intro}
          </p>
        </div>

        {/* 4 Simple Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {SCHOOL_CONTENT.admissions.steps.map((item, idx) => (
            <div
              key={item.step}
              data-reveal
              style={{ '--reveal-delay': `${idx * 90}ms` } as CSSProperties}
              className="card-lift bg-[#F4F8FC] border border-[#D8E3EE] border-t-2 border-t-[#B91C1C] rounded-2xl p-6"
            >
              <p className="text-xs font-semibold tracking-widest text-[#B91C1C] tabular-nums">
                STEP {item.step}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#132B4F]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Admission Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div
            data-reveal
            className="lg:col-span-5 bg-[#132B4F] text-white rounded-2xl p-6 sm:p-8"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-[#7EC4EE]">
              Admissions Desk
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white">
              {SCHOOL_CONTENT.identity.admissionsNotice}
            </h3>
            <p className="mt-3 text-sm text-white/80 leading-relaxed">
              Complete the enquiry form to let our admissions team know your child’s current stage
              and preferred class. We will reach out to schedule a school visit and assessment.
            </p>

            <dl className="mt-8 pt-6 border-t border-white/15 space-y-4 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#7EC4EE]">School Address</dt>
                <dd className="mt-1 text-white/95">{SCHOOL_CONTENT.contact.address}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#7EC4EE]">Phone / WhatsApp</dt>
                <dd className="mt-1 text-white/95">{SCHOOL_CONTENT.contact.phone}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#7EC4EE]">Official Email</dt>
                <dd className="mt-1 text-white/95">{SCHOOL_CONTENT.contact.email}</dd>
              </div>
            </dl>
          </div>

          <div
            data-reveal
            style={{ '--reveal-delay': '100ms' } as CSSProperties}
            className="lg:col-span-7 bg-[#F4F8FC] border border-[#D8E3EE] rounded-2xl p-6 sm:p-8"
          >
            {submittedData ? (
              <div role="status" aria-live="polite" className="py-4">
                <div className="inline-flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span>Admission Enquiry Received (Demo Preview)</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#132B4F]">
                  Thank you, {submittedData.parentName}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  We have prepared your enquiry for{' '}
                  <strong className="text-[#132B4F]">{submittedData.childName}</strong> (
                  {submittedData.classApplyingFor}). Because this is a preview site, no data was
                  transmitted online. When deployed on the school’s live domain, submissions will be
                  sent directly to{' '}
                  <span className="font-semibold text-[#132B4F]">
                    {SCHOOL_CONTENT.contact.email}
                  </span>
                  .
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#132B4F] hover:bg-[#1B3B6B] rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                >
                  <span>Submit Another Enquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#D8E3EE]">
                  <h3 className="font-display text-xl font-semibold text-[#132B4F]">
                    Admission Enquiry Form
                  </h3>
                  <span className="text-xs text-[#64748B]">
                    Connects to {SCHOOL_CONTENT.contact.email}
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
                      htmlFor="adm-parent-name"
                      className="block text-sm font-medium text-[#132B4F] mb-1.5"
                    >
                      Parent / Guardian Name <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      id="adm-parent-name"
                      type="text"
                      required
                      value={form.parentName}
                      onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                      placeholder="e.g. Mrs. Amina Bello"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#132B4F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#132B4F] focus:ring-2 focus:ring-[#7EC4EE]/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="adm-phone"
                      className="block text-sm font-medium text-[#132B4F] mb-1.5"
                    >
                      Phone / WhatsApp Number <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      id="adm-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 0803 000 0000"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#132B4F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#132B4F] focus:ring-2 focus:ring-[#7EC4EE]/60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="adm-child-name"
                      className="block text-sm font-medium text-[#132B4F] mb-1.5"
                    >
                      Child’s Full Name <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      id="adm-child-name"
                      type="text"
                      required
                      value={form.childName}
                      onChange={(e) => setForm({ ...form, childName: e.target.value })}
                      placeholder="Child's full name"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#132B4F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#132B4F] focus:ring-2 focus:ring-[#7EC4EE]/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="adm-class"
                      className="block text-sm font-medium text-[#132B4F] mb-1.5"
                    >
                      Class Applying For <span className="text-[#B91C1C]">*</span>
                    </label>
                    <select
                      id="adm-class"
                      value={form.classApplyingFor}
                      onChange={(e) => setForm({ ...form, classApplyingFor: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#132B4F] focus:outline-none focus:border-[#132B4F] focus:ring-2 focus:ring-[#7EC4EE]/60"
                    >
                      {SCHOOL_CONTENT.admissions.classOptions.map((level) => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="adm-message"
                    className="block text-sm font-medium text-[#132B4F] mb-1.5"
                  >
                    Message or Questions
                  </label>
                  <textarea
                    id="adm-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Preferred visit date, transfer questions, or notes for the admissions desk"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#132B4F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#132B4F] focus:ring-2 focus:ring-[#7EC4EE]/60"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132B4F]"
                  >
                    <span>Send Admission Enquiry</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <p className="text-xs text-[#64748B]">
                    Demo preview only — no personal data is stored or sent.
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
