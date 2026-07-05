import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, MessageCircle, Send, CheckCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { SITE_CONFIG, SERVICE_AREAS } from '@/constants/site';
import { WHATSAPP_URL } from '@/utils';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useLanguage } from '@/contexts/LanguageContext';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  email: z.string().email('Enter a valid email address'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof schema>;

const ContactPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500)); // Simulate API
    setLoading(false);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Contact Us | JK Builders & Vasthu Consultant' : 'தொடர்பு கொள்ள | ஜேகே பில்டர்ஸ் & வாஸ்து ஆலோசகர்'}</title>
        <meta name="description" content={language === 'en' ? 'Contact JK Builders in Udumalpet. Call +91 98420 05335, WhatsApp, or fill out our contact form for a free construction consultation.' : 'உடுமலைப்பேட்டையில் ஜேகே பில்டர்ஸை தொடர்பு கொள்ளுங்கள். இலவச ஆலோசனைக்கு அழையுங்கள் அல்லது வாட்ஸ்அப் செய்யுங்கள்.'} />
      </Helmet>

      {/* Hero */}
      <div className="relative" style={{ background: 'linear-gradient(135deg, #0A1628, #162d5e)' }}>
        <div className="container-custom text-center relative z-10" style={{ paddingTop: '9rem', paddingBottom: '5rem' }}>
          <motion.span className="section-label" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {language === 'en' ? 'Get in Touch' : 'தொடர்பு கொள்ளுங்கள்'}
          </motion.span>
          <motion.h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {language === 'en' ? "Let's Start Your Project" : 'உங்கள் திட்டத்தை தொடங்குவோம்'}
          </motion.h1>
          <motion.p className="text-white/70 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {language === 'en' ? 'Reach out for a free consultation. We respond within 2 hours during business hours.' : 'இலவச ஆலோசனைக்கு தொடர்பு கொள்ளுங்கள். வணிக நேரத்தில் 2 மணி நேரத்திற்குள் பதிலளிப்போம்.'}
          </motion.p>
        </div>
      </div>

      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Sidebar */}
            <div className="space-y-5">
              {/* Quick Contact Cards */}
              {[
                { icon: Phone, title: language === 'en' ? 'Call Us' : 'அழையுங்கள்', value: SITE_CONFIG.phoneDisplay, sub: language === 'en' ? 'Mon–Sat, 9AM–7PM' : 'திங்கள்–சனி, காலை 9–மாலை 7', href: `tel:${SITE_CONFIG.phone}`, color: '#C9A84C' },
                { icon: MessageCircle, title: 'WhatsApp', value: language === 'en' ? 'Chat Now' : 'இப்போதே பேசுங்கள்', sub: language === 'en' ? 'Quick response guaranteed' : 'விரைவான பதில் உத்தரவாதம்', href: WHATSAPP_URL(), color: '#25D366' },
                { icon: Mail, title: language === 'en' ? 'Email Us' : 'மின்னஞ்சல் அனுப்புங்கள்', value: SITE_CONFIG.email, sub: language === 'en' ? 'Response within 24 hours' : '24 மணி நேரத்திற்குள் பதில்', href: `mailto:${SITE_CONFIG.email}`, color: '#3B82F6' },
              ].map((item, i) => (
                <a key={i} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  <motion.div
                    whileHover={{ y: -3 }}
                    className={cn('card-premium p-6 flex items-center gap-4 group', isDark && 'border-white/5')}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                      style={{ background: `${item.color}18` }}>
                      <item.icon className="w-6 h-6" style={{ color: item.color }} />
                    </div>
                    <div>
                      <div className={cn('font-semibold text-sm', isDark ? 'text-white' : 'text-gray-900')}>{item.title}</div>
                      <div className="text-sm font-medium" style={{ color: item.color }}>{item.value}</div>
                      <div className={cn('text-xs', isDark ? 'text-gray-500' : 'text-gray-400')}>{item.sub}</div>
                    </div>
                  </motion.div>
                </a>
              ))}

              {/* Business Hours */}
              <div className={cn('card-premium p-6', isDark && 'border-white/5')}>
                <h3 className={cn('font-bold text-sm mb-4 flex items-center gap-2', isDark ? 'text-white' : 'text-gray-900')}>
                  <Clock className="w-4 h-4" style={{ color: '#C9A84C' }} />
                  {language === 'en' ? 'Business Hours' : 'வணிக நேரம்'}
                </h3>
                {SITE_CONFIG.businessHours.map((h, i) => (
                  <div key={i} className={cn('flex justify-between text-sm py-2 border-b last:border-b-0', isDark ? 'border-white/5' : 'border-gray-50')}>
                    <span className={cn(isDark ? 'text-gray-400' : 'text-gray-500')}>{h.day}</span>
                    <span className="font-semibold" style={{ color: '#C9A84C' }}>{h.time}</span>
                  </div>
                ))}
              </div>

              {/* Address */}
              <div className={cn('card-premium p-6', isDark && 'border-white/5')}>
                <h3 className={cn('font-bold text-sm mb-3 flex items-center gap-2', isDark ? 'text-white' : 'text-gray-900')}>
                  <MapPin className="w-4 h-4" style={{ color: '#C9A84C' }} />
                  {language === 'en' ? 'Head Office' : 'தலைமை அலுவலகம்'}
                </h3>
                <p className={cn('text-sm', isDark ? 'text-gray-300' : 'text-gray-600')}>
                  JK Builders & Vasthu Consultant<br />
                  {SITE_CONFIG.address}
                </p>
                <div className="flex items-center gap-3 mt-4">
                  <a href={SITE_CONFIG.instagram} target="_blank" rel="noopener noreferrer"
                    className={cn('w-8 h-8 rounded-lg flex items-center justify-center border transition-all', isDark ? 'border-white/10 text-gray-400 hover:text-white' : 'border-gray-200 text-gray-500 hover:text-gray-900')}>
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href={SITE_CONFIG.facebook} target="_blank" rel="noopener noreferrer"
                    className={cn('w-8 h-8 rounded-lg flex items-center justify-center border transition-all', isDark ? 'border-white/10 text-gray-400 hover:text-white' : 'border-gray-200 text-gray-500 hover:text-gray-900')}>
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className={cn('card-premium p-8 md:p-10', isDark && 'border-white/5')}>
                <h2 className={cn('font-bold text-xl mb-2', isDark ? 'text-white' : 'text-gray-900')}>{language === 'en' ? 'Send Us a Message' : 'செய்தி அனுப்புங்கள்'}</h2>
                <p className={cn('text-sm mb-6', isDark ? 'text-gray-400' : 'text-gray-500')}>{language === 'en' ? "Fill in the form below and we'll get back to you within 2 hours." : 'கீழே உள்ள படிவத்தை நிரப்புங்கள், 2 மணி நேரத்திற்குள் தொடர்பு கொள்வோம்.'}</p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(16,185,129,0.15)' }}>
                      <CheckCircle className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className={cn('font-bold text-xl mb-2', isDark ? 'text-white' : 'text-gray-900')}>{language === 'en' ? 'Message Sent!' : 'செய்தி அனுப்பப்பட்டது!'}</h3>
                    <p className={cn('text-sm', isDark ? 'text-gray-400' : 'text-gray-500')}>
                      {language === 'en' ? 'Thank you for reaching out. Our team will contact you within 2 hours.' : 'தொடர்பு கொண்டதற்கு நன்றி. எங்கள் குழு 2 மணி நேரத்திற்குள் தொடர்பு கொள்ளும்.'}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={cn('block text-sm font-medium mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>{language === 'en' ? 'Your Name *' : 'உங்கள் பெயர் *'}</label>
                        <input {...register('name')}
                          className={cn('w-full px-4 py-3 rounded-xl border text-sm transition-colors', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900', errors.name && 'border-red-400')}
                          placeholder="Rajesh Kumar" />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className={cn('block text-sm font-medium mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>{language === 'en' ? 'Phone Number *' : 'தொலைபேசி எண் *'}</label>
                        <input {...register('phone')}
                          className={cn('w-full px-4 py-3 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900', errors.phone && 'border-red-400')}
                          placeholder="+91 98XXX XXXXX" />
                        {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className={cn('block text-sm font-medium mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>{language === 'en' ? 'Email Address *' : 'மின்னஞ்சல் முகவரி *'}</label>
                      <input {...register('email')} type="email"
                        className={cn('w-full px-4 py-3 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900', errors.email && 'border-red-400')}
                        placeholder="you@example.com" />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                      <label className={cn('block text-sm font-medium mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>{language === 'en' ? 'Service Interested In *' : 'விரும்பும் சேவை *'}</label>
                      <select {...register('service')}
                        className={cn('w-full px-4 py-3 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900', errors.service && 'border-red-400')}>
                        <option value="">{language === 'en' ? 'Select a service...' : 'ஒரு சேவையை தேர்ந்தெடுங்கள்...'}</option>
                        {['Residential Construction', 'Commercial Construction', 'Turnkey Project', 'Villa Construction', 'Interior Design', 'Architectural Planning', 'Vasthu Consultation', 'Building Approval', 'Renovation', 'Other'].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service.message}</p>}
                    </div>

                    <div>
                      <label className={cn('block text-sm font-medium mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>{language === 'en' ? 'Your Message *' : 'உங்கள் செய்தி *'}</label>
                      <textarea {...register('message')} rows={4}
                        className={cn('w-full px-4 py-3 rounded-xl border text-sm resize-none', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900', errors.message && 'border-red-400')}
                        placeholder={language === 'en' ? 'Tell us about your project — location, area, type, budget...' : 'உங்கள் திட்டம் பற்றி கூறுங்கள் — இடம், பரப்பு, வகை, பட்ஜெட்...'} />
                      {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                    </div>

                    <button type="submit" disabled={loading}
                      className="btn-gold w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60">
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          {language === 'en' ? 'Sending...' : 'அனுப்புகிறோம்...'}
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          {language === 'en' ? 'Send Message' : 'செய்தி அனுப்பு'}
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Map placeholder */}
              <div className="mt-6 rounded-2xl overflow-hidden border aspect-video" style={{ borderColor: isDark ? 'rgba(255,255,255,0.05)' : '#e5e7eb' }}>
                <iframe
                  src={SITE_CONFIG.mapUrl}
                  width="100%" height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="JK Builders Location - Udumalpet, Tamil Nadu"
                />
              </div>
            </div>
          </div>

          {/* Service Areas */}
          <div className="mt-20">
            <div className="text-center mb-10">
              <span className="section-label">{language === 'en' ? 'Coverage' : 'சேவை பகுதி'}</span>
              <h2 className="section-title">{language === 'en' ? 'Service Areas' : 'சேவை பகுதிகள்'}</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {SERVICE_AREAS.map((area) => (
                <motion.div
                  key={area.name}
                  whileHover={{ y: -4 }}
                  className={cn('card-premium p-0 overflow-hidden group cursor-default', isDark && 'border-white/5')}>
                  <div className="relative overflow-hidden aspect-square">
                    <img src={area.image} alt={area.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.8), transparent)' }} />
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="text-white font-bold text-sm">{area.name}</div>
                      <div className="text-white/60 text-xs">{area.distance}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
