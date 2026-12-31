import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Info, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const telHref = `tel:${PROFILE.phone.replace(/\s+/g, '')}`;
const gmailBaseUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  PROFILE.email
)}`;

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [notice, setNotice] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (notice) setNotice(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setNotice({
        type: 'warning',
        text: 'Please fill out all fields before opening your email client.',
        href: null,
      });
      return;
    }

    const encodedSubject = encodeURIComponent(trimmedSubject);
    const encodedBody = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodedSubject}&body=${encodedBody}`;
    const gmailHref = `${gmailBaseUrl}&su=${encodedSubject}&body=${encodedBody}`;

    window.location.href = mailtoHref;
    setNotice({
      type: 'info',
      text: `Your email draft to ${PROFILE.email} is ready. If no desktop mail app opened, use Open in Gmail below.`,
      href: mailtoHref,
      gmailHref,
    });
  };

  const inputClasses =
    'w-full rounded-xl border border-white/[0.1] bg-[#06070a] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 transition focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-400/15';

  return (
    <section id="contact" className="relative py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-beam mx-auto mb-20 max-w-6xl sm:mb-24" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Build Something Together"
          subtitle="Reach out directly via phone, email, LinkedIn, or GitHub—or prepare a message using the form below."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:items-start">
          {/* Direct Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="rounded-3xl border border-white/[0.09] bg-[#0b0c11]/95 p-6 shadow-xl shadow-black/40 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />

              <h3 className="text-xl font-bold text-white">{PROFILE.name}</h3>
              <p className="mt-1 text-sm font-medium text-sky-300">
                {PROFILE.role}
              </p>

              <div className="mt-6 space-y-2.5">
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5 transition hover:border-white/20 hover:bg-white/[0.05]">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group flex items-center gap-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.04] text-sky-300">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-zinc-100 group-hover:text-white group-hover:underline underline-offset-4">
                        {PROFILE.email}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition group-hover:text-white" />
                  </a>

                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.09] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy Email
                        </>
                      )}
                    </button>

                    <a
                      href={gmailBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-[11px] font-medium text-sky-300 transition hover:border-sky-400/50 hover:bg-sky-500/20 hover:text-sky-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      Open in Gmail
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <a
                  href={telHref}
                  className="group flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5 transition hover:border-white/20 hover:bg-white/[0.05]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.04] text-emerald-300">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                      Phone
                    </p>
                    <p className="truncate text-sm font-medium text-zinc-100 group-hover:text-white">
                      {PROFILE.phone}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition group-hover:text-white" />
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.04] text-indigo-300">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                      Location
                    </p>
                    <p className="truncate text-sm font-medium text-zinc-100">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <p className="mb-3 font-mono text-[10px] font-medium tracking-[0.16em] text-zinc-500 uppercase">
                  Social Profiles
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Mailto Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.52, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard
              as="form"
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/[0.09] bg-[#0b0c11]/95 p-6 shadow-xl shadow-black/40 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/35 to-transparent"
              />

              <h3 className="text-lg font-semibold text-white">Send a Message</h3>
              <p className="mt-1 text-sm text-zinc-400">
                Submitting opens your default email app with a pre-filled draft to{' '}
                <span className="font-mono text-xs text-zinc-200">{PROFILE.email}</span>.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  className={inputClasses}
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className={`${inputClasses} resize-y`}
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_-8px_rgba(255,255,255,0.45)] transition duration-200 hover:scale-[1.02] hover:bg-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Send className="h-4 w-4" />
                  Compose in Email App
                </button>

                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                  <Info className="h-3.5 w-3.5 shrink-0" />
                  Direct mailto draft (no backend mail service yet)
                </span>
              </div>

              {notice && (
                <div
                  role="status"
                  className={`mt-4 rounded-2xl border px-4 py-3 text-xs leading-relaxed ${
                    notice.type === 'warning'
                      ? 'border-amber-400/30 bg-amber-500/10 text-amber-100'
                      : 'border-white/12 bg-white/[0.04] text-zinc-200'
                  }`}
                >
                  <p>{notice.text}</p>
                  {(notice.href || notice.gmailHref) && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-4">
                      {notice.gmailHref && (
                        <a
                          href={notice.gmailHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-sky-300 underline underline-offset-2 transition hover:text-sky-200"
                        >
                          Open in Gmail
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {notice.href && (
                        <a
                          href={notice.href}
                          className="inline-flex items-center gap-1 font-medium text-zinc-300 underline underline-offset-2 transition hover:text-white"
                        >
                          Open Mail App
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
