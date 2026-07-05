import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { MapPin, Maximize2, Calendar, Layers, Bed, Bath, ArrowLeft, Star, ArrowRight, CheckCircle, X } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { useLanguage } from '@/contexts/LanguageContext';

const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const project = PROJECTS.find((p) => p.slug === slug);
  const related = PROJECTS.filter((p) => p.slug !== slug && p.type === project?.type).slice(0, 3);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🏗️</div>
          <h2 className="font-bold text-2xl mb-2">
            {language === 'en' ? 'Project not found' : 'திட்டம் கண்டறியப்படவில்லை'}
          </h2>
          <Link to="/projects" className="btn-gold px-6 py-3.5 rounded-xl text-sm font-semibold mt-4 inline-block">
            {language === 'en' ? 'Browse Projects' : 'திட்டங்களை உலாவுக'}
          </Link>
        </div>
      </div>
    );
  }

  const displayTitle = language === 'ta' && project.titleTamil ? project.titleTamil : project.title;
  const displayDescription = language === 'ta' && project.descriptionTamil ? project.descriptionTamil : project.description;
  const displayLocation = language === 'ta' && project.locationTamil ? project.locationTamil : project.location;
  const displayReview = language === 'ta' && project.clientReviewTamil ? project.clientReviewTamil : project.clientReview;

  const getSpecLabel = (label: string) => {
    if (language === 'ta') {
      switch (label) {
        case 'Location': return 'இருப்பிடம்';
        case 'Plot Size': return 'மனையின் அளவு';
        case 'Built-up Area': return 'கட்டுமான பரப்பு';
        case 'Floors': return 'தளங்கள்';
        case 'Bedrooms': return 'படுக்கையறைகள்';
        case 'Bathrooms': return 'கழிவறைகள்';
        case 'Completion': return 'முடிவுற்ற நாள்';
        case 'Duration': return 'கால அளவு';
        default: return label;
      }
    }
    return label;
  };

  const getFloorsValue = (floors: number) => {
    if (language === 'ta') {
      return `${floors} தளம்`;
    }
    return `${floors} Floor${floors > 1 ? 's' : ''}`;
  };

  const getStatusText = (status: string) => {
    if (language === 'ta') {
      switch (status) {
        case 'Completed': return 'முடிவடைந்தது';
        case 'Ongoing': return 'நடைபெறுகிறது';
        case 'Upcoming': return 'வரவிருப்பது';
        default: return status;
      }
    }
    return status;
  };

  const getTypeText = (type: string) => {
    if (language === 'ta') {
      switch (type) {
        case 'Residential': return 'குடியிருப்பு';
        case 'Commercial': return 'வணிகம்';
        case 'Villa': return 'வில்லா';
        case 'Renovation': return 'புதுப்பித்தல்';
        default: return type;
      }
    }
    return type;
  };

  const specs = [
    { label: 'Location', value: displayLocation, icon: MapPin },
    { label: 'Plot Size', value: project.plotSize, icon: Maximize2 },
    { label: 'Built-up Area', value: project.builtUpArea, icon: Maximize2 },
    { label: 'Floors', value: getFloorsValue(project.floors), icon: Layers },
    ...(project.bedrooms > 0 ? [{ label: 'Bedrooms', value: `${project.bedrooms} BHK`, icon: Bed }] : []),
    ...(project.bathrooms > 0 ? [{ label: 'Bathrooms', value: project.bathrooms.toString(), icon: Bath }] : []),
    { label: 'Completion', value: project.completionDate, icon: Calendar },
    { label: 'Duration', value: project.constructionPeriod, icon: Calendar },
  ];

  return (
    <>
      <Helmet>
        <title>{displayTitle} | {language === 'en' ? 'JK Builders Projects' : 'ஜேகே பில்டர்ஸ் திட்டங்கள்'}</title>
        <meta name="description" content={displayDescription} />
      </Helmet>

      {/* Hero */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img
          src={project.heroImage}
          alt={displayTitle}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.9) 0%, rgba(10,22,40,0.4) 60%, transparent 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 container-custom pb-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible">
            <motion.div variants={fadeUp} className="flex items-center gap-2 mb-3">
              <Link to="/projects" className="text-white/60 hover:text-white text-sm flex items-center gap-1 transition-colors">
                <ArrowLeft className="w-4 h-4" /> {language === 'en' ? 'Projects' : 'திட்டங்கள்'}
              </Link>
              <span className="text-white/30">/</span>
              <span className="text-white/60 text-sm">{getTypeText(project.type)}</span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="font-serif text-3xl md:text-5xl font-bold text-white mb-2">
              {displayTitle}
            </motion.h1>
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1 text-white/70 text-sm"><MapPin className="w-4 h-4" />{displayLocation}</span>
              <span className={cn('text-xs px-3 py-1 rounded-full font-semibold',
                project.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' : 'bg-amber-500/20 text-amber-300 border border-amber-400/30')}>
                {getStatusText(project.status)}
              </span>
              <span className="text-xs px-3 py-1 rounded-full font-semibold text-white border border-white/20">
                {getTypeText(project.type)}
              </span>
              <span className="font-bold text-lg font-serif" style={{ color: '#C9A84C' }}>{project.budget}</span>
            </motion.div>
          </motion.div>
        </div>
      </div>


      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              {project.images.length > 0 && (
                <div>
                  {/* Main Image */}
                  <div className="relative rounded-2xl overflow-hidden aspect-video cursor-pointer mb-3"
                    onClick={() => setLightboxOpen(true)}>
                    <img
                      src={project.images[activeImage]}
                      alt={`${displayTitle} - Image ${activeImage + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-3 right-3 px-2 py-1 rounded-lg text-xs text-white bg-black/40 backdrop-blur-sm">
                      {activeImage + 1} / {project.images.length}
                    </div>
                  </div>
                  {/* Thumbnails */}
                  <div className="grid grid-cols-4 gap-2">
                    {project.images.map((img, i) => (
                      <button key={i} onClick={() => setActiveImage(i)}
                        className={cn('rounded-xl overflow-hidden aspect-video border-2 transition-all', activeImage === i ? 'border-amber-400' : 'border-transparent opacity-60 hover:opacity-100')}>
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Overview */}
              <div className={cn('p-6 rounded-2xl border', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100')}>
                <h2 className={cn('font-bold text-xl mb-3', isDark ? 'text-white' : 'text-gray-900')}>
                  {language === 'en' ? 'Project Overview' : 'திட்ட கண்ணோட்டம்'}
                </h2>
                <p className={cn('text-sm leading-relaxed', isDark ? 'text-gray-300' : 'text-gray-600')}>{displayDescription}</p>
              </div>

              {/* Scope of Work */}
              <div className={cn('p-6 rounded-2xl border', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100')}>
                <h2 className={cn('font-bold text-xl mb-4', isDark ? 'text-white' : 'text-gray-900')}>
                  {language === 'en' ? 'Scope of Work' : 'பணியின் எல்லை'}
                </h2>
                <ul className="space-y-2">
                  {project.scopeOfWork.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#C9A84C' }} />
                      <span className={cn('text-sm', isDark ? 'text-gray-300' : 'text-gray-600')}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges & Solutions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={cn('p-5 rounded-2xl border', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100')}>
                  <h3 className={cn('font-bold text-base mb-2', isDark ? 'text-white' : 'text-gray-900')}>
                    {language === 'en' ? 'Challenge' : 'சவால்'}
                  </h3>
                  <p className={cn('text-sm leading-relaxed', isDark ? 'text-gray-300' : 'text-gray-600')}>{project.challenges}</p>
                </div>
                <div className={cn('p-5 rounded-2xl border border-amber-400/20', isDark ? 'bg-amber-950/20' : 'bg-amber-50')}>
                  <h3 className="font-bold text-base mb-2" style={{ color: '#C9A84C' }}>
                    {language === 'en' ? 'Our Solution' : 'எங்கள் தீர்வு'}
                  </h3>
                  <p className={cn('text-sm leading-relaxed', isDark ? 'text-gray-300' : 'text-gray-600')}>{project.solutions}</p>
                </div>
              </div>

              {/* Materials */}
              <div className={cn('p-6 rounded-2xl border', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100')}>
                <h2 className={cn('font-bold text-xl mb-4', isDark ? 'text-white' : 'text-gray-900')}>
                  {language === 'en' ? 'Materials Used' : 'பயன்படுத்திய பொருட்கள்'}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.materialsUsed.map((m) => (
                    <span key={m} className={cn('text-xs px-3 py-1.5 rounded-xl border font-medium', isDark ? 'bg-white/5 border-white/10 text-gray-300' : 'bg-gray-100 border-gray-200 text-gray-600')}>
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Client Testimonial */}
              {project.clientReview && (
                <div className="p-6 rounded-2xl border border-amber-400/20" style={{ background: isDark ? 'rgba(201,168,76,0.05)' : 'rgba(201,168,76,0.05)' }}>
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-1 mb-2">
                        {Array.from({ length: project.clientRating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" style={{ color: '#C9A84C' }} />
                        ))}
                      </div>
                      <p className={cn('text-sm leading-relaxed mb-3 italic', isDark ? 'text-gray-300' : 'text-gray-600')}>
                        "{displayReview}"
                      </p>
                      <div className={cn('font-semibold text-sm', isDark ? 'text-white' : 'text-gray-900')}>{project.clientName}</div>
                      <div className="text-xs" style={{ color: '#C9A84C' }}>{getTypeText(project.type)} · {displayLocation}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Project Specs */}
              <div className={cn('p-6 rounded-2xl border', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100')}>
                <h3 className={cn('font-bold text-lg mb-4', isDark ? 'text-white' : 'text-gray-900')}>
                  {language === 'en' ? 'Project Details' : 'திட்ட விவரங்கள்'}
                </h3>
                <div className="space-y-3">
                  {specs.map(({ label, value, icon: Icon }) => (
                    <div key={label} className={cn('flex items-center justify-between text-sm border-b pb-3', isDark ? 'border-white/5' : 'border-gray-50')}>
                      <span className={cn('flex items-center gap-2', isDark ? 'text-gray-400' : 'text-gray-500')}>
                        <Icon className="w-3.5 h-3.5" />
                        {getSpecLabel(label)}
                      </span>
                      <span className={cn('font-semibold', isDark ? 'text-white' : 'text-gray-900')}>{value}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between text-sm">
                    <span className={cn(isDark ? 'text-gray-400' : 'text-gray-500')}>
                      {language === 'en' ? 'Budget' : 'பட்ஜெட்'}
                    </span>
                    <span className="font-bold" style={{ color: '#C9A84C' }}>{project.budget}</span>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className={cn('p-6 rounded-2xl border', isDark ? 'bg-[#1C2434] border-amber-400/20' : 'bg-amber-50 border-amber-200')}>
                <h3 className={cn('font-bold text-base mb-2', isDark ? 'text-white' : 'text-gray-900')}>
                  {language === 'en' ? 'Build Something Like This' : 'இதுபோன்ற ஒரு வீடு வேண்டுமா?'}
                </h3>
                <p className={cn('text-xs mb-4', isDark ? 'text-gray-400' : 'text-gray-500')}>
                  {language === 'en' ? 'Get a free consultation for a similar project.' : 'இதே போன்ற ஒரு திட்டத்திற்கு இலவச ஆலோசனையைப் பெறுங்கள்.'}
                </p>
                <Link to="/book-consultation" className="btn-gold flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold">
                  {language === 'en' ? 'Get Free Quote' : 'இலவச மதிப்பீடு பெறுங்கள்'}
                </Link>
              </div>
            </div>
          </div>

          {/* Related Projects */}
          {related.length > 0 && (
            <div className="mt-16">
              <h2 className={cn('font-bold text-2xl mb-6', isDark ? 'text-white' : 'text-gray-900')}>
                {language === 'en' ? 'Related Projects' : 'தொடர்புடைய திட்டங்கள்'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {related.map((p) => {
                  const displayRelTitle = language === 'ta' && p.titleTamil ? p.titleTamil : p.title;
                  const displayRelLocation = language === 'ta' && p.locationTamil ? p.locationTamil : p.location;

                  return (
                    <Link key={p.id} to={`/projects/${p.slug}`}>
                      <motion.div whileHover={{ y: -4 }} className={cn('rounded-2xl overflow-hidden border group', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100')}>
                        <div className="relative overflow-hidden aspect-video">
                          <img src={p.heroImage} alt={displayRelTitle} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        </div>
                        <div className="p-4">
                          <div className="text-xs mb-1 flex items-center gap-1" style={{ color: '#C9A84C' }}>
                            <MapPin className="w-3 h-3" />{displayRelLocation}
                          </div>
                          <h4 className={cn('font-bold text-sm', isDark ? 'text-white' : 'text-gray-900')}>{displayRelTitle}</h4>
                        </div>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}>
          <button className="absolute top-4 right-4 text-white/70 hover:text-white" onClick={() => setLightboxOpen(false)}>
            <X className="w-8 h-8" />
          </button>
          <img
            src={project.images[activeImage]}
            alt={project.title}
            className="max-w-full max-h-full object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};

export default ProjectDetailPage;
