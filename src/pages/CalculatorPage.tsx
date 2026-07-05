import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, CheckCircle, ArrowRight, Download, Info } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { cn, formatCurrency } from '@/utils';
import { useLanguage } from '@/contexts/LanguageContext';

const QUALITY_GRADES = [
  {
    name: 'Economy',
    rate: 1650,
    desc: 'Basic structural framing and simple standard finishes.',
    steel: 'Fe500 local brand TMT',
    cement: 'PPC general brand',
    flooring: 'Vitrified tiles (₹40/sq.ft.)',
    windows: 'Aluminum powder coated',
    paint: 'Basic exterior emulsion',
  },
  {
    name: 'Standard',
    rate: 2100,
    desc: 'High-quality structural standards, premium branded fittings.',
    steel: 'JSW / Tata Tiscon Fe500D',
    cement: 'UltraTech / Dalmia OPC',
    flooring: 'Double-charged vitrified (₹65/sq.ft.)',
    windows: 'UPVC standard frames',
    paint: 'Asian Paints Apex / Royale',
  },
  {
    name: 'Premium',
    rate: 2750,
    desc: 'Superior architectural design, smart switches, luxury toilets.',
    steel: 'Tata Tiscon Fe550D TMT',
    cement: 'UltraTech Super / Coromandel',
    flooring: 'Italian marble / Premium tiles (₹120/sq.ft.)',
    windows: 'UPVC sliding with safety grill',
    paint: 'Royale Aspira luxury coating',
  },
  {
    name: 'Luxury',
    rate: 3600,
    desc: 'State-of-the-art structural finishes, wooden flooring, home automation.',
    steel: 'JSW Neosteel Premium',
    cement: 'Ultratech Premium grade',
    flooring: 'Imported Marble / Hardwood (₹250/sq.ft.)',
    windows: 'Soundproof UPVC double-glazed',
    paint: 'Premium elastomeric coatings',
  }
];

const CalculatorPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [area, setArea] = useState(1500);
  const [floors, setFloors] = useState(1);
  const [gradeIndex, setGradeIndex] = useState(1); // Standard default
  const [soilType, setSoilType] = useState<'normal' | 'loose' | 'rocky'>('normal');
  const [vasthuCompliant, setVasthuCompliant] = useState(true);

  // Constants
  const selectedGrade = QUALITY_GRADES[gradeIndex];
  
  // Pricing formulas
  let ratePerSqFt = selectedGrade.rate;
  
  // Soil adjustment
  let soilMultiplier = 1.0;
  if (soilType === 'loose') soilMultiplier = 1.08; // Deeper footing required
  if (soilType === 'rocky') soilMultiplier = 1.05; // Excavation blasting

  // Floor adjustments
  let floorMultiplier = 1.0;
  if (floors === 2) floorMultiplier = 1.05; // Scaffolding & structural reinforcement
  if (floors >= 3) floorMultiplier = 1.10;

  // Vasthu compliance fee (essentially free or nominal)
  const vasthuFee = vasthuCompliant ? 0 : 0;

  const calculatedBase = area * ratePerSqFt * soilMultiplier * floorMultiplier;
  const civilCost = calculatedBase * 0.58; // 58% civil structure
  const mepCost = calculatedBase * 0.17;   // 17% electrical + plumbing
  const finishesCost = calculatedBase * 0.25; // 25% woodwork, paint, tiles
  const totalCost = calculatedBase + vasthuFee;

  // Duration
  let durationText = '8 - 10 Months';
  if (area > 2500) durationText = '12 - 14 Months';
  if (area > 4000) durationText = '16 - 20 Months';

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Construction Cost Calculator | JK Builders Udumalpet' : 'கட்டுமான சிற்றளவு கணிப்பள் | ஜேகே பில்டர்ஸ்'}</title>
        <meta name="description" content={language === 'en' ? 'Use our premium construction estimator to get an itemized budget breakdown. Customize area, floors, soil grade, and quality finishes.' : 'மேம்பட்ட கட்டுமான மதிப்பீடு கணிப்பேட்டை பயன்படுத்தி விரிவான பட்ஜெட் பகுப்புவில்வை பெறுங்கள்.'} />
      </Helmet>

      {/* Hero Banner */}
      <div className="relative" style={{ background: 'linear-gradient(135deg, #0A1628, #162d5e)' }}>
        <div className="container-custom text-center relative z-10" style={{ paddingTop: '9rem', paddingBottom: '5rem' }}>
          <motion.span className="section-label" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {language === 'en' ? 'Estimator' : 'மதிப்பீடு கணிப்பேட்டு'}
          </motion.span>
          <motion.h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {language === 'en' ? 'Detailed Construction Budget Estimator' : 'விரிவான கட்டுமான பட்ஜெட் மதிப்பீடு கணிப்பேட்டு'}
          </motion.h1>
          <motion.p className="text-white/70 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {language === 'en' ? 'Estimate civil, MEP, and finishes costs instantly based on your exact specifications.' : 'உங்கள் தெளிவான முன்னிலையில் சிவில், மின்/நீர் மற்றும் முடிச்சல் சிற்றளவுகள் தக்கண் கணிப்பிடுங்கள்.'}
          </motion.p>
        </div>
      </div>

      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Controls Panel (7 columns) */}
            <div className={cn('lg:col-span-7 card-premium p-8 md:p-10 space-y-6', isDark && 'border-white/5')}>
              <h2 className={cn('font-bold text-xl mb-4 flex items-center gap-2', isDark ? 'text-white' : 'text-gray-900')}>
                <Calculator className="w-5 h-5 text-amber-500" />
                {language === 'en' ? 'Customize Specifications' : 'பண்புகள் தனிப்படுத்துங்கள்'}
              </h2>

              {/* Area Slider */}
              <div>
                <div className="flex justify-between mb-2">
                    <label className={cn('text-sm font-semibold', isDark ? 'text-gray-300' : 'text-gray-700')}>
                      {language === 'en' ? 'Total Built-up Area' : 'மொத்த கட்டுமான பரப்பு'}
                    </label>
                  <span className="text-sm font-bold" style={{ color: '#C9A84C' }}>{area.toLocaleString()} sq.ft.</span>
                </div>
                <input
                  type="range" min={600} max={8000} step={50}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: '#C9A84C' }}
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>600 sq.ft.</span>
                  <span>4,000 sq.ft.</span>
                  <span>8,000 sq.ft.</span>
                </div>
              </div>

              {/* Quality Grade Buttons */}
              <div>
                  <label className={cn('block text-sm font-semibold mb-3', isDark ? 'text-gray-300' : 'text-gray-700')}>
                    {language === 'en' ? 'Material Quality Grade' : 'பொரள் தர நிலை'}
                  </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {QUALITY_GRADES.map((q, idx) => (
                    <button
                      key={q.name}
                      onClick={() => setGradeIndex(idx)}
                      className={cn(
                        'px-3 py-3 rounded-xl border text-xs font-semibold transition-all text-center flex flex-col items-center justify-center',
                        gradeIndex === idx
                          ? 'text-white border-transparent'
                          : isDark ? 'border-white/10 text-gray-400 hover:border-amber-400/20' : 'border-gray-200 text-gray-600 hover:border-amber-300'
                      )}
                      style={gradeIndex === idx ? { background: 'linear-gradient(135deg, #C9A84C, #9A7820)' } : {}}>
                      <span>{q.name}</span>
                      <span className="opacity-90 text-[10px] mt-0.5">₹{q.rate}/sq.ft.</span>
                    </button>
                  ))}
                </div>
                <p className={cn('text-xs mt-2 italic', isDark ? 'text-gray-400' : 'text-gray-500')}>
                  {selectedGrade.desc}
                </p>
              </div>

              {/* Number of Floors */}
              <div>
                <label className={cn('block text-sm font-semibold mb-3', isDark ? 'text-gray-300' : 'text-gray-700')}>
                  Number of Floors
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4].map((f) => (
                    <button
                      key={f}
                      onClick={() => setFloors(f)}
                      className={cn(
                        'w-12 h-12 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center',
                        floors === f
                          ? 'text-white border-transparent font-bold'
                          : isDark ? 'border-white/10 text-gray-400' : 'border-gray-200 text-gray-600'
                      )}
                      style={floors === f ? { background: 'linear-gradient(135deg, #C9A84C, #9A7820)' } : {}}>
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Soil Type */}
              <div>
                <label className={cn('block text-sm font-semibold mb-3', isDark ? 'text-gray-300' : 'text-gray-700')}>
                  Plot Soil Strata (Footing requirement)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { type: 'normal', label: 'Clay / Hard Soil' },
                    { type: 'loose', label: 'Loose Sand (Requires deep footing)' },
                    { type: 'rocky', label: 'Rocky Soil (Requires blasting)' }
                  ].map((s) => (
                    <button
                      key={s.type}
                      onClick={() => setSoilType(s.type as any)}
                      className={cn(
                        'px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all text-center',
                        soilType === s.type
                          ? 'text-white border-transparent'
                          : isDark ? 'border-white/10 text-gray-400' : 'border-gray-200 text-gray-600'
                      )}
                      style={soilType === s.type ? { background: 'linear-gradient(135deg, #C9A84C, #9A7820)' } : {}}>
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Vasthu Compliance */}
              <div className="flex items-center justify-between p-4 rounded-xl border dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
                <div>
                  <div className={cn('text-sm font-semibold', isDark ? 'text-white' : 'text-gray-900')}>100% Vasthu Compliant Layout</div>
                  <div className={cn('text-xs', isDark ? 'text-gray-400' : 'text-gray-500')}>We plan placement of rooms per Vasthu Shastra rules.</div>
                </div>
                <input
                  type="checkbox"
                  checked={vasthuCompliant}
                  onChange={(e) => setVasthuCompliant(e.target.checked)}
                  className="w-5 h-5 rounded-lg border-gray-300 text-amber-500 accent-amber-500"
                />
              </div>

              {/* Specifications details list */}
              <div className="border-t pt-5 dark:border-white/5">
                <h3 className={cn('font-bold text-xs uppercase tracking-wider mb-3', isDark ? 'text-white' : 'text-gray-700')}>
                  Materials included in {selectedGrade.name} grade:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Steel: <strong className="font-semibold">{selectedGrade.steel}</strong></span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Cement: <strong className="font-semibold">{selectedGrade.cement}</strong></span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Flooring: <strong className="font-semibold">{selectedGrade.flooring}</strong></span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Windows: <strong className="font-semibold">{selectedGrade.windows}</strong></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Results breakdown sidebar (5 columns) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-3xl border border-amber-400/30" style={{ background: isDark ? 'rgba(201,168,76,0.05)' : 'rgba(201,168,76,0.03)' }}>
                <div className="text-center pb-5 border-b border-amber-400/20 mb-5">
                  <div className={cn('text-xs font-semibold mb-1 uppercase tracking-wider', isDark ? 'text-gray-400' : 'text-gray-500')}>
                    Estimated Project Cost
                  </div>
                  <div className="text-3xl md:text-4xl font-bold font-serif" style={{ color: '#C9A84C' }}>
                    {formatCurrency(Math.round(totalCost * 0.95))} – {formatCurrency(Math.round(totalCost * 1.05))}
                  </div>
                  <div className={cn('text-xs mt-1', isDark ? 'text-gray-500' : 'text-gray-400')}>
                    * Total average estimate: {formatCurrency(Math.round(totalCost))}
                  </div>
                </div>

                {/* Itemized list */}
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className={cn(isDark ? 'text-gray-400' : 'text-gray-500')}>Civil Structure Cost (58%)</span>
                    <span className={cn('font-bold', isDark ? 'text-white' : 'text-gray-900')}>{formatCurrency(civilCost)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className={cn(isDark ? 'text-gray-400' : 'text-gray-500')}>Concealed MEP Piping (17%)</span>
                    <span className={cn('font-bold', isDark ? 'text-white' : 'text-gray-900')}>{formatCurrency(mepCost)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className={cn(isDark ? 'text-gray-400' : 'text-gray-500')}>Finishes & Woodwork (25%)</span>
                    <span className={cn('font-bold', isDark ? 'text-white' : 'text-gray-900')}>{formatCurrency(finishesCost)}</span>
                  </div>
                  <div className="flex justify-between text-sm border-t pt-3 border-amber-400/20">
                    <span className={cn('font-semibold', isDark ? 'text-gray-300' : 'text-gray-600')}>Project Timeline</span>
                    <span className="font-bold text-amber-500">{durationText}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className={cn('font-semibold', isDark ? 'text-gray-300' : 'text-gray-600')}>Avg. Per Sq.ft. Rate</span>
                    <span className="font-bold text-amber-500">₹{Math.round(totalCost / area).toLocaleString()}/sq.ft.</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-3">
                  <button
                    onClick={() => alert('PDF Estimate generation is not hooked up to a backend. A physical estimate has been mocked. Feel free to book a call for a real document!')}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold border border-amber-400/30 text-amber-500 hover:bg-amber-400/10 transition-all">
                    <Download className="w-4 h-4" /> Download PDF Estimate
                  </button>
                  <a href={`https://wa.me/919842005335?text=${encodeURIComponent(`Hello JK Builders, I calculated an estimate on your website calculator. Specifications: ${area} sq.ft., ${floors} floors, ${selectedGrade.name} quality, ${soilType} soil. Estimated cost is around ${formatCurrency(totalCost)}. Please schedule a detailed consultation.`)}`}
                    target="_blank" rel="noopener noreferrer"
                    className="btn-gold flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-semibold">
                    Send Estimate to WhatsApp <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Disclaimer */}
              <div className={cn('card-premium p-4 flex gap-3 items-start text-xs', isDark && 'border-white/5')}>
                <Info className="w-5 h-5 shrink-0 text-amber-500" />
                <p className={cn(isDark ? 'text-gray-400' : 'text-gray-500')}>
                  This estimator uses base calculations correct as of early 2026 for the Udumalpet regional market. It includes average foundation configurations up to 6 feet depth. Standard site levels, drainage connections, and standard compound walls are priced separately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CalculatorPage;
