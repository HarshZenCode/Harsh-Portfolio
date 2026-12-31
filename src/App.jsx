import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Mail, X } from 'lucide-react';
import ScrollProgress from './components/ScrollProgress';
import AmbientBackground from './components/AmbientBackground';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Leadership from './components/Leadership';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { PROFILE } from './data/profile';

export default function App() {
  const [showResumeNotice, setShowResumeNotice] = useState(false);

  const handleResumeRequest = useCallback(() => {
    setShowResumeNotice(true);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleDismissNotice = useCallback(() => {
    setShowResumeNotice(false);
  }, []);

  useEffect(() => {
    if (!showResumeNotice) return;
    const timer = window.setTimeout(() => setShowResumeNotice(false), 7000);
    return () => window.clearTimeout(timer);
  }, [showResumeNotice]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#050508] text-zinc-100">
        {/* Subtle global film grain & animated ambient orbs */}
        <AmbientBackground />
        <div
          aria-hidden="true"
          className="noise-overlay pointer-events-none fixed inset-0 z-[1]"
        />

        <ScrollProgress />
        <ScrollToTop />

        <div className="relative z-10">
          <Navbar onResumeClick={handleResumeRequest} />

          <main>
            <Hero onResumeClick={handleResumeRequest} />
            <TechMarquee />
            <About />
            <Skills />
            <Projects />
            <Certifications />
            <Education />
            <Leadership />
            <Contact />
          </main>

          <Footer />
        </div>

        <AnimatePresence>
          {showResumeNotice && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-4 bottom-4 left-4 z-50 mx-auto flex max-w-md items-start gap-3 rounded-2xl border border-white/15 bg-[#0e1017]/95 p-4 text-sm text-zinc-100 shadow-2xl shadow-black/70 backdrop-blur-xl sm:right-6 sm:bottom-6 sm:left-auto sm:mx-0"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300">
                <Mail className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium leading-snug text-white">
                  Resume available upon request. Please contact me via email.
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                      PROFILE.email
                    )}&su=${encodeURIComponent('Resume Request - Harsh Singh')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-sky-300 underline-offset-2 transition hover:text-sky-200 hover:underline"
                  >
                    Open in Gmail
                  </a>
                  <span className="text-zinc-600" aria-hidden="true">
                    &middot;
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}?subject=Resume%20Request%20-%20Harsh%20Singh`}
                    className="font-mono text-xs text-zinc-300 underline-offset-2 transition hover:text-white hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDismissNotice}
                aria-label="Dismiss resume message"
                className="shrink-0 rounded-lg p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
