import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CheckCircle, Clock } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { staggerContainer, fadeUp } from '@/animations/variants';
import FinalCTA from '@/components/sections/FinalCTA';
import { useLanguage } from '@/contexts/LanguageContext';

const FULL_STEPS = [
  {
    num: '01',
    phase: 'Pre-construction & Design',
    title: 'Initial Consultation',
    duration: '1–2 Days',
    desc: 'Meeting in our office or your plot. We discuss your wishlist, requirements, orientation (Vasthu), budget limits, and expectations.',
    details: [
      'Discuss bedrooms, floors, structural needs, style preferences.',
      'Establish primary budget limits and standard pricing grades.',
      'Explain building regulations and local panchayat/municipality rules.',
      'Provide checklist of required documents (patta, parent deeds, tax receipt).'
    ]
  },
  {
    num: '02',
    phase: 'Pre-construction & Design',
    title: 'Site Analysis & Survey',
    duration: '1–3 Days',
    desc: 'Our senior engineers visit your site to run checks on soil bearing capacity, plot coordinates, levels, and adjacent access roads.',
    details: [
      'Plot boundaries verify using digital mapping.',
      'Evaluate road width for material transport trucks.',
      'Verify compass heading for accurate Vasthu orientation.',
      'Advise on necessary site clearing, tree cutting, or old structure demolition.'
    ]
  },
  {
    num: '03',
    phase: 'Pre-construction & Design',
    title: 'Conceptual Design (2D Floor Plans)',
    duration: '5–10 Days',
    desc: 'Our architects draft initial 2D floor plans highlighting room layouts, sizes, doors, windows, and circulation paths following Vasthu principles.',
    details: [
      'Place main entrance, master bedroom (Kubera corner), kitchen (Agni corner) per Vasthu.',
      'Incorporate customer feedback to adjust room dimensions.',
      'Present space optimization alternatives.',
      'Provide basic furniture layouts to visualize spatial volume.'
    ]
  },
  {
    num: '04',
    phase: 'Pre-construction & Design',
    title: '3D Exterior & Structural Design',
    duration: '7–15 Days',
    desc: 'Once the 2D plan is locked, we render a photo-realistic 3D exterior design and prepare detailed structural drawings to ensure load stability.',
    details: [
      'Create 3D elevations with color schemes, texture options, and cladding styles.',
      'Design structural columns, beams, foundation details, and slab designs.',
      'Run structural analysis using STAAD.Pro to verify safety zones.',
      'Deliver final blueprint binder to client for signature.'
    ]
  },
  {
    num: '05',
    phase: 'Pre-construction & Design',
    title: 'Government Approvals',
    duration: '30–90 Days',
    desc: 'We handle the complete application filing and tracking for building permits with the local gram panchayat, municipality, or corporation offices.',
    details: [
      'Prepare official blueprints following local setback and FSI regulations.',
      'Coordinate with licensed surveyor/architect for submission signatures.',
      'Liaise with local government offices to answer queries or request revisions.',
      'Secure official building permit license copy.'
    ]
  },
  {
    num: '06',
    phase: 'Structural Construction (Civil)',
    title: 'Site Preparation & Excavation',
    duration: '7–15 Days',
    desc: 'Construction officially begins on site. We clear topsoil, level the plot, mark structural coordinates, and excavate for the foundation columns.',
    details: [
      'Set up site fencing, water source, and temporary power supply.',
      'Run center-line marking using digital total stations.',
      'Excavate earth down to solid bearing strata (standard 5–7 feet depth).',
      'Apply initial PCC (Plain Cement Concrete) bed for column footing.'
    ]
  },
  {
    num: '07',
    phase: 'Structural Construction (Civil)',
    title: 'Foundation & Plinth Slab',
    duration: '20–30 Days',
    desc: 'We place column footings, tie structural rebar grids, pour concrete foundations, and build the plinth level structure to elevate your home.',
    details: [
      'Install Fe500D grade TMT reinforcement steel grids.',
      'Pour M25 grade concrete using transit mixers.',
      'Construct brick masonry plinth walls filled with structural soil.',
      'Place plinth beam cage and pour concrete block to prevent capillary water rise.'
    ]
  },
  {
    num: '08',
    phase: 'Structural Construction (Civil)',
    title: 'Superstructure Column & Masonry',
    duration: '30–60 Days',
    desc: 'We cast vertical columns, construct outer and partition walls using premium bricks or blocks, and prepare structural beam templates.',
    details: [
      'Erect column reinforcement frames and set up shuttering ply templates.',
      'Lay brickwork masonry using 1:6 cement-sand mortar mixture.',
      'Insert concrete lintel bands and sunshade slabs above doors and windows.',
      'Run quality check on wall level, plumb lines, and joint mortar thickness.'
    ]
  },
  {
    num: '09',
    phase: 'Structural Construction (Civil)',
    title: 'Roof Slab & Curing',
    duration: '15–25 Days per Slab',
    desc: 'We set up ceiling shuttering, assemble structural steel bars, run preliminary electrical conduits, pour the roof concrete, and water-cure it.',
    details: [
      'Construct high-grade plywood ceiling shuttering supported by steel jacks.',
      'Place top and bottom reinforcement grids with proper cover blocks.',
      'Install ceiling fan boxes and electrical conduit piping.',
      'Pour concrete and continuously water-cure for 21 days for maximum load strength.'
    ]
  },
  {
    num: '10',
    phase: 'MEP & Interiors',
    title: 'Brick Plastering & Waterproofing',
    duration: '20–35 Days',
    desc: 'We plaster walls to achieve a smooth finish and execute professional waterproofing in bathrooms, utility zones, and open terraces.',
    details: [
      'Apply rough cement mortar coat followed by smooth lime-plaster finish.',
      'Render plastering inside and outside to shield masonry.',
      'Apply multi-layer cementitious waterproofing chemicals in wet areas.',
      'Conduct 48-hour water-ponding tests on terrace and bathroom slabs.'
    ]
  },
  {
    num: '11',
    phase: 'MEP & Interiors',
    title: 'Electrical & Plumbing Rough-in',
    duration: '15–25 Days',
    desc: 'We cut wall chases to place electrical piping and run concealed water inflow and drainage lines throughout the building.',
    details: [
      'Cut chases in walls using concrete cutters to lay conduit lines.',
      'Install metal electrical boxes for modular switches.',
      'Lay premium CPVC lines for hot/cold water and PVC pipes for drainage.',
      'Conduct pressure testing on all plumbing joints to detect potential leaks.'
    ]
  },
  {
    num: '12',
    phase: 'Finishing & Handover',
    title: 'Flooring & Tiling Works',
    duration: '20–35 Days',
    desc: 'We lay premium vitrified tiles, granite, or marble flooring per contract design, and place bathroom wall tiles up to ceiling height.',
    details: [
      'Level sub-floor using screening sand concrete.',
      'Lay large vitrified tiles or selected granite slabs with spacer joints.',
      'Install anti-skid floor tiles and glazed wall tiles in bathrooms.',
      'Incorporate granite door frames and window sills.'
    ]
  },
  {
    num: '13',
    phase: 'Finishing & Handover',
    title: 'Painting & Electrical/Plumbing Fixtures',
    duration: '25–40 Days',
    desc: 'We apply wall putty, primer, and multiple finish coats of premium emulsion paint. We also install switches, lights, taps, and sanitaryware.',
    details: [
      'Apply two coats of acrylic wall putty, followed by primer sanding.',
      'Apply two finish coats of premium interior/exterior emulsion paint.',
      'Fit electrical switches, sockets, DB boards, and light fixtures.',
      'Install faucets, showers, washbasins, and water closets.'
    ]
  },
  {
    num: '14',
    phase: 'Finishing & Handover',
    title: 'Modular Interiors & Woodwork',
    duration: '20–45 Days',
    desc: 'We install custom modular kitchens, bedroom wardrobes, TV consoles, and main wooden doors per client selections.',
    details: [
      'Fit custom termite-resistant plywood modules for kitchen cabinets.',
      'Assemble floor-to-ceiling wardrobes with sliding or hinged panels.',
      'Mount designer main door made of solid teak wood with brass locks.',
      'Install UPVC window frames with sliding mesh panels.'
    ]
  },
  {
    num: '15',
    phase: 'Finishing & Handover',
    title: 'Final Quality Check & Handover',
    duration: '7–10 Days',
    desc: 'We clean the site, perform a detailed snag check, hand over keys, structural designs, approval documents, and warranty booklets.',
    details: [
      'Run deep cleaning across all rooms, windows, and outdoor yards.',
      'Execute a 120-point quality check spanning MEP, locks, plumbing, and wall finishes.',
      'Fix any minor paint touch-ups or alignment issues.',
      'Celebrate with official key handover and present project files and warranty cards.'
    ]
  }
];

