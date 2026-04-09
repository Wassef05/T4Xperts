import { MapPin, Phone, Mail } from 'lucide-react';
import { useLang } from '../i18n/translations';

const scrollTo = (href: string) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  const { lang, setLang, t } = useLang();

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="font-playfair text-2xl font-bold mb-4">
              T4<span className="text-primary">X</span>perts
            </div>
            <p className="font-inter text-white/50 text-sm leading-relaxed mb-6">{t.footer.tagline}</p>
            <p className="font-outfit font-semibold text-primary text-xs uppercase tracking-wider">{t.footer.badge}</p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-outfit font-semibold text-white text-sm uppercase tracking-wider mb-5">
              {t.footer.servicesTitle}
            </h4>
            <ul className="space-y-3">
              {t.footer.links.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className="font-inter text-white/50 text-sm hover:text-primary transition-colors duration-200"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-outfit font-semibold text-white text-sm uppercase tracking-wider mb-5">
              {t.footer.companyTitle}
            </h4>
            <ul className="space-y-3">
              {t.footer.company.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className="font-inter text-white/50 text-sm hover:text-primary transition-colors duration-200"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-outfit font-semibold text-white text-sm uppercase tracking-wider mb-5">
              {t.footer.contactTitle}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-primary flex-shrink-0 mt-0.5" />
                <span className="font-inter text-white/50 text-sm">{t.contact.addr.value}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-primary flex-shrink-0" />
                <a href="tel:+4917670547070" className="font-inter text-white/50 text-sm hover:text-primary transition-colors">
                  {t.contact.phone.value}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-primary flex-shrink-0" />
                <a href="mailto:info@t4xperts.de" className="font-inter text-white/50 text-sm hover:text-primary transition-colors">
                  {t.contact.email.value}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-inter text-white/30 text-xs">{t.footer.copyright}</p>
          <div className="flex items-center gap-1">
            <span className="font-outfit text-xs text-white/30">{t.footer.language}</span>
            <button
              onClick={() => setLang('de')}
              className={`font-outfit text-xs px-2 transition-colors ${lang === 'de' ? 'text-primary font-semibold' : 'text-white/30 hover:text-white/60'}`}
            >
              DE
            </button>
            <button
              onClick={() => setLang('en')}
              className={`font-outfit text-xs px-2 transition-colors ${lang === 'en' ? 'text-primary font-semibold' : 'text-white/30 hover:text-white/60'}`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
