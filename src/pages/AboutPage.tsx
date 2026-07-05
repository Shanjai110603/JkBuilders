import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Trophy, Target, Heart, Zap } from 'lucide-react';
import { STATS } from '@/constants/site';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { staggerContainer, fadeUp, fadeRight, fadeLeft } from '@/animations/variants';
import { useInView, useCountUp } from '@/hooks';
import FinalCTA from '@/components/sections/FinalCTA';
import { useLanguage } from '@/contexts/LanguageContext';

const TRANSLATIONS = {
  en: {
    storyLabel: "Our Story",
    heroTitleLine1: "Building Tamil Nadu's",
    heroTitleLine2: "Finest Homes Since 2004",
    heroSubtitle: "A legacy of quality, trust, and craftsmanship built over two decades",
    storyHeading: "From Humble Beginnings to Tamil Nadu's Most Trusted Builders",
    storyText1: "JK Builders was founded in 2004 in Udumalpet by a group of passionate civil engineers who believed that quality construction shouldn't come at an exorbitant price. Starting with a small team of 5, they took on their first residential project in 2004 — and haven't stopped building since.",
    storyText2: "Over the next two decades, JK Builders grew from a small local firm into a respected construction company serving clients across 6 cities in Tamil Nadu. Today, with 45+ dedicated professionals, we handle everything from 800 sq.ft. budget homes to 5-crore luxury villas.",
    storyText3: "Our philosophy remains unchanged from day one: build every home as if it were your own. That principle has earned us 500+ happy clients, 250+ completed projects, and a reputation we're deeply proud of.",
    yearsLabel: "Years Building Excellence",
    missionTitle: "Our Mission",
    missionText: "To deliver exceptional construction quality at fair and transparent pricing, ensuring every client — regardless of budget — experiences the joy of a well-built home.",
    visionTitle: "Our Vision",
    visionText: "To become South India's most trusted construction partner by 2030, recognized for engineering excellence, customer satisfaction, and sustainable building practices.",
    standForLabel: "What We Stand For",
    coreValuesTitle: "Our Core Values",
    qualityFirst: "Quality First",
    qualityDesc: "We never cut corners. Every material, every joint, every finish meets our premium standard.",
    precisionEngineering: "Precision Engineering",
    precisionDesc: "IS-code compliant structural design with certified engineers on every project.",
    customerCommitment: "Customer Commitment",
    customerDesc: "Your satisfaction is not just a goal — it's our guarantee. We're with you long after handover.",
    innovationDriven: "Innovation Driven",
    innovationDesc: "We adopt modern construction techniques, 3D design, and smart home integration.",
    journeyLabel: "Our Journey",
    journeyTitle: "20 Years of Building Excellence",
    timeline: [
      { year: '2004', title: 'Founded in Udumalpet', desc: 'JK Builders started with a team of 5 passionate construction professionals.' },
      { year: '2007', title: 'First Commercial Project', desc: 'Completed our first commercial building in Udumalpet — a landmark for the company.' },
      { year: '2010', title: '100th Project', desc: 'Celebrated 100 completed projects with an expanding client base across western Tamil Nadu.' },
      { year: '2015', title: 'Vasthu Division', desc: 'Launched dedicated Vasthu consultation services with certified Vasthu experts.' },
      { year: '2018', title: 'Expanded to Coimbatore', desc: 'Opened operations in Coimbatore, expanding our reach to the region\'s largest city.' },
      { year: '2021', title: '200 Projects Completed', desc: 'A major milestone with 200 happy clients and 45+ team members across Tamil Nadu.' },
      { year: '2024', title: '250+ Projects & Going Strong', desc: 'Now serving 6 cities with an expanded team and full suite of construction services.' },
    ]
  },
  ta: {
    storyLabel: "எங்கள் கதை",
    heroTitleLine1: "தமிழ்நாட்டின் சிறந்த",
    heroTitleLine2: "இல்லங்களை 2004 முதல்",
    heroSubtitle: "இரண்டு தசாப்தங்களாக தரம், நம்பிக்கை மற்றும் கைவினைத்திறனின் மரபு",
    storyHeading: "எளிய தொடக்கத்திலிருந்து தமிழ்நாட்டின் மிகவும் நம்பகமான கட்டுமான நிறுவனமாக",
    storyText1: "ஜேகே பில்டர்ஸ் 2004 ஆம் ஆண்டில் உடுமலைப்பேட்டையில் ஒரு சில ஆர்வமுள்ள சிவில் பொறியாளர்களால் தொடங்கப்பட்டது, அவர்கள் தரமான கட்டுமானம் அதிக விலையில் வரக்கூடாது என்று நம்பினர். 5 பேர் கொண்ட சிறிய குழுவுடன் தொடங்கி, அவர்கள் தங்களது முதல் குடியிருப்பு திட்டத்தை 2004 இல் மேற்கொண்டனர் - அன்றிலிருந்து இன்று வரை தொடர்ந்து கட்டிக் கொண்டிருக்கிறோம்.",
    storyText2: "அடுத்த இரண்டு தசாப்தங்களில், ஜேகே பில்டர்ஸ் ஒரு சிறிய உள்ளூர் நிறுவனத்திலிருந்து தமிழ்நாட்டின் 6 நகரங்களில் வாடிக்கையாளர்களுக்கு சேவை செய்யும் ஒரு மரியாதைக்குரிய கட்டுமான நிறுவனமாக வளர்ந்தது. இன்று, 45+ அர்ப்பணிப்புள்ள நிபுணர்களுடன், 800 சதுர அடி பட்ஜெட் வீடுகள் முதல் 5 கோடி சொகுசு வில்லாக்கள் வரை அனைத்தையும் நாங்கள் கையாளுகிறோம்.",
    storyText3: "எங்கள் தத்துவம் முதல் நாளிலிருந்து மாறாமல் உள்ளது: ஒவ்வொரு வீட்டையும் உங்கள் சொந்த வீடு போல் கட்டுங்கள். அந்த கொள்கை எங்களுக்கு 500+ மகிழ்ச்சியான வாடிக்கையாளர்கள், 250+ நிறைவுற்ற திட்டங்கள் மற்றும் நாங்கள் பெருமைப்படும் நற்பெயரைப் பெற்றுத் தந்துள்ளது.",
    yearsLabel: "ஆண்டுகள் சிறந்த கட்டுமானம்",
    missionTitle: "எங்கள் நோக்கம்",
    missionText: "நியாயமான மற்றும் வெளிப்படையான விலையில் விதிவிலக்கான கட்டுமானத் தரத்தை வழங்குதல், ஒவ்வொரு வாடிக்கையாளரும் - பட்ஜெட் எவ்வாறாக இருந்தாலும் - ஒரு நல்ல வீட்டின் மகிழ்ச்சியைப் பெறுவதை உறுதி செய்தல்.",
    visionTitle: "எங்கள் தொலைநோக்கு",
    visionText: "பொறியியல் தரம், வாடிக்கையாளர் திருப்தி மற்றும் நிலையான கட்டுமான நடைமுறைகளுக்கு பெயர் பெற்ற 2030 ஆம் ஆண்டிற்குள் தென்னிந்தியாவின் மிகவும் நம்பகமான கட்டுமான கூட்டாளராக மாறுவது.",
    standForLabel: "எங்கள் கொள்கை",
    coreValuesTitle: "எங்கள் முக்கிய மதிப்புகள்",
    qualityFirst: "தரமே முதல்",
    qualityDesc: "நாங்கள் ஒருபோதும் தரத்தில் சமரசம் செய்வதில்லை. ஒவ்வொரு பொருளும், ஒவ்வொரு இணைப்பும், ஒவ்வொரு முடிவும் எங்கள் பிரீமியம் தரத்தை பூர்த்தி செய்கிறது.",
    precisionEngineering: "துல்லியமான பொறியியல்",
    precisionDesc: "ஒவ்வொரு திட்டத்திலும் சான்றளிக்கப்பட்ட பொறியாளர்களுடன் ஐஎஸ்-கோடு இணக்கமான கட்டமைப்பு வடிவமைப்பு.",
    customerCommitment: "வாடிக்கையாளர் அர்ப்பணிப்பு",
    customerDesc: "உங்கள் திருப்தி வெறும் இலக்கு அல்ல - அது எங்கள் உத்தரவாதம். கட்டுமான ஒப்படைப்புக்குப் பிறகும் நாங்கள் உங்களுடன் இருக்கிறோம்.",
    innovationDriven: "புதுமை உந்துதல்",
    innovationDesc: "நவீன கட்டுமான நுட்பங்கள், 3டி வடிவமைப்பு மற்றும் ஸ்மார்ட் ஹோம் ஒருங்கிணைப்பு ஆகியவற்றை நாங்கள் பின்பற்றுகிறோம்.",
    journeyLabel: "எங்கள் பயணம்",
    journeyTitle: "20 ஆண்டுகள் சிறந்த கட்டுமானம்",
    timeline: [
      { year: '2004', title: 'உடுமலைப்பேட்டையில் தொடக்கம்', desc: 'ஜேகே பில்டர்ஸ் 5 சிவில் பொறியாளர்களுடன் தங்களது பயணத்தைத் தொடங்கியது.' },
      { year: '2007', title: 'முதல் வணிகத் திட்டம்', desc: 'உடுமலைப்பேட்டையில் எங்கள் முதல் வணிகக் கட்டிடத்தை வெற்றிகரமாக முடித்தோம்.' },
      { year: '2010', title: '100வது திட்டம்', desc: 'மேற்கு தமிழ்நாட்டில் 100 நிறைவுற்ற திட்டங்களைக் கொண்டாடினோம்.' },
      { year: '2015', title: 'வாஸ்து பிரிவு', desc: 'சான்றளிக்கப்பட்ட வாஸ்து நிபுணர்களுடன் பிரத்யேக வாஸ்து ஆலோசனை சேவைகளைத் தொடங்கினோம்.' },
      { year: '2018', title: 'கோவைக்கு விரிவாக்கம்', desc: 'கோயம்புத்தூரில் எங்கள் செயல்பாடுகளைத் தொடங்கி, பிராந்தியத்தை விரிவாக்கினோம்.' },
      { year: '2021', title: '200 திட்டங்கள் நிறைவு', desc: '200 மகிழ்ச்சியான வாடிக்கையாளர்கள் மற்றும் 45+ பணியாளர்களுடன் ஒரு முக்கிய மைல்கல்.' },
      { year: '2024', title: '250+ திட்டங்கள் & தொடர்ந்து பயணம்', desc: 'இப்போது 6 நகரங்களில் விரிவாக்கப்பட்ட குழுவுடன் முழு அளவிலான சேவைகளை வழங்குகிறோம்.' },
    ]
  }
};