// Tamil translations for each step (parallel array matching FULL_STEPS order)
const STEPS_TA = [
  {
    phaseTa: 'முன் கட்டுமானம் & வடிவமைப்பு',
    titleTa: 'தொடக்க பரிபட்டிப்பு',
    descTa: 'எங்கள் அலவலல் அல்லது உங்கள் தளத்தில் சந்திப்பு நடக்கும். உங்கள் இச்சைபடியன, தேவைகள், வாஸ்து திசை, பட்ஜெட் வரம்புகள் மற்றும் எதிர்பார்ப்புகள் இவையும் விவாதிக்கிறோம்.',
    detailsTa: ['கடைகள், தளங்கள், கட்டமைப்பு தேவைகள், முறை விருப்பம் ஆகியவை விவாதிக்கிறோம்.', 'முதன்மை பட்ஜெட் வரம்புகள் மற்றும் தர நிறைகள் ஆகியவை நிறுவுகிறோம்.', 'கட்டுமான சட்டவிதிகள் மற்றும் உள்ளாட்சி விதிகள் விளக்குகிறோம்.', 'தேவைப்படும் ஆவணங்களின் (பட்டா, புரைப்பட்டம், வரிரசீது) பட்டியல் வழங்குகிறோம்.']
  },
  {
    phaseTa: 'முன் கட்டுமானம் & வடிவமைப்பு',
    titleTa: 'தள ஆய்வு & ஜிப்பெ',
    descTa: 'உங்கள் தளத்தில் மண் தாங்கல் திறன், தள எல்லைகள் மற்றும் வழிதட்டங்கள் ஆகியவை எங்கள் மூத்த பொறியாளர்கள் ஆய்வு செய்கிறார்கள்.',
    detailsTa: ['டிஜிட்டல் மேப்பிங் மூலம் தள எல்லைகள் சரிபார்க்கிறோம்.', 'பொருள் கார் திருட்டுக்கான தெரு அகலம் மதிப்பிடுகிறோம்.', 'திசைகாட்டியை பயன்படுத்தி வாஸ்து திசை சரிபார்க்கிறோம்.', 'தள தயாரிப்பு மற்றும் பழைய கட்டிடங்கள் இடிப்பு ஆகியவற்றிற்கு ஆலோசனை வழங்குகிறோம்.']
  },
  {
    phaseTa: 'முன் கட்டுமானம் & வடிவமைப்பு',
    titleTa: '2D தள வரைபடம் (கரு வடிவம்)',
    descTa: 'எங்கள் கட்டிடகரர்கள் வாஸ்து கோட்பாடுகள் பின்பற்றி 2D தள வரைபடம் தயாரிக்கிறார்கள்.',
    detailsTa: ['வாஸ்து பிரகாரம் முக்கிய நுழைவு வாயில், தலையறை (குபேர மூலை), சமையலறை (அக்னி மூலை) ஆகியவை ஐந்துகிறோம்.', 'வாடிக்கையாளர் கருத்துக்களின்படி அறை அளவுகள் சரிப்படுத்துகிறோம்.', 'இட பயன்பாடு மாற்றுகள் வழங்குகிறோம்.', 'உங்கள் இடத்திச்சையை காட்ட அடிப்படை தளப்பட்டம் வழங்குகிறோம்.']
  },
  {
    phaseTa: 'முன் கட்டுமானம் & வடிவமைப்பு',
    titleTa: '3D வெளிப்புறம் & கட்டமைப்பு வடிவமைப்பு',
    descTa: '2D தள வரைபடம் உறுதியான பிறகு படம்மை வளையொளி காட்சி உருவாக்கி கட்டமைப்பு வரைபடங்கள் தயாரிக்கிறோம்.',
    detailsTa: ['வண்ண திட்டங்கள், மேற்பர்பு விருப்பங்கள் மற்றும் மூடுபலகை வடிவமைப்புடன் 3D தோற்றம் உருவாக்குகிறோம்.', 'தூண்கள், பள்ளம்பறைகள், அடித்தள விவரங்கள் மற்றும் தள்ளி வடிவமைப்பு செய்கிறோம்.', 'STAAD.Pro மூலம் கட்டமைப்பு பகுப்பாய்வு நடத்துகிறோம்.', 'இறுதி ஒப்பட்ட வரைபட முறைப்படி வாடிக்கையாளருக்கு வழங்குகிறோம்.']
  },
  {
    phaseTa: 'முன் கட்டுமானம் & வடிவமைப்பு',
    titleTa: 'அரசு அனுமதிகள்',
    descTa: 'கிராம பஞ்சாயத்து, பள்ளிக்கப்பட்சி அல்லது மானகர அலுவலகங்களிடம் அனுமதி படிவம் தாகல் மற்றும் தொடர்ந்தளிப்பை எங்கள் கவனிக்கிறோம்.',
    detailsTa: ['உள்ளாட்சி விதிகள் பின்பற்றி அதிகாரபூர்வ வரைபடங்கள் தயாரிக்கிறோம்.', 'அனுமதிகள் பெற உரிமம் பட்ட கட்டிடகர/முக்கிய பட்டம் தொடர்புகள் செய்கிறோம்.', 'அரசு அலுவலகங்களிடம் தொடர்புகொள்கிறோம்.', 'அரசு கட்டுமான அனுமதி படித்தெடுக்கிறோம்.']
  },
  {
    phaseTa: 'கட்டமைப்பு கட்டுமானம் (சிவில்)',
    titleTa: 'தள தயாரிப்பு & தோண்டல்',
    descTa: 'கட்டுமானம் உத்தியோகமாக தொடங்குகிறது. தளத்தை சமதளப்படுத்தி, கொல் எல்லைகள் குறித்து அடித்தளம் தோண்டுகிறோம்.',
    detailsTa: ['தள வேலி, தண்ணீர் மற்றும் தற்கடி மின்சாரம் அமைக்கிறோம்.', 'டிஜிட்டல் ஏறும் தொழில்நுட்பம் பயன்படுத்தி மைய ரேகை குறிக்கிறோம்.', 'தொகுப்பு மண் ஒடுக்கி கல்லிலை காலீ தோண்டுகிறோம்.', 'ஆரம்ப பிசிசி சிமெந்து காங்கிரீட் படுகையல் படுகிறோம்.']
  },
  {
    phaseTa: 'கட்டமைப்பு கட்டுமானம் (சிவில்)',
    titleTa: 'அடித்தளம் & பிளிந்த் தள்ளி',
    descTa: 'கல்லிலைகள் ஐந்து கதவுகள் வெளியே தள விரிவ் கட்டமைப்பு வேலை தொடங்குகிறோம்.',
    detailsTa: ['Fe500D தர தகடை உருக்கு தள்ளிகள் நிறுவுகிறோம்.', 'M25 தர காங்கிரீட் இறக்கப்படுகிறது.', 'செங்கல் கற்சுவர் பிளிந்த் சுவர்கள் கட்டுகிறோம்.', 'பிளிந்த் பள்ளம் ஐந்து நீர் ஏற்றம் தடுக்கிறோம்.']
  },
  {
    phaseTa: 'கட்டமைப்பு கட்டுமானம் (சிவில்)',
    titleTa: 'மேற்கட்டமைப்பு தூண் & சுவர்கள்',
    descTa: 'தூண்கள் விட்டு, தரமான செங்கல் அல்லது தொகுப்புகள் பயன்படுத்தி வெளி/உள் சுவர்கள் கட்டுகிறோம்.',
    detailsTa: ['தூண் உருக்கு சட்டங்கள் அமைத்து ழுத்து ஐந்து கட்டுகிறோம்.', '1:6 சிமெந்து-மணல் கலவையல் சுவர் கட்டுகிறோம்.', 'கதவு/ஜன்னல் மேல் காஞ்சி றெழிந்து படுகிறோம்.', 'சுவர் தள் மற்றும் நொப்ப் வரிசை தர சரிபார்க்கிறோம்.']
  },
  {
    phaseTa: 'கட்டமைப்பு கட்டுமானம் (சிவில்)',
    titleTa: 'கூரை தள்ளி & உறைப்பதை அனுப்பிதல்',
    descTa: 'கூரை அல்லுகுடும் சட்டங்கள் தயாரித்து, ரீன்போர்ஸ்மெந்து கம்பிகள் ஐந்து, மின் கொண்டுண்டுகள் படுத்தி, காங்கிரீட் உயர்த்தி நீர் கொண்டு உறைப்பிக்கிறோம்.',
    detailsTa: ['உயர்தர குளைய் அலுமினிய குறுக்கு தர் ஐந்து கட்டுகிறோம்.', 'உறுதி முட்டு படுகையல் ஐந்து சரியான மூடு துணைகள் ஐந்து கட்டுகிறோம்.', 'மைய மின்சாரம் பெட்டிகள் மற்றும் மின் கொண்டுண்டு படுகிறோம்.', '21 நாட்கள் தொடர்ச்சியாக நீர் சிகிச்சை செய்து உறுதிப்படுத்துகிறோம்.']
  },
  {
    phaseTa: 'MEP & உள்ளக அலங்காரம்',
    titleTa: 'சுவர் பூச்சு & நீர்கட்டு தடுப்பு',
    descTa: 'சுவர்களில் மென்மையான பூச்சு செய்து கழிவறை, பயன்பாடு மண்டபம மற்றும் திறந்த தாரோடும் பகுதிகளில் தொழில்துறை நீர்கட்டு தடுப்பு செய்கிறோம்.',
    detailsTa: ['மென் சிமெந்து மார்புயர்த்தி பின் முலாம் சுண்ணாம்பு சுவர்ப்பூச்சு செய்கிறோம்.', 'உள்புறம் மற்றும் வெளிப்புறம் பூச்சு செய்து கட்டுமானத்தை பாதுகாக்கிறோம்.', 'கப்புட்டு நீர் கட்டு தடுப்பு ராசாயனம் பயன்படுத்துகிறோம்.', '48 மணி நேரம் நீர் தங்கும் சோதனை நடத்துகிறோம்.']
  },
  {
    phaseTa: 'MEP & உள்ளக அலங்காரம்',
    titleTa: 'மின்சாரம் & நிர்தன்சீர்மானம் அமைப்பு',
    descTa: 'குவியல் இல்லங்கள் ஐந்து மின் கொண்டுண்டுகள் மற்றும் மறைக்கப்பட்ட நீர் கொண்டு வரும் மற்றும் வடிகால் குழாய்கள் பழிக்கிறோம்.',
    detailsTa: ['கொண்டுண்டு ஐந்து சுவர் வெட்டுகிறோம்.', 'மெடல் மின் பெட்டிகள் பழிக்கிறோம்.', 'சூடு/தண்பு நீர்க்கு சிபிவிசி குழாய்கள் மற்றும் கழிவு நீர்க்கு பிவிசி குழாய்கள் ஐந்து கட்டுகிறோம்.', 'களச்சு கண்டு பிடிக்க அழுத்தம் சோதிக்கிறோம்.']
  },
  {
    phaseTa: 'முடிவு & சாவி ஒப்படைப்பு',
    titleTa: 'தரையில் & படிக்கல் பணிகள்',
    descTa: 'மென்மை விட்டிட்டை தடிகக்கல் வடிவமைப்பு இறக்குகிறோம் மற்றும் சுவர் திறக்கை வரை கழிவறை சீல்ஸ் விஜ்யும் படிக்கல் பணியும் செய்கிறோம்.',
    detailsTa: ['இடங்கள் தரைப்படுத்த தையரிய காங்கிரீட் ஐந்து பசையுகிறோம்.', 'ஒடுக்கு விட்டிட்டை தடிகவல் விரித்தல் ஐந்து ஐந்துகிறோம்.', 'கழிவறையில் மெடுக்கஞ் சுவர் படிக்கல் ஐந்து பசையுகிறோம்.', 'கரவெட்டு கதவு சுற்று மற்றும் ஜன்னல் தொடன்மை ஐந்து பழிக்கிறோம்.']
  },
  {
    phaseTa: 'முடிவு & சாவி ஒப்படைப்பு',
    titleTa: 'வண்ணம் & மின்/நீர் கசிவு',
    descTa: 'சுவர்களில் புட்டி, பிரைமர் மற்றும் உயர்தர பசையும் வண்ணம் தீட்டுகிறோம். மின் சுவிச்சுகள், விளக்குகள், டட்டுகள் மற்றும் சுசிதார பொருட்கள் பழிக்கிறோம்.',
    detailsTa: ['இரு ஜெல் அக்ரிலிக் புட்டி, பிறகு பிரைமர் தேய்க்குள்ளிட்டு ஐந்து பசையுகிறோம்.', 'உள்புறம் மற்றும் வெளிப்புறம் மெப்பரிய வண்ணம் தீட்டுகிறோம்.', 'மின் சுவிச்சுகள், ஜங்ஷன் பெட்டிகள் மற்றும் விளக்குகள் பழிக்கிறோம்.', 'டட்டுகள், ஷவர், குழாய் மற்றும் கழிவறை பொருட்கள் பழிக்கிறோம்.']
  },
  {
    phaseTa: 'முடிவு & சாவி ஒப்படைப்பு',
    titleTa: 'மடுலார் உள்அழகு & மர வேலைகள்',
    descTa: 'இறக்குமடி சமையலறை, படுக்கை மாட்டுகள், டிவி குறு மற்றும் மர தீட்டுச் சுவட்டுகள் பழிக்கிறோம்.',
    detailsTa: ['கல் தாக்கும் ப்ளைவுட் மண்டப மடுள்கள் பழிக்கிறோம்.', 'தளையிலிருந்து தளை வரை மாட்டுகள் தாட்டும்/மூட்டும் படிகள் ஐந்து பழிக்கிறோம்.', 'திட்டமான தேக்கி மர கதவு மற்றும் சட்டங்கள் பழிக்கிறோம்.', 'UPVC ஜன்னல் சட்டம் கிளை படிகளுடன் பழிக்கிறோம்.']
  },
  {
    phaseTa: 'முடிவு & சாவி ஒப்படைப்பு',
    titleTa: 'இறுதி தர சரிபார்க்கல் & சாவி ஒப்படைப்பு',
    descTa: 'தளத்தை சுத்தப்படுத்தி, ஒவ்வோரிட தர சரிபார்க்கல் நடத்தி, சாவிகள், கட்டமைப்பு வரைபடங்கள், அனுமதி ஆவணங்கள் மற்றும் உத்தரவாடறை ஐந்து ஒப்படைக்கிறோம்.',
    detailsTa: ['அனைத்து அறைகள், ஜன்னல்கள், மற்றும் வெளிப்புற முற்றங்கள் ஆழமான சுத்தப்படுத்துகிறோம்.', '120 அம்சம் தர சரிபார்க்கல் நடத்துகிறோம்.', 'சிறிய வண்ணம் திருத்தங்கள் செய்து சரிப்படுத்துகிறோம்.', 'உழவாருகள் சாவி ஒப்படைப்பு மற்றும் திட்ட ஆவணங்கள் ஐந்து விழா கொண்டாடுகிறோம்.']
  }
];

const ProcessPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [openStep, setOpenStep] = useState<number | null>(0);

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Our Construction Process | JK Builders' : 'எங்கள் கட்டுமான முறைமை | ஜேகே பில்டர்ஸ்'}</title>
        <meta name="description" content={language === 'en' ? 'Explore our detailed 15-step construction process. From initial site analysis and approvals to columns, roof slabs, and key handover.' : 'எங்கள் 15 கட்ட கட்டுமான முறைமையை ஆராயுங்கள்.'} />
      </Helmet>

      {/* Hero */}
      <div className="relative" style={{ background: 'linear-gradient(135deg, #0A1628, #162d5e)' }}>
        <div className="container-custom text-center relative z-10" style={{ paddingTop: '9rem', paddingBottom: '5rem' }}>
          <motion.span className="section-label" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {language === 'en' ? 'Workflow' : 'முறைமை'}
          </motion.span>
          <motion.h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {language === 'en' ? 'Our 15-Step Construction Process' : 'எங்கள் 15 கட்ட கட்டுமான முறைமை'}
          </motion.h1>
          <motion.p className="text-white/70 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {language === 'en' ? 'A rigorous, phase-wise roadmap designed to deliver high-quality structures on time' : 'உயர்தரமான கட்டமைப்புகள் சரியான நேரத்தில் வழங்க வடிவமைக்கப்பட்ட கட்ட வழிதட்டம்'}
          </motion.p>
        </div>
      </div>

      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom max-w-4xl">
          {/* Phase Indicators */}
          <div className="flex justify-between items-center mb-10 text-xs font-semibold px-4 text-center">
            <div className="flex-1 pb-2 border-b-2 border-amber-400 text-amber-500">
              {language === 'en' ? <><span>Phase 1</span><br /><span>Pre-construction</span></> : <><span>கட்டம் 1</span><br /><span>முன் கட்டுமானம்</span></>}
            </div>
            <div className="flex-1 pb-2 border-b-2 border-amber-400/20 text-gray-400">
              {language === 'en' ? <><span>Phase 2</span><br /><span>Structural Civil</span></> : <><span>கட்டம் 2</span><br /><span>கட்டமைப்பு கட்டுமானம்</span></>}
            </div>
            <div className="flex-1 pb-2 border-b-2 border-amber-400/20 text-gray-400">
              {language === 'en' ? <><span>Phase 3</span><br /><span>Finishing & Key Handover</span></> : <><span>கட்டம் 3</span><br /><span>முடிவு & சாவி ஒப்படைப்பு</span></>}
            </div>
          </div>

          {/* Timeline Steps */}
          <div className="space-y-4 relative">
            <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-amber-400/20 hidden md:block" />

            {FULL_STEPS.map((step, idx) => {
              const ta = STEPS_TA[idx];
              const displayPhase = language === 'ta' && ta ? ta.phaseTa : step.phase;
              const displayTitle = language === 'ta' && ta ? ta.titleTa : step.title;
              const displayDesc = language === 'ta' && ta ? ta.descTa : step.desc;
              const displayDetails = language === 'ta' && ta ? ta.detailsTa : step.details;

              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={cn(
                    'rounded-2xl border transition-all overflow-hidden',
                    isDark
                      ? openStep === idx ? 'bg-[#1C2434] border-amber-400/30' : 'bg-[#1C2434] border-white/5'
                      : openStep === idx ? 'bg-white border-amber-300/50 shadow-md' : 'bg-white border-gray-100'
                  )}>
                  <button
                    onClick={() => setOpenStep(openStep === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left gap-4">
                    <div className="flex items-center gap-4">
                      {/* Number block */}
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm text-white shrink-0 shadow-sm"
                        style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}>
                        {step.num}
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-wider opacity-60 block mb-0.5" style={{ color: '#C9A84C' }}>
                          {displayPhase}
                        </span>
                        <h3 className={cn('font-bold text-base leading-snug', isDark ? 'text-white' : 'text-gray-900', openStep === idx && 'text-amber-500')}>
                          {displayTitle}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full hidden sm:inline-flex items-center gap-1',
                        isDark ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'
                      )}>
                        <Clock className="w-3 h-3" />
                        {step.duration}
                      </span>
                      <motion.div animate={{ rotate: openStep === idx ? 180 : 0 }}>
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      </motion.div>
                    </div>
                  </button>

                  <AnimatePresence>
                    {openStep === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}>
                        <div className={cn('px-5 pb-5 text-sm leading-relaxed border-t pt-4', isDark ? 'text-gray-300 border-white/5' : 'text-gray-600 border-gray-100')}>
                          <p className="mb-4 font-medium" style={{ color: isDark ? '#fff' : '#0A1628' }}>{displayDesc}</p>
                          <h4 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#C9A84C' }}>
                            {language === 'en' ? 'Key Deliverables:' : 'முக்கிய விளைவுகள்:'}
                          </h4>
                          <ul className="space-y-2 pl-1">
                            {displayDetails.map((detail, dIdx) => (
                              <li key={dIdx} className="flex items-start gap-2.5">
                                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};

export default ProcessPage;
