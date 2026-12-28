import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageMeta } from '../components/layout/PageMeta';
import { LuminousButton } from '../components/ui/LuminousButton';

type InquiryKey = 'commission' | 'stage' | 'exhibition' | 'other';

const CONTACT_EMAIL = 'betocreative0@gmail.com';
const CONTACT_PHONE = '+40 743 560 196';
const CONTACT_HANDLE = '@beto.creative';

export function ContactPage() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const [copied, setCopied] = useState(false);

  const initialType = ((): InquiryKey => {
    const param = searchParams.get('type');
    if (param === 'commission' || param === 'stage' || param === 'exhibition' || param === 'other') {
      return param;
    }
    return 'commission';
  })();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryKey>(initialType);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
    } catch {
      // Fallback for older browsers or restricted clipboard contexts
      const input = document.createElement('input');
      input.value = CONTACT_EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t.contact.validation.nameRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.contact.validation.emailInvalid);
      return;
    }
    if (!message.trim()) {
      setError(t.contact.validation.messageRequired);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const inquiryOptions: Array<{ key: InquiryKey; label: string }> = [
    { key: 'commission', label: t.contact.inquiryOptions.commission },
    { key: 'stage', label: t.contact.inquiryOptions.stage },
    { key: 'exhibition', label: t.contact.inquiryOptions.exhibition },
    { key: 'other', label: t.contact.inquiryOptions.other },
  ];

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#050505] pb-24">
      <PageMeta title={`${t.contact.title} — BETO`} description={t.meta.contactDescription} />

      <div className="mx-auto max-w-[1440px] px-5 pt-14 md:px-8 md:pt-20">
        {/* Header */}
        <header className="border-b border-white/[0.12] pb-12">
          <div className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
            {t.contact.eyebrow}
          </div>
          <h1 className="mt-3 text-[clamp(2.25rem,5vw,4rem)] leading-none font-semibold tracking-[0.06em] text-white">
            {t.contact.title}
          </h1>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#8A8A8A]">
            {t.contact.subtitle}
          </p>
        </header>

        {/* Two-Column Contact Layout */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          {/* Left Column: Direct Details */}
          <section className="space-y-8">
            <div className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
              {t.contact.directLabel}
            </div>

            <div className="divide-y divide-white/[0.12] border-y border-white/[0.12]">
              {/* Email w/ 1-click Copy */}
              <div className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                    {t.contact.emailLabel}
                  </div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-1.5 block break-all text-[17px] font-medium text-[#F5F5F5] transition-colors hover:text-white sm:text-[18px] md:text-[20px]"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <button
                  type="button"
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  className="inline-flex w-fit cursor-pointer items-center gap-2 border border-white/[0.18] bg-[#080808] px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] text-[#F5F5F5] transition-all duration-250 hover:border-white hover:shadow-[0_0_12px_rgba(255,255,255,0.3)]"
                >
                  {copied ? (
                    <>
                      <Check size={12} strokeWidth={1.75} />
                      <span>{t.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} strokeWidth={1.5} />
                      <span>{t.contact.copy}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="py-6">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                  {t.contact.phoneLabel}
                </div>
                <a
                  href="tel:+40743560196"
                  className="mt-1.5 block font-mono text-[16px] text-[#F5F5F5] transition-colors hover:text-white"
                >
                  {CONTACT_PHONE}
                </a>
              </div>

              {/* Instagram */}
              <div className="flex items-center justify-between py-6">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                    {t.contact.socialLabel}
                  </div>
                  <a
                    href="https://instagram.com/beto.creative"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-2 text-[17px] text-[#F5F5F5] transition-colors hover:text-white"
                  >
                    <span>{CONTACT_HANDLE}</span>
                    <ArrowUpRight size={15} strokeWidth={1.5} className="text-[#8A8A8A]" />
                  </a>
                </div>
              </div>

              {/* Base Location */}
              <div className="py-6">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                  {t.contact.locationLabel}
                </div>
                <p className="mt-1.5 text-[16px] text-[#F5F5F5]">{t.contact.locationValue}</p>
                <p className="mt-1 font-mono text-[11px] text-[#8A8A8A]">
                  {t.contact.availabilityValue}
                </p>
              </div>
            </div>
          </section>

          {/* Right Column: Brief Inquiry Form */}
          <section className="border border-white/[0.12] bg-[#080808] p-7 md:p-10">
            <div className="mb-8 font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
              {t.contact.formLabel}
            </div>

            {submitted ? (
              <div id="contact-confirmation" className="space-y-5 py-8">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                  <span>{t.contact.confirmation.eyebrow}</span>
                </div>
                <h2 className="text-[28px] font-medium text-white">
                  {t.contact.confirmation.title}
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-[#8A8A8A]">
                  {t.contact.confirmation.body}
                </p>
                <div className="pt-4">
                  <LuminousButton
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                  >
                    {t.contact.confirmation.sendAnother}
                  </LuminousButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]"
                    >
                      {t.contact.fields.name}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.fields.namePlaceholder}
                      className="mt-2.5 w-full border border-white/[0.14] bg-[#050505] px-4 py-3 text-[14px] text-[#F5F5F5] placeholder-[#8A8A8A]/55 transition-colors outline-none focus:border-white/70 focus:shadow-[0_0_12px_rgba(255,255,255,0.18)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]"
                    >
                      {t.contact.fields.email}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.fields.emailPlaceholder}
                      className="mt-2.5 w-full border border-white/[0.14] bg-[#050505] px-4 py-3 text-[14px] text-[#F5F5F5] placeholder-[#8A8A8A]/55 transition-colors outline-none focus:border-white/70 focus:shadow-[0_0_12px_rgba(255,255,255,0.18)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]"
                  >
                    {t.contact.fields.inquiryType}
                  </label>
                  <select
                    id="contact-type"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value as InquiryKey)}
                    className="mt-2.5 w-full cursor-pointer border border-white/[0.14] bg-[#050505] px-4 py-3 text-[14px] text-[#F5F5F5] transition-colors outline-none focus:border-white/70 focus:shadow-[0_0_12px_rgba(255,255,255,0.18)]"
                  >
                    {inquiryOptions.map((opt) => (
                      <option key={opt.key} value={opt.key} className="bg-[#080808] text-[#F5F5F5]">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]"
                  >
                    {t.contact.fields.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.fields.messagePlaceholder}
                    className="mt-2.5 w-full resize-y border border-white/[0.14] bg-[#050505] px-4 py-3 text-[14px] leading-relaxed text-[#F5F5F5] placeholder-[#8A8A8A]/55 transition-colors outline-none focus:border-white/70 focus:shadow-[0_0_12px_rgba(255,255,255,0.18)]"
                  />
                </div>

                {error && (
                  <p role="alert" className="font-mono text-[11px] tracking-[0.06em] text-white">
                    — {error}
                  </p>
                )}

                <div className="pt-2">
                  <LuminousButton type="submit" id="contact-submit-btn" className="w-full sm:w-auto">
                    {t.contact.sendButton}
                  </LuminousButton>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
