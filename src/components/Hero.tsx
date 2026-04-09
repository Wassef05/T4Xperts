import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLang } from '../i18n/translations';

const scrollTo = (href: string) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Hero() {
  const { t, lang } = useLang();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1A3A52 0%, #2C5F8D 50%, #1A3A52 100%)',
      }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 right-0 w-1/2 h-full opacity-10"
          style={{ background: 'radial-gradient(ellipse at top right, #8B7355 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-1/3 h-1/2 opacity-10"
          style={{ background: 'radial-gradient(ellipse at bottom left, #6B9E7F 0%, transparent 70%)' }}
        />
        <div className="absolute top-20 right-20 w-80 h-80 border border-white/5 rounded-full" />
        <div className="absolute top-32 right-32 w-56 h-56 border border-primary/10 rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="section-label text-primary mb-4"
            >
              {t.hero.tagline}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-playfair text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight mb-4 sm:mb-6"
            >
              {t.hero.titleMain}
              {lang === 'de' && <br />}
              <span className="text-primary">{t.hero.titleAccent}</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-playfair text-2xl lg:text-3xl text-white/80 mb-4"
            >
              {t.hero.subtitle}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-inter text-base sm:text-lg text-white/70 leading-relaxed mb-8 sm:mb-10 max-w-lg"
            >
              {t.hero.description}{' '}
              <span className="text-white/90 font-medium">{t.hero.badge1}. {t.hero.badge2}. {t.hero.badge3}.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="btn-primary" onClick={() => scrollTo('#about')}>
                {t.hero.ctaPrimary}
              </button>
              <button
                className="btn-outline border-white/30 text-white hover:bg-white/10 hover:border-white/60"
                onClick={() => scrollTo('#process')}
              >
                {t.hero.ctaSecondary}
              </button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-10 sm:mt-14 flex flex-wrap items-center gap-4 sm:gap-8"
            >
              {[t.hero.badge1, t.hero.badge2, t.hero.badge3].map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="font-outfit text-sm text-white/60">{badge}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Visual Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <div
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 text-white"
                style={{ borderRadius: '40px 0 40px 0' }}
              >
                <p className="section-label mb-6">{t.hero.whyTitle}</p>
                <div className="space-y-5">
                  {t.hero.why.map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <div>
                        <p className="font-outfit font-semibold text-white text-sm">{item.title}</p>
                        <p className="font-inter text-white/60 text-xs mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div
                className="absolute -bottom-4 -right-4 w-full h-full bg-primary/5 border border-primary/10 -z-10"
                style={{ borderRadius: '40px 0 40px 0' }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={() => scrollTo('#about')}
      >
        <span className="font-outfit text-xs text-white/40 uppercase tracking-widest">{t.hero.scroll}</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown size={16} className="text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