const StatCounter: React.FC<{ value: number; suffix: string; label: string }> = ({ value, suffix, label }) => {
  const { ref, inView } = useInView(0.5);
  const count = useCountUp(value, 2000, inView);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold font-serif" style={{ color: '#C9A84C' }}>{count}{suffix}</div>
      <div className="text-sm mt-1 opacity-70">{label}</div>
    </div>
  );
};

const AboutPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const text = TRANSLATIONS[language];

  const values = [
    { icon: Trophy, title: text.qualityFirst, desc: text.qualityDesc },
    { icon: Target, title: text.precisionEngineering, desc: text.precisionDesc },
    { icon: Heart, title: text.customerCommitment, desc: text.customerDesc },
    { icon: Zap, title: text.innovationDriven, desc: text.innovationDesc },
  ];

  const timeline = text.timeline;

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'About JK Builders | 20+ Years of Construction Excellence in Tamil Nadu' : 'ஜேகே பில்டர்ஸ் பற்றி | தமிழ்நாட்டில் 20+ ஆண்டுகள் சிறந்த கட்டுமானம்'}</title>
        <meta name="description" content={language === 'en' ? 'Learn about JK Builders & Vasthu Consultant — founded in 2004 in Udumalpet, Tamil Nadu. 250+ projects, 500+ happy families, and 20 years of construction excellence.' : 'ஜேகே பில்டர்ஸ் & வாஸ்து ஆலோசகர் பற்றி அறியுங்கள் - 2004 இல் உடுமலைப்பேட்டையில் தொடங்கப்பட்டது. 250+ திட்டங்கள், 500+ மகிழ்ச்சியான குடும்பங்கள்.'} />
      </Helmet>

      {/* Hero */}
      <div className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80" alt="JK Builders team" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.5) 60%, transparent 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 container-custom pb-10">
          <motion.span className="section-label block mb-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{text.storyLabel}</motion.span>
          <motion.h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {text.heroTitleLine1}<br />
            <span className="text-gradient">{text.heroTitleLine2}</span>
          </motion.h1>
          <motion.p className="text-white/70 text-lg max-w-xl"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {text.heroSubtitle}
          </motion.p>
        </div>
      </div>

      {/* Stats */}
      <div className={cn('py-14', isDark ? 'bg-[#1C2434]' : 'bg-[#0A1628]')}>
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-white">
            {STATS.map((s) => (
              <StatCounter 
                key={s.label} 
                value={s.value} 
                suffix={s.suffix} 
                label={language === 'en' ? s.label : (
                  s.label === 'Projects Completed' ? 'நிறைவுற்ற திட்டங்கள்' :
                  s.label === 'Years of Experience' ? 'ஆண்டுகள் அனுபவம்' :
                  s.label === 'Happy Families' ? 'மகிழ்ச்சியான குடும்பங்கள்' :
                  'வாடிக்கையாளர் திருப்தி'
                )} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-white')}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
            <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="section-label">{text.storyLabel}</span>
              <h2 className="section-title mt-2 mb-5">{text.storyHeading}</h2>
              <p className={cn('text-sm leading-relaxed mb-4', isDark ? 'text-gray-400' : 'text-gray-600')}>
                {text.storyText1}
              </p>
              <p className={cn('text-sm leading-relaxed mb-4', isDark ? 'text-gray-400' : 'text-gray-600')}>
                {text.storyText2}
              </p>
              <p className={cn('text-sm leading-relaxed', isDark ? 'text-gray-400' : 'text-gray-600')}>
                {text.storyText3}
              </p>
            </motion.div>
            <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
                <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=85" alt="Construction in progress" className="w-full h-full object-cover" />
                <div className="absolute bottom-6 right-6 p-5 rounded-2xl shadow-xl z-10" style={{ background: isDark ? '#1C2434' : 'white', border: '1px solid rgba(201,168,76,0.3)' }}>
                  <div className="text-3xl font-bold font-serif" style={{ color: '#C9A84C' }}>20+</div>
                  <div className={cn('text-xs font-medium', isDark ? 'text-gray-300' : 'text-gray-500')}>{text.yearsLabel}</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-20">
            {[
              {
                icon: '🎯',
                title: text.missionTitle,
                text: text.missionText,
              },
              {
                icon: '🌟',
                title: text.visionTitle,
                text: text.visionText,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn('p-8 rounded-3xl border', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-[#F8F9FA] border-gray-100')}>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className={cn('font-bold text-2xl font-serif mb-3', isDark ? 'text-white' : 'text-gray-900')}>{item.title}</h3>
                <p className={cn('text-sm leading-relaxed', isDark ? 'text-gray-400' : 'text-gray-600')}>{item.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Core Values */}
          <div className="mb-20">
            <div className="text-center mb-10">
              <span className="section-label">{text.standForLabel}</span>
              <h2 className="section-title">{text.coreValuesTitle}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {values.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={cn('p-5 rounded-2xl border text-center', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100')}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: 'rgba(201,168,76,0.1)' }}>
                    <v.icon className="w-6 h-6" style={{ color: '#C9A84C' }} />
                  </div>
                  <h3 className={cn('font-bold text-base mb-2', isDark ? 'text-white' : 'text-gray-900')}>{v.title}</h3>
                  <p className={cn('text-xs leading-relaxed', isDark ? 'text-gray-400' : 'text-gray-500')}>{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <div className="text-center mb-10">
              <span className="section-label">{text.journeyLabel}</span>
              <h2 className="section-title">{text.journeyTitle}</h2>
            </div>
            <div className="relative max-w-3xl mx-auto">
              <div 
                className="absolute left-5 md:left-1/2 -translate-x-px top-0 bottom-0 w-0.5" 
                style={{ background: 'linear-gradient(to bottom, #C9A84C, rgba(201,168,76,0.1))' }} 
              />
              <div className="space-y-8 md:space-y-12">
                {timeline.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className={cn(
                      'relative flex flex-col md:flex-row items-start md:items-center',
                      i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    )}
                  >
                    {/* Content card */}
                    <div className={cn(
                      'w-full md:w-1/2 pl-12 md:pl-0',
                      i % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'
                    )}>
                      <div className={cn(
                        'inline-block p-5 rounded-2xl border w-full max-w-md',
                        isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100 shadow-sm'
                      )}>
                        <div className="text-xs font-bold mb-1" style={{ color: '#C9A84C' }}>{item.year}</div>
                        <div className={cn('font-bold text-sm mb-1.5', isDark ? 'text-white' : 'text-gray-900')}>{item.title}</div>
                        <div className={cn('text-xs leading-relaxed', isDark ? 'text-gray-400' : 'text-gray-500')}>{item.desc}</div>
                      </div>
                    </div>

                    {/* Circle */}
                    <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-5 md:top-auto z-10 w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg shrink-0"
                      style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}>
                      {item.year.slice(2)}
                    </div>

                    {/* Spacing spacer for desktop */}
                    <div className="hidden md:block w-1/2" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};

export default AboutPage;
