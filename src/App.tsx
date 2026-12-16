import { useEffect, useState, CSSProperties } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Compass,
  FlaskConical,
  GraduationCap,
  Laptop,
  Mail,
  ShieldCheck,
  Trophy,
  Wrench,
} from 'lucide-react';
import { SCHOOL_CONTENT } from './data/schoolContent';
import { Navbar } from './components/Navbar';
import { SchoolMediaFrame } from './components/SchoolMediaFrame';
import { GallerySection } from './components/GallerySection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { ContactSection } from './components/ContactSection';
import { AcademyCrest } from './components/AcademyCrest';
import { BackToTop } from './components/BackToTop';

const VALUE_ICONS = [GraduationCap, ShieldCheck, Wrench];
const PARTNER_ICONS = [Laptop, FlaskConical, Award, Building2];

const MARQUEE_TEXT =
  'Primary & Secondary • Award-Winning Pupils • MTN mPulse Spelling Bee Regional Finalist 2026 • Abuja, Nigeria';

export default function App() {
  const [contactTopic, setContactTopic] = useState('General Enquiry');
  const currentYear = new Date().getFullYear();
  const headlineWords = SCHOOL_CONTENT.hero.headline.split(' ');

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (elements.length === 0) return;

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handlePartnerClick = () => {
    setContactTopic('Corporate / NGO Partnership');
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#132B4F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#132B4F] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 1. HERO SECTION */}
        <section id="home" className="bg-white pt-10 pb-14 sm:pt-16 sm:pb-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Column: Sequenced Headline Words, Subtext & CTAs */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p
                  className="hero-fade-rise text-xs font-semibold tracking-widest uppercase text-[#B91C1C]"
                  style={{ animationDelay: '0ms' }}
                >
                  {SCHOOL_CONTENT.hero.kicker}
                </p>

                <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#132B4F] tracking-tight leading-[1.12]">
                  {headlineWords.map((word, index) => (
                    <span key={`${word}-${index}`}>
                      <span
                        className="hero-word"
                        style={{ animationDelay: `${60 + index * 48}ms` }}
                      >
                        {word}
                      </span>
                      {index < headlineWords.length - 1 ? ' ' : ''}
                    </span>
                  ))}
                </h1>

                <p
                  className="hero-fade-rise mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl"
                  style={{ animationDelay: '420ms' }}
                >
                  {SCHOOL_CONTENT.hero.supportingSentence}
                </p>

                <div
                  className="hero-fade-rise mt-8 flex flex-wrap items-center gap-3.5"
                  style={{ animationDelay: '520ms' }}
                >
                  <a
                    href="#admissions"
                    className="btn-shine inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132B4F]"
                  >
                    <span>{SCHOOL_CONTENT.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#gallery"
                    className="btn-shine inline-flex items-center justify-center px-6 py-3.5 min-h-[44px] text-sm font-semibold text-[#132B4F] bg-[#F4F8FC] hover:bg-[#E6F1FA] border border-[#CBD5E1] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                  >
                    {SCHOOL_CONTENT.hero.secondaryCta}
                  </a>
                </div>
              </div>

              {/* Right Column: Hero Photo Scaling 1.05 -> 1.0 + Soft Navy Gradient + Overlapping Polaroid + Floating Badge */}
              <div className="lg:col-span-6 flex flex-col pt-2 sm:pt-3 pr-2 sm:pr-3">
                <figure className="relative flex-1 flex flex-col rounded-2xl border border-[#D8E3EE] bg-[#F4F8FC] shadow-sm">
                  <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] overflow-hidden rounded-t-2xl">
                    <div className="hero-photo-settle w-full h-full">
                      <SchoolMediaFrame
                        src={SCHOOL_CONTENT.hero.featuredPhoto.image}
                        alt={SCHOOL_CONTENT.hero.featuredPhoto.alt}
                        title={SCHOOL_CONTENT.hero.featuredPhoto.title}
                        uploadHint={SCHOOL_CONTENT.hero.featuredPhoto.uploadHint}
                        categoryLabel="Featured Showcase"
                        priority
                      />
                    </div>

                    {/* Soft navy gradient settling over bottom edge for quiet legibility */}
                    <div
                      aria-hidden="true"
                      className="hero-scrim-settle pointer-events-none absolute inset-0 bg-gradient-to-t from-[#132B4F]/65 via-[#132B4F]/15 to-transparent"
                    />

                    {/* Subtle floating achievement badge entering last */}
                    <div className="hero-badge-float absolute bottom-4 left-4 right-4 sm:right-auto max-w-sm bg-[#132B4F]/92 backdrop-blur-sm border border-[#7EC4EE]/35 rounded-xl px-4 py-2.5 text-white shadow-md">
                      <div className="flex items-center gap-2.5">
                        <Trophy
                          className="w-4 h-4 text-[#C8922A] shrink-0"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7EC4EE]">
                            Verified Showcase
                          </p>
                          <p className="text-xs sm:text-sm font-medium text-white truncate">
                            MTN mPulse Spelling Bee Regional Finalist 2026
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Overlapping Polaroid-style card on top-right corner */}
                  <div
                    className="hero-fade-rise absolute -top-3 -right-1.5 sm:-top-4 sm:-right-3 md:-right-4 z-10 w-20 sm:w-28 md:w-32 bg-white p-1 sm:p-1.5 pb-2 sm:pb-3 rounded-sm border border-[#D8E3EE] shadow-[0_14px_28px_-8px_rgba(19,43,79,0.34)] rotate-[3.5deg]"
                    style={{ animationDelay: '580ms' }}
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden bg-[#F4F8FC]">
                      <img
                        src={SCHOOL_CONTENT.hero.polaroidPhoto.image}
                        alt={SCHOOL_CONTENT.hero.polaroidPhoto.alt}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <p className="mt-1.5 text-center text-[10px] font-medium text-[#132B4F] tracking-tight">
                      {SCHOOL_CONTENT.hero.polaroidPhoto.caption}
                    </p>
                  </div>

                  <figcaption className="px-5 py-3.5 bg-[#F4F8FC] border-t border-[#D8E3EE] rounded-b-2xl text-xs sm:text-sm text-[#475569]">
                    {SCHOOL_CONTENT.hero.featuredPhoto.caption}
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Trust Strip Below Hero Split */}
            <div className="mt-10 sm:mt-14 pt-8 border-t border-[#D8E3EE] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SCHOOL_CONTENT.hero.trustStrip.map((item, idx) => (
                <div
                  key={item.label}
                  data-reveal
                  style={{ '--reveal-delay': `${idx * 90}ms` } as CSSProperties}
                  className="flex items-start gap-3"
                >
                  <span className="text-xs font-semibold text-[#B91C1C] tabular-nums mt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#132B4F]">{item.label}</p>
                    <p className="mt-0.5 text-xs text-[#64748B]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SLOW, ELEGANT MARQUEE STRIP UNDER HERO */}
        <div
          className="marquee-wrapper bg-[#132B4F] text-white border-y border-white/10 overflow-hidden py-3.5 select-none"
          aria-label="School highlights"
        >
          <div className="marquee-track">
            {[0, 1, 2, 3].map((copyIdx) => (
              <span
                key={copyIdx}
                aria-hidden={copyIdx > 0}
                className="inline-flex items-center text-xs sm:text-sm font-medium tracking-wide text-white/90 whitespace-nowrap px-6"
              >
                <span className="text-[#C8922A] mr-6" aria-hidden="true">
                  •
                </span>
                {MARQUEE_TEXT}
              </span>
            ))}
          </div>
        </div>

        {/* 2. WELCOME / ABOUT */}
        <section id="about" className="py-16 sm:py-24 bg-[#F4F8FC] border-b border-[#D8E3EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* School Head Welcome Placeholder */}
              <div
                data-reveal
                className="card-lift lg:col-span-5 bg-white border border-[#D8E3EE] rounded-2xl p-6 sm:p-8"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  {SCHOOL_CONTENT.identity.logoImage ? (
                    <img
                      src={SCHOOL_CONTENT.identity.logoImage}
                      alt={`${SCHOOL_CONTENT.identity.name} logo`}
                      loading="lazy"
                      className="w-12 h-12 rounded-lg object-contain shrink-0"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <AcademyCrest className="w-10 h-10 shrink-0" variant="navy" />
                  )}
                  <div>
                    <p className="text-xs font-semibold tracking-widest uppercase text-[#B91C1C]">
                      {SCHOOL_CONTENT.welcome.sectionEyebrow}
                    </p>
                    <p className="text-xs font-medium text-[#64748B]">
                      {SCHOOL_CONTENT.identity.name}
                    </p>
                  </div>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#132B4F] tracking-tight">
                  {SCHOOL_CONTENT.welcome.heading}
                </h2>

                <div className="mt-5 space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                  {SCHOOL_CONTENT.welcome.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-[#D8E3EE]">
                  <p className="text-sm font-semibold text-[#132B4F]">
                    {SCHOOL_CONTENT.welcome.headName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B]">{SCHOOL_CONTENT.welcome.headTitle}</p>
                </div>
              </div>

              {/* Three Value Cards */}
              <div className="lg:col-span-7 space-y-5">
                <div data-reveal className="pb-2">
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#B91C1C]">
                    Our Guiding Pillars
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#132B4F]">
                    What Shapes Daily Life at Career Craft Academy
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {SCHOOL_CONTENT.welcome.values.map((value, idx) => {
                    const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
                    return (
                      <div
                        key={value.title}
                        data-reveal
                        style={{ '--reveal-delay': `${idx * 95}ms` } as CSSProperties}
                        className="card-lift bg-white border border-[#D8E3EE] rounded-2xl p-6 flex items-start gap-4"
                      >
                        <div className="w-11 h-11 rounded-xl bg-[#132B4F] text-[#7EC4EE] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#B91C1C] font-semibold tabular-nums">
                            <span>{value.number}</span>
                            <span aria-hidden="true">·</span>
                            <span>Core Value</span>
                          </div>
                          <h4 className="mt-1 font-display text-xl font-semibold text-[#132B4F]">
                            {value.title}
                          </h4>
                          <p className="mt-1.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                            {value.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ACADEMICS */}
        <section id="academics" className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#B91C1C] mb-2">
                {SCHOOL_CONTENT.academics.sectionEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#132B4F] tracking-tight">
                {SCHOOL_CONTENT.academics.heading}
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                {SCHOOL_CONTENT.academics.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {SCHOOL_CONTENT.academics.levels.map((level, idx) => (
                <article
                  key={level.code}
                  data-reveal
                  style={{ '--reveal-delay': `${idx * 110}ms` } as CSSProperties}
                  className="card-lift bg-[#F4F8FC] border border-[#D8E3EE] rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D8E3EE]">
                      <span className="text-xs font-semibold tracking-widest uppercase text-[#B91C1C]">
                        {level.code}
                      </span>
                      <BookOpen className="w-5 h-5 text-[#132B4F]" aria-hidden="true" />
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold text-[#132B4F]">
                      {level.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                      {level.summary}
                    </p>

                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#132B4F] mb-3">
                        Key Subjects Offered
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#334155]">
                        {level.subjects.map((subject) => (
                          <li key={subject} className="flex items-center gap-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#B91C1C] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{subject}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="mt-6 pt-4 border-t border-[#D8E3EE] text-xs text-[#64748B]">
                    {level.note}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. COMPETITIONS AND ACHIEVEMENTS */}
        <section id="competitions" className="py-16 sm:py-24 bg-white border-t border-[#D8E3EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              data-reveal
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#B91C1C] mb-2">
                  {SCHOOL_CONTENT.competitions.sectionEyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#132B4F] tracking-tight">
                  {SCHOOL_CONTENT.competitions.heading}
                </h2>
                <p className="mt-3 text-base text-[#475569] leading-relaxed">
                  {SCHOOL_CONTENT.competitions.intro}
                </p>
              </div>
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#132B4F] hover:text-[#B91C1C] transition-colors whitespace-nowrap shrink-0"
              >
                <span>See all competition photos</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {SCHOOL_CONTENT.competitions.highlights.map((comp, idx) => (
                <article
                  key={comp.id}
                  data-reveal
                  style={{ '--reveal-delay': `${idx * 110}ms` } as CSSProperties}
                  className="card-lift bg-[#F4F8FC] border border-[#D8E3EE] rounded-2xl overflow-hidden flex flex-col group"
                >
                  <div className="aspect-square w-full overflow-hidden border-b border-[#D8E3EE]">
                    <SchoolMediaFrame
                      src={comp.image}
                      alt={comp.alt}
                      title={comp.title}
                      uploadHint={comp.uploadHint}
                      categoryLabel="Student Competition"
                      variant={idx % 2 === 0 ? 'navy' : 'warm'}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                        <Compass className="w-3.5 h-3.5 text-[#B91C1C]" aria-hidden="true" />
                        <span className="font-semibold text-[#B91C1C]">{comp.date}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#132B4F]">
                        {comp.title}
                      </h3>

                      <p className="mt-2 text-xs font-medium text-[#64748B] italic">
                        {comp.caption}
                      </p>

                      <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                        {comp.activity}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#D8E3EE]">
                      <p className="text-xs uppercase tracking-wider text-[#64748B]">
                        Outcome / Management Note
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#132B4F]">{comp.result}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. GALLERY (MASONRY + FILTER + LIGHTBOX) */}
        <GallerySection />

        {/* 6. ADMISSIONS */}
        <AdmissionsSection />

        {/* 7. PARTNER WITH US (COMPANIES, NGOS & SPONSORS) */}
        <section id="partners" className="py-16 sm:py-24 bg-[#132B4F] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div data-reveal className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#7EC4EE] mb-2">
                  {SCHOOL_CONTENT.partners.sectionEyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                  {SCHOOL_CONTENT.partners.heading}
                </h2>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <p className="sm:col-span-7 text-base text-white/85 leading-relaxed">
                    {SCHOOL_CONTENT.partners.intro}
                  </p>
                  <figure className="sm:col-span-5">
                    <div className="bg-white p-1.5 rounded-xl shadow-md overflow-hidden">
                      <div className="aspect-[4/5] w-full overflow-hidden rounded-lg">
                        <img
                          src={SCHOOL_CONTENT.partners.featuredStudentPhoto.image}
                          alt={SCHOOL_CONTENT.partners.featuredStudentPhoto.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>
                    <figcaption className="mt-2 text-[11px] text-[#7EC4EE]/90 leading-snug">
                      {SCHOOL_CONTENT.partners.featuredStudentPhoto.caption}
                    </figcaption>
                  </figure>
                </div>

                <div className="mt-7 p-5 rounded-xl bg-[#1B3B6B] border border-white/15">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7EC4EE]">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{SCHOOL_CONTENT.partners.officialEmailLabel}</span>
                  </div>
                  <p className="mt-1.5 text-base font-semibold text-white">
                    {SCHOOL_CONTENT.contact.email}
                  </p>
                  <p className="mt-1 text-xs text-white/75">
                    For formal sponsorship letters, CSR proposals, and equipment donations.
                  </p>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={handlePartnerClick}
                    className="btn-shine inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>{SCHOOL_CONTENT.partners.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {SCHOOL_CONTENT.partners.pillars.map((pillar, idx) => {
                  const Icon = PARTNER_ICONS[idx % PARTNER_ICONS.length];
                  return (
                    <div
                      key={pillar.title}
                      data-reveal
                      style={{ '--reveal-delay': `${idx * 90}ms` } as CSSProperties}
                      className="card-lift bg-[#1B3B6B] border border-white/12 rounded-2xl p-6"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#132B4F] text-[#7EC4EE] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-xl font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm text-white/80 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 8. NEWS AND EVENTS */}
        <section id="news" className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#B91C1C] mb-2">
                {SCHOOL_CONTENT.news.sectionEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#132B4F] tracking-tight">
                {SCHOOL_CONTENT.news.heading}
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                {SCHOOL_CONTENT.news.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SCHOOL_CONTENT.news.items.map((item, idx) => (
                <article
                  key={item.id}
                  data-reveal
                  style={{ '--reveal-delay': `${idx * 95}ms` } as CSSProperties}
                  className="card-lift bg-[#F4F8FC] border border-[#D8E3EE] rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#B91C1C]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.date}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold text-[#132B4F] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">{item.summary}</p>
                  </div>

                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#132B4F] hover:text-[#B91C1C] transition-colors"
                  >
                    <span>Request update from office</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. CONTACT */}
        <ContactSection selectedTopic={contactTopic} />
      </main>

      {/* 10. FOOTER */}
      <footer className="bg-[#0C1C36] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                {SCHOOL_CONTENT.identity.logoImage ? (
                  <img
                    src={SCHOOL_CONTENT.identity.logoImage}
                    alt={`${SCHOOL_CONTENT.identity.name} logo`}
                    loading="lazy"
                    className="w-11 h-11 rounded-lg bg-white p-0.5 object-contain shrink-0"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <AcademyCrest className="w-8 h-8 shrink-0" variant="sky" />
                )}
                <span className="font-display text-xl font-semibold text-white">
                  {SCHOOL_CONTENT.identity.name}
                </span>
              </div>
              <p className="mt-3 text-sm text-white/75 leading-relaxed max-w-sm">
                {SCHOOL_CONTENT.footer.tagline}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7EC4EE]">
                Quick Links
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#academics" className="hover:text-white transition-colors">
                    Academics (JSS1–SS3)
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-white transition-colors">
                    Competition Gallery
                  </a>
                </li>
                <li>
                  <a href="#admissions" className="hover:text-white transition-colors">
                    Admissions
                  </a>
                </li>
                <li>
                  <a href="#partners" className="hover:text-white transition-colors">
                    Partner With Us
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7EC4EE]">
                School Office
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>{SCHOOL_CONTENT.contact.address}</li>
                <li>Phone / WhatsApp: {SCHOOL_CONTENT.contact.phone}</li>
                <li>Email: {SCHOOL_CONTENT.contact.email}</li>
                <li>{SCHOOL_CONTENT.contact.hours}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
            <p>
              &copy; {currentYear} {SCHOOL_CONTENT.identity.name}, {SCHOOL_CONTENT.identity.location}
              . All rights reserved.
            </p>
            <p>{SCHOOL_CONTENT.footer.credit}</p>
          </div>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}
