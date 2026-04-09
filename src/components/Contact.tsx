import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import { useLang } from '../i18n/translations';

export default function Contact() {
  const { t } = useLang();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactInfo = [
    { icon: <MapPin size={18} />, label: t.contact.addr.label, value: t.contact.addr.value },
    { icon: <Phone size={18} />, label: t.contact.phone.label, value: t.contact.phone.value },
    { icon: <Mail size={18} />, label: t.contact.email.label, value: t.contact.email.value },
  ];

  return (
    <section id="contact" className="section-padding bg-bg-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" ref={ref}>
          <motion.p
            className="section-label mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            {t.contact.label}
          </motion.p>
          <motion.h2
            className="font-playfair text-4xl lg:text-5xl text-dark"
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t.contact.title}
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-8"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            <div>
              <h3 className="font-playfair text-2xl text-dark mb-2">{t.contact.getInTouch}</h3>
              <p className="font-inter text-text-main/70 text-sm leading-relaxed">{t.contact.intro}</p>
            </div>

            <div className="space-y-5">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-outfit text-xs font-semibold text-text-main/50 uppercase tracking-wide">{item.label}</p>
                    <p className="font-inter text-dark text-sm mt-0.5">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="bg-dark p-6 text-white mt-auto"
              style={{ borderRadius: '30px 0 0 30px' }}
            >
              <p className="font-outfit font-semibold text-sm text-primary mb-2">{t.contact.freeTitle}</p>
              <p className="font-inter text-white/70 text-xs leading-relaxed">{t.contact.freeDesc}</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.3 }}
          >
            {submitted ? (
              <div className="card p-12 flex flex-col items-center justify-center text-center h-full min-h-80">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
                  <CheckCircle size={56} className="text-accent mb-4" />
                </motion.div>
                <h3 className="font-playfair text-2xl text-dark mb-2">{t.contact.successTitle}</h3>
                <p className="font-inter text-text-main/70 text-sm">{t.contact.successDesc}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-outfit text-xs font-semibold text-text-main/60 uppercase tracking-wide mb-2">
                      {t.contact.labelName} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder={t.contact.placeholderName}
                      className="w-full bg-bg-alt border border-primary-light rounded-lg px-4 py-3 font-inter text-sm text-dark placeholder-text-main/40 outline-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />
                  </div>
                  <div>
                    <label className="block font-outfit text-xs font-semibold text-text-main/60 uppercase tracking-wide mb-2">
                      {t.contact.labelEmail} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder={t.contact.placeholderEmail}
                      className="w-full bg-bg-alt border border-primary-light rounded-lg px-4 py-3 font-inter text-sm text-dark placeholder-text-main/40 outline-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-outfit text-xs font-semibold text-text-main/60 uppercase tracking-wide mb-2">
                    {t.contact.labelCompany}
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder={t.contact.placeholderCompany}
                    className="w-full bg-bg-alt border border-primary-light rounded-lg px-4 py-3 font-inter text-sm text-dark placeholder-text-main/40 outline-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />
                </div>

                <div>
                  <label className="block font-outfit text-xs font-semibold text-text-main/60 uppercase tracking-wide mb-2">
                    {t.contact.labelMessage} *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder={t.contact.placeholderMessage}
                    className="w-full bg-bg-alt border border-primary-light rounded-lg px-4 py-3 font-inter text-sm text-dark placeholder-text-main/40 outline-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/10 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full flex items-center justify-center gap-2 py-4"
                >
                  <Send size={16} />
                  {t.contact.send}
                </button>

                <p className="font-inter text-xs text-text-main/40 text-center">{t.contact.responseNote}</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
