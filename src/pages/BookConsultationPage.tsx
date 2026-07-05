import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Calendar, User, Mail, MapPin, CheckCircle, Clock } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { useLanguage } from '@/contexts/LanguageContext';

const consultationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Enter a valid 10-digit phone number'),
  email: z.string().email('Enter a valid email address'),
  location: z.string().min(3, 'Location is required'),
  constructionType: z.string().min(1, 'Please select construction type'),
  budget: z.string().min(1, 'Please select budget range'),
  preferredDate: z.string().min(1, 'Please select a preferred date'),
  message: z.string().optional(),
});

const siteVisitSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Enter a valid 10-digit phone number'),
  email: z.string().email('Enter a valid email address'),
  plotLocation: z.string().min(5, 'Detailed plot address is required'),
  projectType: z.string().min(1, 'Please select project type'),
  preferredDate: z.string().min(1, 'Please select a preferred date'),
  preferredTime: z.string().min(1, 'Please select preferred time slot'),
  requirements: z.string().optional(),
});

type ConsultationData = z.infer<typeof consultationSchema>;
type SiteVisitData = z.infer<typeof siteVisitSchema>;

const BookConsultationPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'consult' | 'visit'>('consult');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const consultForm = useForm<ConsultationData>({
    resolver: zodResolver(consultationSchema),
  });

  const visitForm = useForm<SiteVisitData>({
    resolver: zodResolver(siteVisitSchema),
  });

  const onSubmitConsult = async (data: ConsultationData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
    consultForm.reset();
  };

  const onSubmitVisit = async (data: SiteVisitData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
    visitForm.reset();
  };

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Book Consultation & Site Visit | JK Builders' : 'ஆலோசனை & தள பார்வை முன்பதிவு | ஜேகே பில்டர்ஸ்'}</title>
        <meta name="description" content={language === 'en' ? 'Book a free construction consultation or request a free site visit within 25km of Udumalpet. Professional engineers will analyze your plot.' : 'உடுமலைப்பேட்டை அருகில் 25கி.மீ உள்ளே இலவச தள பார்வைக்கு முன்பதிவு செய்யுங்கள்.'} />
      </Helmet>

      {/* Hero */}
      <div className="relative" style={{ background: 'linear-gradient(135deg, #0A1628, #162d5e)' }}>
        <div className="container-custom text-center relative z-10" style={{ paddingTop: '9rem', paddingBottom: '5rem' }}>
          <motion.span className="section-label" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {language === 'en' ? 'Consultation' : 'ஆலோசனை'}
          </motion.span>
          <motion.h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {language === 'en' ? 'Begin Your Construction Journey' : 'உங்கள் கட்டுமான பயணத்தை தொடங்குங்கள்'}
          </motion.h1>
          <motion.p className="text-white/70 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {language === 'en' ? 'Schedule an expert consultation or book a free physical site visit to analyze your plot.' : 'நிபுணர் ஆலோசனையை திட்டமிடுங்கள் அல்லது உங்கள் தளத்தை பகுப்பாய்வு செய்ய இலவச தள பார்வைக்கு முன்பதிவு செய்யுங்கள்.'}
          </motion.p>
        </div>
      </div>

      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom max-w-3xl">
          {/* Tab Selector */}
          <div className="flex gap-2 p-1 rounded-2xl bg-gray-200/50 dark:bg-white/5 mb-8">
            <button
              onClick={() => { setActiveTab('consult'); setSubmitted(false); }}
              className={cn('flex-1 py-3 text-sm font-semibold rounded-xl transition-all',
                activeTab === 'consult' ? 'bg-white dark:bg-[#1C2434] text-amber-500 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
              )}>
              {language === 'en' ? 'Book Free Office Consultation' : 'இலவச ஆலோசனை முன்பதிவு செய்ய'}
            </button>
            <button
              onClick={() => { setActiveTab('visit'); setSubmitted(false); }}
              className={cn('flex-1 py-3 text-sm font-semibold rounded-xl transition-all',
                activeTab === 'visit' ? 'bg-white dark:bg-[#1C2434] text-amber-500 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
              )}>
              {language === 'en' ? 'Request Free Site Visit' : 'இலவச தள பார்வை கேளுங்கள்'}
            </button>
          </div>

          {/* Form container */}
          <div className={cn('card-premium p-8 md:p-10', isDark && 'border-white/5')}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(16,185,129,0.15)' }}>
                  <CheckCircle className="w-8 h-8 text-emerald-500" />
                </div>
                <h3 className={cn('font-bold text-xl mb-2', isDark ? 'text-white' : 'text-gray-900')}>Booking Successful!</h3>
                <p className={cn('text-sm mb-6', isDark ? 'text-gray-400' : 'text-gray-500')}>
                  Thank you for scheduling. Our team will call you within 2 hours to confirm your slot.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-gold px-6 py-2.5 rounded-xl text-sm font-semibold">
                  Submit Another Request
                </button>
              </motion.div>
            ) : (
              <AnimatePresence mode="wait">
                {activeTab === 'consult' ? (
                  <motion.form
                    key="consult-form"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    onSubmit={consultForm.handleSubmit(onSubmitConsult)}
                    className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Your Name *</label>
                        <input {...consultForm.register('name')}
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}
                          placeholder="Rajesh Kumar" />
                        {consultForm.formState.errors.name && <p className="text-red-400 text-xs mt-1">{consultForm.formState.errors.name.message}</p>}
                      </div>
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Phone Number *</label>
                        <input {...consultForm.register('phone')}
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}
                          placeholder="+91 98XXX XXXXX" />
                        {consultForm.formState.errors.phone && <p className="text-red-400 text-xs mt-1">{consultForm.formState.errors.phone.message}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Email Address *</label>
                        <input {...consultForm.register('email')} type="email"
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}
                          placeholder="you@example.com" />
                        {consultForm.formState.errors.email && <p className="text-red-400 text-xs mt-1">{consultForm.formState.errors.email.message}</p>}
                      </div>
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Plot Location (City/Town) *</label>
                        <input {...consultForm.register('location')}
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}
                          placeholder="e.g. Udumalpet" />
                        {consultForm.formState.errors.location && <p className="text-red-400 text-xs mt-1">{consultForm.formState.errors.location.message}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Construction Type *</label>
                        <select {...consultForm.register('constructionType')}
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}>
                          <option value="">Select...</option>
                          <option value="Independent House">Independent House</option>
                          <option value="Duplex Duplex">Duplex House</option>
                          <option value="Luxury Villa">Luxury Villa</option>
                          <option value="Commercial Space">Commercial Space</option>
                          <option value="Renovation">Renovation</option>
                        </select>
                        {consultForm.formState.errors.constructionType && <p className="text-red-400 text-xs mt-1">{consultForm.formState.errors.constructionType.message}</p>}
                      </div>
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Approx. Budget *</label>
                        <select {...consultForm.register('budget')}
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}>
                          <option value="">Select...</option>
                          <option value="₹15L – ₹25L">₹15 Lakhs – ₹25 Lakhs</option>
                          <option value="₹25L – ₹40L">₹25 Lakhs – ₹40 Lakhs</option>
                          <option value="₹40L – ₹60L">₹40 Lakhs – ₹60 Lakhs</option>
                          <option value="₹60L – ₹1Cr">₹60 Lakhs – ₹1 Crore</option>
                          <option value="₹1Cr+">Above ₹1 Crore</option>
                        </select>
                        {consultForm.formState.errors.budget && <p className="text-red-400 text-xs mt-1">{consultForm.formState.errors.budget.message}</p>}
                      </div>
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Preferred Date *</label>
                        <input {...consultForm.register('preferredDate')} type="date"
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white animate-none' : 'bg-white border-gray-200 text-gray-900')} />
                        {consultForm.formState.errors.preferredDate && <p className="text-red-400 text-xs mt-1">{consultForm.formState.errors.preferredDate.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Additional Requirements / Notes</label>
                      <textarea {...consultForm.register('message')} rows={3}
                        className={cn('w-full px-4 py-2.5 rounded-xl border text-sm resize-none', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}
                        placeholder="Any details about built-up area, Vasthu needs, etc." />
                    </div>

                    <button type="submit" disabled={loading}
                      className="btn-gold w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                      {loading ? 'Processing...' : 'Book Free Consultation'}
                    </button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="visit-form"
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    onSubmit={visitForm.handleSubmit(onSubmitVisit)}
                    className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Your Name *</label>
                        <input {...visitForm.register('name')}
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}
                          placeholder="Rajesh Kumar" />
                        {visitForm.formState.errors.name && <p className="text-red-400 text-xs mt-1">{visitForm.formState.errors.name.message}</p>}
                      </div>
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Phone Number *</label>
                        <input {...visitForm.register('phone')}
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}
                          placeholder="+91 98XXX XXXXX" />
                        {visitForm.formState.errors.phone && <p className="text-red-400 text-xs mt-1">{visitForm.formState.errors.phone.message}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Email Address *</label>
                        <input {...visitForm.register('email')} type="email"
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}
                          placeholder="you@example.com" />
                        {visitForm.formState.errors.email && <p className="text-red-400 text-xs mt-1">{visitForm.formState.errors.email.message}</p>}
                      </div>
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Project Type *</label>
                        <select {...visitForm.register('projectType')}
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}>
                          <option value="">Select...</option>
                          <option value="Residential">Residential Building</option>
                          <option value="Commercial">Commercial Building</option>
                          <option value="Villa">Luxury Villa</option>
                        </select>
                        {visitForm.formState.errors.projectType && <p className="text-red-400 text-xs mt-1">{visitForm.formState.errors.projectType.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Plot Location & Address *</label>
                      <input {...visitForm.register('plotLocation')}
                        className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}
                        placeholder="Detailed address, landmark, survey number..." />
                      {visitForm.formState.errors.plotLocation && <p className="text-red-400 text-xs mt-1">{visitForm.formState.errors.plotLocation.message}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Preferred Date *</label>
                        <input {...visitForm.register('preferredDate')} type="date"
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')} />
                        {visitForm.formState.errors.preferredDate && <p className="text-red-400 text-xs mt-1">{visitForm.formState.errors.preferredDate.message}</p>}
                      </div>
                      <div>
                        <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Preferred Time Slot *</label>
                        <select {...visitForm.register('preferredTime')}
                          className={cn('w-full px-4 py-2.5 rounded-xl border text-sm', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}>
                          <option value="">Select...</option>
                          <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                          <option value="Afternoon (12 PM - 3 PM)">Afternoon (12 PM - 3 PM)</option>
                          <option value="Evening (3 PM - 6 PM)">Evening (3 PM - 6 PM)</option>
                        </select>
                        {visitForm.formState.errors.preferredTime && <p className="text-red-400 text-xs mt-1">{visitForm.formState.errors.preferredTime.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className={cn('block text-xs font-semibold mb-1.5', isDark ? 'text-gray-300' : 'text-gray-700')}>Requirements / Demolition Needs</label>
                      <textarea {...visitForm.register('requirements')} rows={3}
                        className={cn('w-full px-4 py-2.5 rounded-xl border text-sm resize-none', isDark ? 'bg-[#0A1628] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900')}
                        placeholder="e.g. Needs old structure demolished, soil is loose, etc." />
                    </div>

                    <button type="submit" disabled={loading}
                      className="btn-gold w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                      {loading ? 'Processing...' : 'Request Free Site Visit'}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default BookConsultationPage;
