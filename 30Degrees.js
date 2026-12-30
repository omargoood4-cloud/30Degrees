/* ==========================================================================
   30 DEGREE ENGINEERING CONSULTANTS — Interactive Application Logic v5
   ========================================================================== */

(() => {
  'use strict';

  const $ = s => document.querySelector(s);
  const el = (tag, cls, txt) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (txt !== undefined) node.textContent = txt;
    return node;
  };

  let currentLang = localStorage.getItem('lang') || 'ar';
  const tr = (ar, en) => (currentLang === 'en' ? en : ar);
  const loc = pair => (currentLang === 'en' ? pair[1] : pair[0]);

  /* ---------------- Data ---------------- */

  const partners = Array.from({ length: 19 }, (_, i) => ({
    logo: `logos/${i + 1}.png`
  }));

  const heroSlides = [
    { src: 'projects/1.jpeg', label: ['العمارة / فراغات معاصرة', 'Architecture / Contemporary spaces'] },
    { src: 'projects/21.webp', label: ['التصميم المعاصر / واجهات حديثة', 'Contemporary / Architectural facades'] },
    { src: 'projects/4.webp', label: ['العمارة / السياق التاريخي', 'Architecture / Historic context'] },
    { src: 'projects/3.webp', label: ['الهندسة / الأفق العمراني', 'Engineering / Urban skyline'] }
  ];

  const portfolioMeta = {
    2: ['تطوير عمراني', 'Urban Development', 'urban'],
    3: ['عمارة الأبراج', 'High-Rise Architecture', 'urban'],
    4: ['السياق التاريخي', 'Historic Context', 'heritage'],
    5: ['العمارة السكنية', 'Residential Architecture', 'living'],
    6: ['العمارة السكنية', 'Residential Architecture', 'living'],
    7: ['عمارة تجارية', 'Commercial Architecture', 'urban'],
    8: ['عمارة تجارية', 'Commercial Architecture', 'urban'],
    9: ['تطوير عمراني', 'Urban Development', 'urban'],
    10: ['برج على الواجهة البحرية', 'Waterfront Tower', 'urban'],
    11: ['عمارة الأبراج', 'High-Rise Architecture', 'urban'],
    12: ['معلم مكة المكرمة', 'Makkah Landmark', 'urban'],
    13: ['واجهة بحرية عمرانية', 'Urban Waterfront', 'urban'],
    14: ['تطوير عمراني', 'Urban Development', 'urban'],
    15: ['عمارة تجارية', 'Commercial Architecture', 'urban'],
    16: ['واجهة معاصرة', 'Contemporary Facade', 'urban'],
    17: ['عمارة مؤسسية', 'Institutional Architecture', 'urban'],
    18: ['عمارة معاصرة', 'Contemporary Architecture', 'urban'],
    19: ['تطوير سكني', 'Residential Development', 'living'],
    20: ['واجهة معاصرة', 'Contemporary Facade', 'urban'],
    21: ['عمارة معاصرة', 'Contemporary Architecture', 'urban'],
    22: ['التصميم الداخلي والفراغات', 'Interior & Spatial Design', 'interior'],
    23: ['عمارة الأبراج', 'High-Rise Architecture', 'urban'],
    24: ['عمارة الأبراج', 'High-Rise Architecture', 'urban'],
    25: ['العمارة السكنية', 'Residential Architecture', 'living'],
    26: ['العمارة السكنية', 'Residential Architecture', 'living'],
    27: ['العمارة السكنية', 'Residential Architecture', 'living'],
    28: ['العمارة السكنية', 'Residential Architecture', 'living'],
    29: ['العمارة السكنية', 'Residential Architecture', 'living'],
    30: ['العمارة السكنية', 'Residential Architecture', 'living'],
    31: ['العمارة السكنية', 'Residential Architecture', 'living'],
    32: ['العمارة السكنية', 'Residential Architecture', 'living']
  };

  const galleryImages = Array.from({ length: 31 }, (_, i) => {
    const num = i + 2;
    const meta = portfolioMeta[num] || ['مشروع هندسي', 'Engineering Project', 'urban'];
    return {
      num,
      src: `projects/${num}.webp`,
      title: meta[0],
      titleEn: meta[1],
      cat: meta[2],
      subtitle: 'ثلاثون درجة للاستشارات الهندسية',
      subtitleEn: '30 DEGREE — Engineering Consultants'
    };
  });

  const featuredNums = [21, 3, 4, 22, 20, 28];

  const portfolioCategories = [
    ['all', 'كل الأعمال', 'All Work'],
    ['urban', 'عمراني وتجاري', 'Urban & Commercial'],
    ['living', 'سكني', 'Residential'],
    ['heritage', 'سياق تاريخي', 'Historic Context'],
    ['interior', 'داخلي وفراغات', 'Interior & Spatial']
  ];

  const certificates = [
    { img: 'certificates/1.jpg', title: 'إدارة المشاريع', titleEn: 'Project Management', iso: 'ISO 9001' },
    { img: 'certificates/2.jpg', title: 'إدارة الجودة والبيئة', titleEn: 'Quality & Environmental Mgmt', iso: 'ISO 14001' },
    { img: 'certificates/3.jpg', title: 'السلامة المهنية', titleEn: 'Health & Safety Mgmt', iso: 'ISO 45001' },
    { img: 'certificates/4.jpg', title: 'أمن المعلومات والاعتماد', titleEn: 'Information Security', iso: 'ISO 27001' },
    { img: 'certificates/5.jpg', title: 'الصحة والسلامة المهنية', titleEn: 'Occupational Health & Safety', iso: 'ISO 45001' },
    { img: 'certificates/6.jpg', title: 'ضمان رضا العملاء', titleEn: 'Customer Satisfaction', iso: 'ISO 10002' },
    { img: 'certificates/7.jpg', title: 'شهادة التنظيم المتقدم', titleEn: 'Advanced Organization', iso: 'ISO 9001' }
  ];

  const safetyPillars = [
    ['تقييم السلامة وتحليل متطلبات الكود السعودي (SBC 801)', 'Life safety and Saudi Building Code (SBC 801) analysis'],
    ['تنسيق تصميم أنظمة الإنذار والرش الآلي والإطفاء', 'Fire alarm, sprinkler, and suppression design coordination'],
    ['إعداد وثائق المطابقة واعتمادات الدفاع المدني', 'Compliance documentation and Civil Defense approvals'],
    ['المعاينة الميدانية والاختبار ومتابعة الإجراءات التصحيحية', 'Site inspection, testing, and corrective action follow-up']
  ];

  const caseStudies = [
    {
      tag: ['السلامة والوقاية', 'Fire & Life Safety'],
      title: ['البيئات المعقدة متعددة الاستخدامات', 'Complex Mixed-Use Environments'],
      desc: ['تنسيق التقييمات الفنية ووثائق المطابقة للمباني القائمة متعددة الإشغالات.', 'Coordinating technical assessments and regulatory documentation for complex buildings.'],
      details: [
        ['التحدي', 'Challenge', 'تعدد الاستخدامات والحركة الرأسية وظروف المباني القائمة تتطلب تقييماً هندسياً منسقاً دون تعطيل التشغيل.', 'Multiple occupancies, vertical circulation, and existing conditions require coordinated life-safety assessment.'],
        ['المنهج', 'Approach', 'مراجعة مسارات الإخلاء وأنظمة الحماية من الحريق وإعداد خطة إجراءات تصحيحية متوافقة مع SBC 801 ومتطلبات الدفاع المدني.', 'Review egress connectivity, fire protection systems, and corrective measures aligned with SBC 801 and Civil Defense.'],
        ['المخرجات', 'Deliverables', 'تقييم هندسي معتمد، سجلات تنسيق فني، تقارير مطابقة، ومتابعة ميدانية حتى الاعتماد.', 'Engineering assessment, coordination records, compliance reports, and follow-up inspection documentation.']
      ]
    },
    {
      tag: ['إعادة التأهيل المعماري', 'Architectural Rehabilitation'],
      title: ['التصميم في السياقات التاريخية', 'Design Within Historic Contexts'],
      desc: ['احترام الهوية المعمارية المحلية والاستجابة لمتطلبات المباني المعاصرة.', 'Respecting local architectural identity while responding to contemporary building needs.'],
      details: [
        ['التحدي', 'Challenge', 'الموازنة بين النسيج العمراني القائم والهوية المحلية ومتطلبات الكفاءة الوظيفية المعاصرة.', 'Balancing existing urban fabric, local identity, and contemporary functional requirements.'],
        ['المنهج', 'Approach', 'دراسة العناصر المعمارية وتكوين الواجهات والمواد المتوافقة مع المناخ واشتراطات الجهات المختصة.', 'Analyzing facade composition, compatible local materials, microclimate, and regulatory criteria.'],
        ['المخرجات', 'Deliverables', 'بدائل تصميمية، تنسيق فني متعدد التخصصات، وثائق تنفيذية، وطلبات اعتماد الجهات.', 'Concept alternatives, multidisciplinary coordination, technical documentation, and authority submissions.']
      ]
    },
    {
      tag: ['إدارة التنفيذ', 'Project Delivery'],
      title: ['تهيئة مساحات العمل المعاصرة', 'Contemporary Workplace Fit-Outs'],
      desc: ['تكامل التصميم الداخلي وأنظمة المبنى والإشراف الميداني على التنفيذ.', 'Unifying interior design, building services, and on-site construction supervision.'],
      details: [
        ['التحدي', 'Challenge', 'دمج التخطيط الداخلي والأنظمة الكهروميكانيكية والسلامة ضمن جدول تنفيذ عملي وميزانية منضبطة.', 'Integrating functional interiors, MEP systems, and life safety within a disciplined delivery schedule.'],
        ['المنهج', 'Approach', 'تنسيق المخططات التنفيذية (Shop Drawings) واعتمادات المواد ورفع تقارير التقدم وضبط الجودة الميدانية.', 'Coordinating shop drawings, material submittals, quality audits, and structured site reporting.'],
        ['المخرجات', 'Deliverables', 'تنسيق تصميمي كامل، تقارير موقعية دورية، اعتمادات موثقة، واستلام فني منضبط.', 'Full design coordination, periodic site observations, documented approvals, and structured handover.']
      ]
    }
  ];

  const cities = [
    { id: 'jeddah', name: ['جدة', 'Jeddah'], x: 159.2, y: 312.8, side: 'left', hq: true, desc: ['المقر الرئيسي لثلاثون درجة — مركز التصميم المعماري والهندسي والسلامة.', 'Headquarters of Thirty Degrees — architecture, engineering, and fire safety hub.'], link: 'https://www.openstreetmap.org/?mlat=21.54&mlon=39.2#map=11/21.54/39.2' },
    { id: 'riyadh', name: ['الرياض', 'Riyadh'], x: 359.2, y: 229.2, side: 'right', hq: true, desc: ['الفرع الإقليمي — إدارة المشاريع والاستشارات الهندسية للمشاريع التجارية والمؤسسية.', 'Regional office — project management and multidisciplinary engineering consultancy.'], link: 'https://www.openstreetmap.org/#map=10/24.71/46.67' },
    { id: 'makkah', name: ['مكة المكرمة', 'Makkah'], x: 176.8, y: 316.0, side: 'right', desc: ['خبرات متخصصة في المباني عالية الكثافة ودراسات السلامة والإخلاء.', 'Specialized expertise in high-density environments and life-safety studies.'], link: 'https://www.openstreetmap.org/?mlat=21.42&mlon=39.83#map=11/21.42/39.83' },
    { id: 'madinah', name: ['المدينة المنورة', 'Madinah'], x: 170.9, y: 235.5, side: 'right', desc: ['استشارات معمارية وهندسية تراعي خصوصية السياق العمراني والضيافة.', 'Architectural and engineering consultancy sensitive to urban and hospitality context.'], link: 'https://www.openstreetmap.org/?mlat=24.47&mlon=39.61#map=11/24.47/39.61' },
    { id: 'yanbu', name: ['ينبع', 'Yanbu'], x: 129.6, y: 245.5, side: 'left', desc: ['تطوير مشاريع ساحلية وصناعية وتنسيق متطلبات السلامة.', 'Coastal and industrial developments with coordinated safety documentation.'], link: 'https://www.openstreetmap.org/#map=10/24.09/38.06' },
    { id: 'hail', name: ['حائل', 'Hail'], x: 226.4, y: 155.1, side: 'top', desc: ['تقييمات هندسية واستشارات تصميم وإشراف في المنطقة الشمالية.', 'Engineering assessments, design consultancy, and supervision in the northern region.'], link: 'https://www.openstreetmap.org/#map=10/27.52/41.69' },
    { id: 'bisha', name: ['بيشة', 'Bisha'], x: 250.9, y: 353.4, side: 'right', desc: ['دراسات هندسية ومشاريع تنموية ومرافق خدمية.', 'Engineering studies, civic developments, and service facilities.'], link: 'https://www.openstreetmap.org/#map=10/20.00/42.61' }
  ];

  const labCategories = [
    ['all', 'كل الأفكار', 'All Concepts'],
    ['heritage', 'العمارة', 'Architecture'],
    ['interior', 'التصميم الداخلي', 'Interior Design'],
    ['digital', 'المستقبل الرقمي', 'Digital Futures'],
    ['safety', 'السلامة والمرونة', 'Safety & Resilience'],
    ['sustainability', 'الاستدامة والمواد', 'Sustainability']
  ];

  const concepts = [
    { cat: 'heritage', code: 'LAB-01', icon: 'fa-sun', ar: 'إعادة تخيل الروشان', en: 'Reimagining the Roshan', desc: ['الخصوصية والإضاءة الطبيعية والهوية الحجازية بروح معاصرة.', 'Privacy, daylight, and Hijazi identity reimagined.'], detail: ['اختبار وحدات الروشان الخشبية المعيارية والأداء الضوئي الحراري وسهولة صيانة الواجهات.', 'Testing modular timber screening, daylight performance, and facade maintenance.'] },
    { cat: 'heritage', code: 'LAB-02', icon: 'fa-layer-group', ar: 'إعادة التأهيل عبر الطبقات', en: 'Rehabilitation by Layers', desc: ['تجديد يحترم النسيج القائم بتدخلات قابلة للعكس.', 'Sensitive renewal of existing buildings through reversible layers.'], detail: ['دراسة المباني القائمة وتحديد التدخلات المعمارية المتوافقة مع السياق المحلي.', 'Studying existing fabric, reversible interventions, and context-sensitive materials.'] },
    { cat: 'heritage', code: 'LAB-03', icon: 'fa-wind', ar: 'الفناء المستجيب للمناخ', en: 'Climate-Responsive Courtyard', desc: ['الظل والتهوية الطبيعية والراحة الحرارية الخارجية.', 'Shade, passive airflow, and outdoor microclimate comfort.'], detail: ['مقارنة التوجيه والأروقة المظللة والتشجير وفق الظروف المناخية المحلية.', 'Comparing orientation, shaded arcades, and planting under local climatic conditions.'] },
    { cat: 'interior', code: 'LAB-04', icon: 'fa-couch', ar: 'الضيافة بهوية محلية', en: 'Hospitality With Identity', desc: ['خامات دافئة وتجربة وصول لا تُنسى.', 'Warm local materiality and memorable arrival sequences.'], detail: ['استكشاف الخامات المحلية وتسلسل الإضاءة والراحة الصوتية وحركة الضيوف.', 'Exploring locally inspired materials, lighting hierarchy, and guest circulation.'] },
    { cat: 'interior', code: 'LAB-05', icon: 'fa-building-user', ar: 'مساحات العمل المستقبلية', en: 'Future Workplace', desc: ['بيئات عمل مرنة وإضاءة طبيعية وتكامل هندسي.', 'Flexible work settings, daylight, and integrated MEP.'], detail: ['تطوير تخطيط فراغي معياري ومناطق صوتية وتنسيق سلس مع أنظمة المبنى.', 'Developing modular layouts, acoustic zones, and seamless building-services integration.'] },
    { cat: 'interior', code: 'LAB-06', icon: 'fa-recycle', ar: 'التصميم الداخلي الدائري', en: 'Circular Interior', desc: ['عناصر متينة قابلة للفك والصيانة وإعادة الاستخدام.', 'Durable, demountable, and reusable interior assemblies.'], detail: ['تقييم التشطيبات المستدامة والقواطع القابلة للفك ودورات حياة المواد.', 'Evaluating reclaimed finishes, demountable partitions, and material lifecycles.'] },
    { cat: 'digital', code: 'LAB-07', icon: 'fa-microchip', ar: 'التوأم الرقمي للمباني', en: 'Building Digital Twin', desc: ['ربط النماذج الهندسية بالبيانات التشغيلية الفعلية.', 'Linking architectural models to live operational records.'], detail: ['بناء نموذج أولي مرتبط بسجلات الأصول وأدلة الفحص والصيانة الوقائية.', 'Prototyping asset-linked models tied to verified inspection and maintenance logs.'] },
    { cat: 'digital', code: 'LAB-08', icon: 'fa-wand-magic-sparkles', ar: 'مراجعة التصميم بالذكاء الاصطناعي', en: 'AI-Assisted Design Review', desc: ['مراجعة مخططات قائمة على الأدلة وسجل تحقق بشري.', 'Evidence-led drawing review with human validation.'], detail: ['اختبار استخراج متطلبات السلامة وتصنيفها من المخططات مع تحقق هندسي مختص.', 'Testing structured extraction of safety parameters from drawings with expert sign-off.'] },
    { cat: 'digital', code: 'LAB-09', icon: 'fa-cube', ar: 'المسح الليزري للتوثيق', en: 'Scan to Documentation', desc: ['تحويل الواقع القائم إلى سجلات هندسية منظمة.', 'Turning reality capture into traceable as-built records.'], detail: ['دراسة السحب النقطية ودقة القياس وتوثيق المباني القائمة حسب التنفيذ.', 'Investigating point clouds, measurement tolerances, and structured as-built records.'] },
    { cat: 'safety', code: 'LAB-10', icon: 'fa-person-running', ar: 'تصميم لحركة إخلاء أكثر أماناً', en: 'Design for Safer Movement', desc: ['ترابط الفراغات وأبحاث مسارات الإخلاء في المباني الكبرى.', 'Spatial connectivity and evacuation network research.'], detail: ['دراسة ترابط المخارج وسيناريوهات الحركة تحت افتراضات واضحة وموثقة.', 'Studying exit connectivity and evacuation scenarios under explicit transparent assumptions.'] },
    { cat: 'safety', code: 'LAB-11', icon: 'fa-people-group', ar: 'ذكاء إدارة الحشود', en: 'Crowd Intelligence', desc: ['تخطيط تدفق الحشود للفعاليات والمراكز الكبرى.', 'Movement planning for high-capacity venues and events.'], detail: ['استكشاف سيناريوهات الكثافة والتدفق والتنسيق مع الجهات التشغيلية.', 'Exploring aggregate crowd-flow scenarios and stakeholder coordination workflows.'] },
    { cat: 'safety', code: 'LAB-12', icon: 'fa-shield-halved', ar: 'تطوير مرونة المباني القائمة', en: 'Resilient Building Retrofit', desc: ['توثيق الحالة القائمة وتطوير بدائل معالجة عملية.', 'Documenting existing conditions and practical upgrade paths.'], detail: ['تطوير بدائل ترقية موثقة تخضع لتقييم هندسي مختص ومراجعة الجهات.', 'Developing documented retrofit options subject to competent engineering assessment.'] },
    { cat: 'sustainability', code: 'LAB-13', icon: 'fa-solar-panel', ar: 'الغلاف المعماري المتكيف', en: 'Adaptive Envelope', desc: ['تظليل واجهات مستجيب للشمس لتقليل الحمل الحراري.', 'Responsive facade shading reducing solar heat gain.'], detail: ['مقارنة التظليل الثابت والمتحرك من حيث الأداء الحراري والمتانة والصيانة.', 'Comparing fixed vs. dynamic shading across thermal performance, durability, and maintenance.'] },
    { cat: 'sustainability', code: 'LAB-14', icon: 'fa-cubes', ar: 'البناء المعياري المسبق', en: 'Modular Construction', desc: ['تصنيع خارج الموقع وأنظمة قابلة للتكرار السريع.', 'Off-site fabrication and repeatable structural systems.'], detail: ['استكشاف أبعاد الوحدات وتسلسل التركيب والنقل والوصلات الإنشائية.', 'Exploring module sizing, assembly sequencing, logistics, and structural connections.'] },
    { cat: 'sustainability', code: 'LAB-15', icon: 'fa-leaf', ar: 'المباني منخفضة الطاقة', en: 'Low-Energy Buildings', desc: ['استراتيجيات تصميم سلبي وتكامل الطاقة المتجددة.', 'Passive architectural strategies paired with solar generation.'], detail: ['مقارنة أداء الغلاف والعزل والتظليل وإنتاج الطاقة بفرضيات واضحة.', 'Comparing envelope performance, insulation, shading, and on-site renewable yield.'] }
  ];

  /* 18 Engineering Calculators grouped by 6 disciplines */
  const calcDisciplineList = [
    ['arch', 'العمارة والمساحات', 'Architecture'],
    ['safety', 'السلامة والإخلاء', 'Fire & Safety'],
    ['hvac', 'التكييف HVAC', 'HVAC'],
    ['elec', 'الكهرباء والإضاءة', 'Electrical'],
    ['struct', 'الإنشائي والمياه', 'Structural & Water'],
    ['cost', 'التكلفة والطاقة', 'Cost & Energy']
  ];

  const field = (id, ar, en, hintAr = 'أدخل قيمة مشروعك', hintEn = 'Enter your project value') => ({
    id, label: [ar, en], hint: [hintAr, hintEn]
  });
  const fmt = n => (Number.isFinite(n) ? n.toLocaleString(undefined, { maximumFractionDigits: 2 }) : '—');
  const res = (val, ar, en, formula) => ({ value: typeof val === 'string' ? val : fmt(val), unit: [ar, en], formula });

  const calculators = [
    // Architecture
    { cat: 'arch', title: ['نسبة مساحة البناء (FAR)', 'Building Area Ratio (FAR)'], intro: ['حساب نسبة تغطية الأرض ومعامل مساحة البناء من المساحات المدخلة.', 'Calculate site coverage and floor area ratio from supplied areas.'], inputs: [field('site', 'مساحة الأرض (م²)', 'Plot area (m²)'), field('footprint', 'مسطح الدور الأرضي (م²)', 'Building footprint (m²)'), field('gross', 'إجمالي مسطحات البناء (م²)', 'Total gross floor area (m²)')], calc: v => res((v.footprint / v.site * 100).toFixed(2) + '%', 'نسبة تغطية الموقع', 'Site coverage', `FAR = ${(v.gross / v.site).toFixed(2)}`) },
    { cat: 'arch', title: ['كفاءة المساحة الصافية', 'Space Efficiency Ratio'], intro: ['مقارنة المساحة القابلة للاستخدام بالمساحة الإجمالية للمبنى.', 'Compare net usable area against gross floor area.'], inputs: [field('net', 'المساحة الصافية المستخدمة (م²)', 'Usable net area (m²)'), field('gross', 'المساحة الإجمالية (م²)', 'Gross area (m²)')], calc: v => res((v.net / v.gross * 100).toFixed(1) + '%', 'كفاءة الاستخدام', 'Usable efficiency', 'Net / Gross × 100') },
    // Safety
    { cat: 'safety', title: ['الحمل الإشغالي للمبنى', 'Occupant Load'], intro: ['تقدير عدد الشاغلين باستخدام معامل المساحة لكل شخص من الكود المعتمد.', 'Estimate occupant count using an applicable code load factor.'], inputs: [field('area', 'مساحة الطابق المعنية (م²)', 'Applicable floor area (m²)'), field('factor', 'معامل الحمل المعتمد (م²/شخص)', 'Load factor (m²/person)', 'من جدول الكود السعودي SBC 801', 'From applicable code table')], calc: v => res(Math.ceil(v.area / v.factor), 'شخص', 'Persons', `ceil(${v.area} ÷ ${v.factor})`) },
    { cat: 'safety', title: ['حساب عرض وسائل الخروج', 'Egress Width Arithmetic'], intro: ['حساب إجمالي العرض المطلوب لمخارج الطوارئ ومقارنته بالعرض المتاح.', 'Compute aggregate required egress width versus available width.'], inputs: [field('occupants', 'عدد الشاغلين (شخص)', 'Occupant count (persons)'), field('widthFactor', 'معامل العرض المعتمد (مم/شخص)', 'Width factor (mm/person)'), field('available', 'العرض المتاح حالياً (مم)', 'Available width (mm)')], calc: v => { const w = v.occupants * v.widthFactor; return res(w, 'مم عرض محسوب', 'mm required width', `${tr('الفرق المتاح:', 'Difference:')} ${fmt(v.available - w)} mm`); } },
    // HVAC
    { cat: 'hvac', title: ['التكييف · الحمل التبريدي', 'HVAC · Cooling Load'], intro: ['تقدير أولي لطن التبريد بمعامل حمل مفترض (وليس دراسة حمل حراري تفصيلية).', 'Early TR estimate from an assumed cooling load density.'], inputs: [field('area', 'المساحة المكيفة (م²)', 'Conditioned area (m²)'), field('density', 'معامل الحمل المفترض (واط/م²)', 'Assumed load density (W/m²)')], calc: v => { const w = v.area * v.density; return res(w / 3516.8528, 'طن تبريد تقديري', 'TR estimated', `${fmt(w / 1000)} kW · ${fmt(w * 3.4121416)} BTU/h`); } },
    { cat: 'hvac', title: ['التكييف · تحويل السعة', 'HVAC · Capacity Conversion'], intro: ['تحويل سعة التبريد من الكيلوواط إلى طن التبريد و BTU/h.', 'Convert cooling capacity from kW to TR and BTU/h.'], inputs: [field('kw', 'سعة التبريد (كيلوواط)', 'Cooling capacity (kW)')], calc: v => res(v.kw * 1000 / 3516.8528, 'طن تبريد (TR)', 'Tons of Refrigeration (TR)', `${fmt(v.kw * 3412.1416)} BTU/h`) },
    { cat: 'hvac', title: ['التكييف · تدفق الهواء', 'HVAC · Airflow Rate'], intro: ['حساب تدفق الهواء من حجم الفراغ ومعدل تبديل الهواء في الساعة (ACH).', 'Calculate airflow from room volume and air changes per hour.'], inputs: [field('volume', 'حجم الفراغ (م³)', 'Room volume (m³)'), field('ach', 'مرات تبديل الهواء / ساعة (ACH)', 'Air changes per hour (ACH)')], calc: v => res(v.volume * v.ach, 'م³/ساعة', 'm³/h', `${fmt(v.volume * v.ach / 3.6)} L/s · ${fmt(v.volume * v.ach / 1.69901)} CFM`) },
    // Electrical & Lighting
    { cat: 'elec', title: ['الكهرباء · الحمل المتصل والطلب', 'Electrical · Connected & Demand Load'], intro: ['حساب حمل مجموعة معدات متماثلة مع معامل الطلب (0–100%).', 'Sum identical equipment loads with a supplied demand factor.'], inputs: [field('qty', 'عدد الوحدات', 'Equipment quantity'), field('watts', 'قدرة الوحدة (واط)', 'Rated power each (W)'), field('demand', 'معامل الطلب (%)', 'Demand factor (%)')], calc: v => res(v.qty * v.watts * v.demand / 100000, 'كيلوواط طلب', 'kW demand', `${fmt(v.qty * v.watts / 1000)} kW connected`) },
    { cat: 'elec', title: ['الكهرباء · تيار أحادي الطور', 'Electrical · Single-Phase Current'], intro: ['تقدير حسابي للتيار من القدرة الفعلية والجهد ومعامل القدرة.', 'Arithmetic AC current estimate from kW, voltage, and power factor.'], inputs: [field('kw', 'القدرة الفعلية (كيلوواط)', 'Real input power (kW)'), field('volt', 'الجهد (فولت)', 'Voltage (V)'), field('pf', 'معامل القدرة (0–1)', 'Power factor (0–1)')], calc: v => res(v.kw * 1000 / (v.volt * v.pf), 'أمبير (A)', 'Amperes (A)', 'I = P / (V × PF)') },
    { cat: 'elec', title: ['استهلاك الطاقة الكهربائية', 'Electricity Consumption'], intro: ['تقدير استهلاك الكهرباء من متوسط الحمل وساعات التشغيل.', 'Estimate energy usage from average load and operating hours.'], inputs: [field('kw', 'متوسط الحمل (كيلوواط)', 'Average load (kW)'), field('hours', 'إجمالي ساعات التشغيل', 'Total operating hours')], calc: v => res(v.kw * v.hours, 'كيلوواط ساعة (kWh)', 'kWh', 'E = P × t') },
    { cat: 'elec', title: ['الإضاءة · عدد وحدات الإنارة', 'Lighting · Luminaire Count'], intro: ['تقدير أولي لعدد وحدات الإنارة بطريقة التدفق الضوئي (Lumen Method).', 'Preliminary lumen-method estimate of luminaire quantity.'], inputs: [field('area', 'مساحة الفراغ (م²)', 'Room area (m²)'), field('lux', 'شدة الإضاءة المستهدفة (لوكس)', 'Target illuminance (lux)'), field('lumens', 'تدفق الوحدة (لومن)', 'Luminaire output (lm)'), field('uf', 'معامل الانتفاع (0–1)', 'Utilization factor (0–1)'), field('mf', 'معامل الصيانة (0–1)', 'Maintenance factor (0–1)')], calc: v => res(Math.ceil(v.area * v.lux / (v.lumens * v.uf * v.mf)), 'وحدة إنارة تقديرية', 'Luminaires estimated', 'N = ceil(E × A / (F × UF × MF))') },
    // Structural & Water
    { cat: 'struct', title: ['حجم الخرسانة الهندسي', 'Concrete Volume'], intro: ['حساب الحجم الهندسي لعناصر خرسانية مستطيلة متماثلة.', 'Geometric volume of identical rectangular concrete elements.'], inputs: [field('length', 'الطول (م)', 'Length (m)'), field('width', 'العرض (م)', 'Width (m)'), field('depth', 'السماكة / العمق (م)', 'Thickness / depth (m)'), field('qty', 'عدد العناصر', 'Number of elements')], calc: v => res(v.length * v.width * v.depth * v.qty, 'م³ خرسانة', 'm³ concrete', 'V = L × W × D × N') },
    { cat: 'struct', title: ['حديد التسليح · الوزن التقديري', 'Rebar · Estimated Mass'], intro: ['تقدير وزن حديد التسليح من القطر والطول الإجمالي (كثافة 7850 كجم/م³).', 'Estimate rebar mass from nominal bar diameter and total length.'], inputs: [field('diameter', 'قطر السيخ الاسمي (مم)', 'Nominal diameter (mm)'), field('length', 'الطول الإجمالي (م)', 'Total bar length (m)')], calc: v => res(Math.PI * (v.diameter / 1000) ** 2 / 4 * v.length * 7850, 'كجم', 'kg', 'Mass = πd²/4 × L × 7850') },
    { cat: 'struct', title: ['المياه · الاستهلاك والتخزين', 'Water Demand & Storage'], intro: ['تقدير سعة خزان المياه المنزلي (لا يشمل احتياطي مياه الحريق).', 'Estimate domestic water storage capacity (excludes fire reserve).'], inputs: [field('persons', 'عدد المستخدمين', 'Number of users'), field('rate', 'الاستهلاك اليومي (لتر/شخص/يوم)', 'Daily demand (L/person/day)'), field('days', 'مدة التخزين (يوم)', 'Storage period (days)')], calc: v => res(v.persons * v.rate * v.days / 1000, 'م³ تخزين منزلي', 'm³ domestic storage', `${fmt(v.persons * v.rate)} L/day`) },
    // Cost & Energy
    { cat: 'cost', title: ['تقدير تكلفة البناء الأولي', 'Construction Cost Estimate'], intro: ['حساب التكلفة التقديرية الأولية بضرب المساحة في تكلفة المتر المفترضة.', 'Multiply gross floor area by assumed unit cost in SAR/m².'], inputs: [field('area', 'إجمالي مساحة البناء (م²)', 'Gross floor area (m²)'), field('rate', 'تكلفة المتر المفترضة (ريال/م²)', 'Assumed cost (SAR/m²)')], calc: v => res(v.area * v.rate, 'ريال سعودي', 'SAR', 'Area × Unit Cost') },
    { cat: 'cost', title: ['نسبة إنجاز المشروع بالقيمة', 'Project Progress Ratio'], intro: ['حساب نسبة الإنجاز المرجحة بالقيمة من المبالغ المدخلة.', 'Value-weighted completion ratio from supplied amounts.'], inputs: [field('done', 'قيمة الأعمال المنجزة (ريال)', 'Completed work value (SAR)'), field('total', 'إجمالي قيمة العقد (ريال)', 'Total scope value (SAR)')], calc: v => res((v.done / v.total * 100).toFixed(1) + '%', 'نسبة الإنجاز', 'Completion progress', 'Completed / Total × 100') },
    { cat: 'cost', title: ['الطاقة الشمسية · الإنتاج اليومي', 'Solar · Daily Generation'], intro: ['تقدير الإنتاج اليومي للطاقة الشمسية حسب ساعات الذروة ومعامل الأداء.', 'Indicative daily PV output using site peak sun hours and PR.'], inputs: [field('kwp', 'السعة المركبة (kWp)', 'Installed capacity (kWp)'), field('sun', 'ساعات الشمس المكافئة يومياً', 'Peak sun hours (h/day)'), field('pr', 'معامل الأداء (0–1)', 'Performance ratio (0–1)')], calc: v => res(v.kwp * v.sun * v.pr, 'كيلوواط ساعة/يوم', 'kWh/day', 'kWp × PSH × PR') },
    { cat: 'cost', title: ['نسبة توفير الطاقة', 'Energy Savings Ratio'], intro: ['مقارنة استهلاك الطاقة بين السيناريو الأساسي والمقترح.', 'Compare baseline versus proposed energy consumption.'], inputs: [field('base', 'الاستهلاك الأساسي (kWh)', 'Baseline energy (kWh)'), field('proposed', 'الاستهلاك المقترح (kWh)', 'Proposed energy (kWh)')], calc: v => res(((v.base - v.proposed) / v.base * 100).toFixed(1) + '%', 'نسبة التوفير', 'Energy savings', `${fmt(v.base - v.proposed)} kWh saved`) }
  ];

  const portalTabsData = [
    {
      label: ['نظرة عامة', 'Overview'],
      rows: [
        [['تنسيق التصميم المعماري', 'Design coordination'], ['مرحلة نموذجية', 'Example stage']],
        [['المراجعة الفنية والكود', 'Technical code review'], ['قيد المراجعة', 'In review']],
        [['المرحلة القادمة', 'Next milestone'], ['تُجدول لاحقاً', 'To be scheduled']]
      ]
    },
    {
      label: ['المستندات', 'Documents'],
      rows: [
        [['سجل المخططات التنفيذية', 'Drawing register'], ['محدث', 'Updated']],
        [['اعتمادات المواد', 'Material submittals'], ['جاهز للمراجعة', 'Ready']],
        [['تقرير الإشراف الميداني', 'Site supervision report'], ['نموذج توضيحي', 'Sample']]
      ]
    },
    {
      label: ['القرارات', 'Decisions'],
      rows: [
        [['استفسار تصميمي (RFI)', 'Design clarification'], ['توضيحي', 'Illustrative']],
        [['ملاحظات العميل', 'Client feedback'], ['موثق', 'Logged']],
        [['سجل التنسيق الهندسي', 'Coordination record'], ['معتمد', 'Tracked']]
      ]
    }
  ];

  /* ---------------- State ---------------- */
  let heroIndex = 0;
  let heroTimer = null;
  let portfolioFilter = 'all';
  let portfolioExpanded = false;
  let activeCity = 'jeddah';
  let labFilter = 'all';
  let activeCalcCat = 'arch';
  let activeCalcIndex = 0;
  const calcValues = calculators.map(() => ({}));
  let portalTabIndex = 0;
  let lbSource = 'gallery';
  let lbIndex = 0;
  let visiblePortfolioList = [];

  /* ---------------- Renderers ---------------- */

  function renderHero() {
    const slide = heroSlides[heroIndex];
    const img = $('#heroPhoto');
    if (img) {
      img.classList.add('is-switching');
      img.onerror = () => { img.src = 'projects/1.jpeg'; img.classList.remove('is-switching'); };
      img.src = slide.src;
      setTimeout(() => img.classList.remove('is-switching'), 180);
    }
    const cap = $('#heroCaption');
    if (cap) cap.textContent = loc(slide.label);
    const idxEl = $('#heroIndexLabel');
    if (idxEl) idxEl.textContent = `0${heroIndex + 1} / 0${heroSlides.length}`;

    const ctrl = $('#heroControls');
    if (!ctrl) return;
    ctrl.replaceChildren();
    heroSlides.forEach((s, i) => {
      const b = el('button', i === heroIndex ? 'active' : '');
      b.type = 'button';
      b.setAttribute('aria-label', loc(s.label));
      b.onclick = () => {
        heroIndex = i;
        renderHero();
        resetHeroTimer();
      };
      ctrl.append(b);
    });
  }

  function resetHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => {
      heroIndex = (heroIndex + 1) % heroSlides.length;
      renderHero();
    }, 6500);
  }

  function renderSafety() {
    const box = $('#safetyList');
    if (!box) return;
    box.replaceChildren();
    safetyPillars.forEach(item => {
      const row = el('div', 'safety-row');
      row.innerHTML = `<i class="fas fa-shield-check fa-check-circle"></i>`;
      row.append(el('span', '', loc(item)));
      box.append(row);
    });
  }

  function renderPortfolio() {
    const filtersBox = $('#portfolioFilters');
    if (filtersBox) {
      filtersBox.replaceChildren();
      portfolioCategories.forEach(([id, ar, en]) => {
        const b = el('button', `filter-btn${portfolioFilter === id ? ' active' : ''}`, tr(ar, en));
        b.type = 'button';
        b.setAttribute('aria-pressed', String(portfolioFilter === id));
        b.onclick = () => {
          portfolioFilter = id;
          renderPortfolio();
        };
        filtersBox.append(b);
      });
    }

    const toggleBtn = $('#galleryToggle');
    if (toggleBtn) {
      toggleBtn.textContent = portfolioExpanded
        ? tr('عرض الأعمال المختارة', 'Show selected work')
        : tr(`عرض كامل المعرض (${galleryImages.length})`, `View full gallery (${galleryImages.length})`);
    }

    const grid = $('#galleryMasonry');
    if (!grid) return;
    grid.replaceChildren();

    visiblePortfolioList = portfolioFilter === 'all'
      ? (portfolioExpanded ? galleryImages : galleryImages.filter(g => featuredNums.includes(g.num)))
      : galleryImages.filter(g => g.cat === portfolioFilter);

    visiblePortfolioList.forEach((item, idx) => {
      const card = el('button', 'portfolio-card');
      card.type = 'button';
      const title = currentLang === 'en' ? item.titleEn : item.title;
      const sub = currentLang === 'en' ? item.subtitleEn : item.subtitle;
      card.innerHTML = `
        <img src="${item.src}" alt="${title}" loading="lazy">
        <span class="portfolio-num">#${String(item.num - 1).padStart(2, '0')}</span>
        <div class="portfolio-overlay">
          <h4>${title}</h4>
          <small>${sub}</small>
        </div>
      `;
      card.onclick = () => openLightbox(idx, 'gallery');
      grid.append(card);
    });
  }

  function renderCases() {
    const box = $('#casesGrid');
    if (!box) return;
    box.replaceChildren();
    caseStudies.forEach(c => {
      const card = el('button', 'case-card');
      card.type = 'button';
      const top = el('div');
      top.append(el('p', 'eyebrow', loc(c.tag)), el('h4', '', loc(c.title)), el('p', '', loc(c.desc)));
      const act = el('span', 'case-action', tr('استكشف المنهجية ←', 'Explore approach →'));
      card.append(top, act);
      card.onclick = () => {
        const frag = document.createDocumentFragment();
        c.details.forEach(([arH, enH, arP, enP]) => {
          const sec = el('div', 'detail-section');
          sec.append(el('h4', '', tr(arH, enH)), el('p', '', tr(arP, enP)));
          frag.append(sec);
        });
        frag.append(el('p', 'detail-note', tr('لمحة عن منهجية العمل في مجال الممارسة الهندسية.', 'Practice-area methodology overview.')));
        openDetailModal(loc(c.tag), loc(c.title), frag);
      };
      box.append(card);
    });
  }

  function renderAtlas() {
    const list = $('#cityList');
    const pins = $('#mapPins');
    const arcs = $('#mapArcs');
    const details = $('#cityDetails');
    if (!list || !pins || !details) return;

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const svgEl = (tag, attrs = {}, text) => {
      const n = document.createElementNS(SVG_NS, tag);
      Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, String(v)));
      if (text !== undefined) n.textContent = text;
      return n;
    };

    list.replaceChildren();
    pins.replaceChildren();
    if (arcs) arcs.replaceChildren();
    details.replaceChildren();

    const jeddah = cities.find(c => c.id === 'jeddah');
    const riyadh = cities.find(c => c.id === 'riyadh');
    const chosen = cities.find(c => c.id === activeCity) || cities[0];

    const makeArcPath = (a, b) => {
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2 - Math.min(48, Math.hypot(b.x - a.x, b.y - a.y) * 0.22);
      return `M ${a.x} ${a.y} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x} ${b.y}`;
    };

    if (arcs && jeddah && riyadh) {
      arcs.append(svgEl('path', { class: 'map-arc-base', d: makeArcPath(jeddah, riyadh) }));
      if (chosen.id !== 'jeddah') {
        arcs.append(svgEl('path', { class: 'map-arc-active', d: makeArcPath(jeddah, chosen) }));
      } else {
        arcs.append(svgEl('path', { class: 'map-arc-active', d: makeArcPath(jeddah, riyadh) }));
      }
    }

    cities.forEach(c => {
      const active = c.id === activeCity;
      const label = loc(c.name);

      // Sidebar pill button
      const btn = el('button', active ? 'active' : '', label);
      btn.type = 'button';
      btn.onclick = () => { activeCity = c.id; renderAtlas(); };
      list.append(btn);

      // SVG Interactive Pin
      const g = svgEl('g', {
        class: `svg-pin${active ? ' active' : ''}${c.hq ? ' is-hq' : ''}`,
        tabindex: '0',
        role: 'button',
        'aria-label': label
      });

      if (active) {
        g.append(svgEl('circle', { class: 'pin-pulse', cx: c.x, cy: c.y, r: 9 }));
      }
      g.append(svgEl('circle', { class: 'pin-ring', cx: c.x, cy: c.y, r: active ? 7.5 : (c.hq ? 6.5 : 5.2) }));
      g.append(svgEl('circle', { class: 'pin-core', cx: c.x, cy: c.y, r: active ? 3 : 2.3 }));

      // Non-overlapping pill label positioned cleanly per city
      const padX = 9;
      const approxW = Math.max(46, label.length * 7.2 + padX * 2);
      const pillH = 22;
      let rx = c.x + 12;
      let ry = c.y - pillH / 2;
      if (c.side === 'left') {
        rx = c.x - approxW - 12;
      } else if (c.side === 'top') {
        rx = c.x - approxW / 2;
        ry = c.y - pillH - 12;
      }

      g.append(svgEl('rect', {
        class: 'pin-label-bg',
        x: rx.toFixed(1),
        y: ry.toFixed(1),
        width: approxW.toFixed(1),
        height: pillH,
        rx: 11
      }));
      g.append(svgEl('text', {
        class: 'pin-label-text',
        x: (rx + approxW / 2).toFixed(1),
        y: (ry + 14.5).toFixed(1),
        'text-anchor': 'middle'
      }, label));

      const selectCity = () => { activeCity = c.id; renderAtlas(); };
      g.addEventListener('click', selectCity);
      g.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectCity(); }
      });

      pins.append(g);
    });

    details.append(el('h3', '', loc(chosen.name)), el('p', '', loc(chosen.desc)));
    const a = el('a', 'city-map-link', tr('فتح خريطة المدينة ↗', 'Open city map ↗'));
    a.href = chosen.link;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    details.append(a);
  }

  function renderLab() {
    const filtersBox = $('#labFilters');
    if (filtersBox) {
      filtersBox.replaceChildren();
      labCategories.forEach(([id, ar, en]) => {
        const b = el('button', `filter-btn${labFilter === id ? ' active' : ''}`, tr(ar, en));
        b.type = 'button';
        b.onclick = () => { labFilter = id; renderLab(); };
        filtersBox.append(b);
      });
    }

    const grid = $('#labGrid');
    if (!grid) return;
    grid.replaceChildren();

    const filtered = labFilter === 'all' ? concepts : concepts.filter(c => c.cat === labFilter);
    filtered.forEach(c => {
      const catMeta = labCategories.find(x => x[0] === c.cat) || labCategories[0];
      const card = el('button', 'lab-card');
      card.type = 'button';
      const title = tr(c.ar, c.en);
      card.innerHTML = `
        <div class="lab-card-art">
          <i class="fas ${c.icon}"></i>
          <span class="lab-card-code">${c.code}</span>
        </div>
        <div class="lab-card-body">
          <span class="lab-card-cat">${tr(catMeta[1], catMeta[2])}</span>
          <h4>${title}</h4>
          <p>${loc(c.desc)}</p>
          <span class="lab-card-more">${tr('استكشف الدراسة ←', 'Explore study →')}</span>
        </div>
      `;
      card.onclick = () => {
        const frag = document.createDocumentFragment();
        const s1 = el('div', 'detail-section');
        s1.append(el('h4', '', tr('سؤال التصميم والبحث', 'Design Inquiry')), el('p', '', loc(c.detail)));
        const s2 = el('div', 'detail-section');
        s2.append(
          el('h4', '', tr('الخطوة المقترحة للتطبيق', 'Proposed Next Step')),
          el('p', '', tr('تطوير الاسكتشات واختبار البدائل وتوثيق الخامات ومعايير الأداء ومراجعة الجدوى الفنية مع الفريق الهندسي.', 'Develop sketches, evaluate alternatives, document material performance criteria, and verify technical feasibility.'))
        );
        frag.append(s1, s2, el('p', 'detail-note', tr('دراسة تصميمية مستقلة ضمن مختبر أفكار ثلاثون درجة — وليست مشروعاً مكلفاً.', 'Independent concept study within 30° Concept Lab — not a commissioned project.')));
        openDetailModal(`30° LAB · ${c.code}`, title, frag);
      };
      grid.append(card);
    });
  }

  function renderCalculators() {
    const catBox = $('#calcCategories');
    const listBox = $('#calcToolsList');
    const ws = $('#calculatorWorkspace');
    if (!catBox || !listBox || !ws) return;

    catBox.replaceChildren();
    calcDisciplineList.forEach(([id, ar, en]) => {
      const b = el('button', `calc-cat-btn${activeCalcCat === id ? ' active' : ''}`, tr(ar, en));
      b.type = 'button';
      b.onclick = () => {
        activeCalcCat = id;
        const firstIdx = calculators.findIndex(c => c.cat === id);
        if (firstIdx !== -1) activeCalcIndex = firstIdx;
        renderCalculators();
      };
      catBox.append(b);
    });

    listBox.replaceChildren();
    calculators.forEach((c, idx) => {
      if (c.cat !== activeCalcCat) return;
      const b = el('button', `calc-tool-btn${idx === activeCalcIndex ? ' active' : ''}`, loc(c.title));
      b.type = 'button';
      b.onclick = () => {
        activeCalcIndex = idx;
        renderCalculators();
      };
      listBox.append(b);
    });

    const tool = calculators[activeCalcIndex];
    ws.replaceChildren();
    ws.append(el('p', 'eyebrow', '30° TOOLS'), el('h3', '', loc(tool.title)), el('p', 'calc-intro', loc(tool.intro)));

    const inputsGrid = el('div', 'calc-inputs');
    const outputBox = el('div', 'calc-output');
    outputBox.setAttribute('aria-live', 'polite');

    function compute() {
      outputBox.replaceChildren();
      const rawVals = calcValues[activeCalcIndex];
      const parsed = {};

      for (const f of tool.inputs) {
        const raw = rawVals[f.id];
        const num = Number(raw);
        const allowZero = ['done', 'available', 'proposed', 'demand', 'footprint', 'net'].includes(f.id);
        if (raw === undefined || raw === '' || !Number.isFinite(num) || num < 0 || (num === 0 && !allowZero)) {
          outputBox.append(el('p', 'calc-empty', tr('أدخل القيم في الحقول أعلاه لعرض النتيجة الفورية.', 'Enter values above to compute the live result.')));
          return;
        }
        if ((f.id === 'occupants' || f.id === 'qty' || f.id === 'persons') && !Number.isInteger(num)) {
          outputBox.append(el('p', 'calc-empty', tr('يجب إدخال رقم صحيح موجب لحقول العدد.', 'Count fields must be whole positive numbers.')));
          return;
        }
        parsed[f.id] = num;
      }

      if (
        ['pf', 'uf', 'mf', 'pr'].some(k => parsed[k] !== undefined && parsed[k] > 1) ||
        (parsed.demand !== undefined && parsed.demand > 100) ||
        (parsed.net !== undefined && parsed.net > parsed.gross) ||
        (parsed.done !== undefined && parsed.done > parsed.total) ||
        (parsed.footprint !== undefined && parsed.footprint > parsed.site)
      ) {
        outputBox.append(el('p', 'calc-empty', tr('تحقق من نطاق القيم والمعاملات المدخلة (مثلاً 0–1 أو 0–100%).', 'Please check the valid ranges and ratios of your inputs.')));
        return;
      }

      const out = tool.calc(parsed);
      const valRow = el('div', 'calc-output-val');
      valRow.append(el('strong', 'calc-number', out.value), el('span', 'calc-unit', loc(out.unit)));
      outputBox.append(valRow, el('p', 'calc-formula', out.formula));
    }

    tool.inputs.forEach(f => {
      const wrap = el('div', 'calc-field');
      const label = el('label', '', loc(f.label));
      label.htmlFor = `calc-${f.id}`;
      const input = el('input');
      input.id = `calc-${f.id}`;
      input.type = 'number';
      input.step = ['occupants', 'qty', 'persons'].includes(f.id) ? '1' : 'any';
      input.min = '0';
      input.placeholder = '0';
      input.value = calcValues[activeCalcIndex][f.id] ?? '';
      input.addEventListener('input', () => {
        calcValues[activeCalcIndex][f.id] = input.value;
        compute();
      });
      wrap.append(label, input, el('small', '', loc(f.hint)));
      inputsGrid.append(wrap);
    });

    const footer = el('div', 'calc-footer');
    footer.append(
      el('p', 'calc-warning', tr(
        'حساب رياضي أولي فقط لأغراض التقدير المبكر. يُرجى التحقق من المدخلات والمعايير المعتمدة مع مهندس مختص.',
        'Preliminary arithmetic only. Verify project-specific inputs and code standards with a qualified engineer.'
      ))
    );
    const printBtn = el('button', 'btn btn-outline-dark btn-sm calc-print-btn', tr('طباعة الحساب', 'Print calculation'));
    printBtn.type = 'button';
    printBtn.onclick = () => window.print();
    footer.append(printBtn);

    ws.append(inputsGrid, outputBox, footer);
    compute();
  }

  function renderPortal() {
    const box = $('#portalWidget');
    if (!box) return;
    box.replaceChildren();

    const head = el('div', 'portal-head');
    head.append(el('span', 'portal-brand', '30° CONNECT'), el('span', 'portal-badge', tr('معاينة تصورية', 'Concept Preview')));

    const tabs = el('div', 'portal-tabs');
    portalTabsData.forEach((t, i) => {
      const b = el('button', i === portalTabIndex ? 'active' : '', loc(t.label));
      b.type = 'button';
      b.onclick = () => { portalTabIndex = i; renderPortal(); };
      tabs.append(b);
    });

    box.append(head, tabs);
    portalTabsData[portalTabIndex].rows.forEach(([k, v]) => {
      const row = el('div', 'portal-row');
      row.append(el('span', '', loc(k)), el('span', '', loc(v)));
      box.append(row);
    });
    box.append(el('p', 'portal-note', tr('بيانات توضيحية للتجربة المخططة لمتابعة مشاريع العملاء.', 'Illustrative preview of the planned client tracking workspace.')));
  }

  function renderCertificates() {
    const grid = $('#certCardsGrid');
    const seals = $('#footerCertSeals');

    if (grid) {
      grid.replaceChildren();
      certificates.forEach((c, i) => {
        const card = el('button', 'cert-card');
        card.type = 'button';
        card.innerHTML = `
          <span class="cert-seal-badge"><i class="fas fa-award"></i></span>
          <span>
            <strong>${currentLang === 'en' ? c.titleEn : c.title}</strong>
            <small>${c.iso}</small>
          </span>
        `;
        card.onclick = () => openLightbox(i, 'certificates');
        grid.append(card);
      });
    }

    if (seals) {
      seals.replaceChildren();
      certificates.forEach((c, i) => {
        const seal = el('button', 'cert-seal-mini');
        seal.type = 'button';
        seal.title = currentLang === 'en' ? c.titleEn : c.title;
        const [prefix, num] = c.iso.split(' ');
        seal.innerHTML = `
          <span class="seal-iso">${prefix}</span>
          <span class="seal-icon"><i class="fas fa-award"></i></span>
          <span class="seal-bottom">${num || ''}</span>
        `;
        seal.onclick = () => openLightbox(i, 'certificates');
        seals.append(seal);
      });
    }
  }

  function renderPartners() {
    const track = $('#partnersStrip');
    if (!track) return;
    track.replaceChildren();
    for (let loop = 0; loop < 2; loop++) {
      partners.forEach(p => {
        const item = el('div', 'partner-logo-item');
        const img = el('img');
        img.src = p.logo;
        img.alt = tr('شعار شريك', 'Partner logo');
        img.loading = 'lazy';
        img.draggable = false;
        img.onerror = () => item.remove();
        item.append(img);
        track.append(item);
      });
    }
  }

  /* ---------------- Modals & Lightbox ---------------- */

  function openDetailModal(kicker, title, contentNode) {
    const modal = $('#detailModal');
    const body = $('#detailBody');
    if (!modal || !body) return;
    body.replaceChildren(el('p', 'eyebrow', kicker), el('h3', 'sub-heading', title), contentNode);
    modal.showModal();
  }

  function openLightbox(idx, source = 'gallery') {
    lbSource = source;
    lbIndex = idx;
    const lb = $('#lightbox');
    if (!lb) return;
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateLightbox();
  }

  function updateLightbox() {
    const list = lbSource === 'gallery' ? visiblePortfolioList : certificates;
    const data = list[lbIndex];
    if (!data) return;
    $('#lightboxImage').src = data.src || data.img;
    $('#lightboxImage').alt = currentLang === 'en' ? data.titleEn : data.title;
    $('#lightboxCaption').textContent = currentLang === 'en' ? data.titleEn : data.title;
    $('#lightboxTag').textContent = data.iso || (currentLang === 'en' ? data.subtitleEn : data.subtitle);
    $('#lightboxCounter').textContent = `${lbIndex + 1} / ${list.length}`;
  }

  function closeLightbox() {
    $('#lightbox')?.classList.remove('active');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    const list = lbSource === 'gallery' ? visiblePortfolioList : certificates;
    if (!list.length) return;
    lbIndex = (lbIndex + delta + list.length) % list.length;
    updateLightbox();
  }

  /* ---------------- Translations ---------------- */

  function applyTranslations(lang) {
    currentLang = lang;
    const dict = (typeof translations !== 'undefined' && translations[lang]) ? translations[lang] : {};
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(node => {
      const k = node.getAttribute('data-i18n');
      if (dict[k]) node.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(node => {
      const k = node.getAttribute('data-i18n-placeholder');
      if (dict[k]) node.setAttribute('placeholder', dict[k]);
    });
    [['data-i18n-alt', 'alt'], ['data-i18n-aria', 'aria-label']].forEach(([d, attr]) => {
      document.querySelectorAll(`[${d}]`).forEach(node => {
        const val = dict[node.getAttribute(d)];
        if (val) node.setAttribute(attr, val);
      });
    });

    const langBtn = $('#langToggle');
    if (langBtn) langBtn.querySelector('span').textContent = lang === 'ar' ? 'EN' : 'عربي';

    document.title = lang === 'ar'
      ? '30 Degree Engineering Consultants | استشارات هندسية متكاملة'
      : '30 Degree Engineering Consultants | Architecture, Engineering & Safety';

    localStorage.setItem('lang', lang);

    renderHero();
    renderSafety();
    renderPortfolio();
    renderCases();
    renderAtlas();
    renderLab();
    renderCalculators();
    renderPortal();
    renderCertificates();
    renderPartners();
  }

  /* ---------------- Navigation, Form & Scroll ---------------- */

  function initNavigation() {
    const toggle = $('#menuToggle');
    const links = $('#navLinks');
    const navbar = $('#navbar');

    if (toggle && links) {
      toggle.addEventListener('click', () => {
        const open = links.classList.toggle('active');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.innerHTML = open ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        if (!id || id.length < 2) return;
        const target = $(id);
        if (!target) return;
        e.preventDefault();
        links?.classList.remove('active');
        if (toggle) {
          toggle.setAttribute('aria-expanded', 'false');
          toggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
        window.scrollTo({ top: target.offsetTop - 76, behavior: 'smooth' });
      });
    });

    const onScroll = () => {
      if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
      let current = 'home';
      document.querySelectorAll('section[id]').forEach(sec => {
        if (sec.offsetTop - 130 <= window.scrollY) current = sec.id;
      });
      links?.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#' + current));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;
    const ts = $('#form-timestamp');
    if (ts) ts.value = Date.now();

    // Quick Message vs Project Brief toggle
    const tabs = document.querySelectorAll('.mode-tab');
    const briefFields = $('#briefFields');
    const subjectInput = $('#formSubject');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const isBrief = tab.dataset.mode === 'brief';
        if (briefFields) briefFields.hidden = !isBrief;
        if (subjectInput) {
          subjectInput.value = isBrief
            ? 'ملخص مشروع جديد (Project Brief) — ثلاثون درجة'
            : 'رسالة جديدة من موقع ثلاثون درجة';
        }
      });
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalHtml = submitBtn.innerHTML;

      if (form.querySelector('input[name="botcheck"]')?.checked) {
        showNotification(tr('تم اكتشاف نشاط غير طبيعي.', 'Spam detected.'), 'error');
        return;
      }
      if (ts && Date.now() - parseInt(ts.value, 10) < 2500) {
        showNotification(tr('تم ملء النموذج بسرعة كبيرة.', 'Form submitted too quickly.'), 'error');
        return;
      }
      const last = localStorage.getItem('lastFormSubmitTime');
      if (last && Date.now() - parseInt(last, 10) < 10000) {
        const wait = Math.ceil((10000 - (Date.now() - parseInt(last, 10))) / 1000);
        showNotification(tr(`الرجاء الانتظار ${wait} ثانية.`, `Please wait ${wait}s.`), 'error');
        return;
      }
      const email = form.querySelector('input[name="email"]');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        showNotification(tr('البريد الإلكتروني غير صحيح.', 'Invalid email address.'), 'error');
        email.focus();
        return;
      }
      const msg = form.querySelector('textarea[name="message"]');
      if (msg && msg.value.trim().length < 10) {
        showNotification(tr('الرجاء كتابة تفاصيل أكثر (10 أحرف على الأقل).', 'Please enter a slightly longer message.'), 'error');
        msg.focus();
        return;
      }

      if (form.elements.access_key.value === 'YOUR_WEB3FORMS_KEY') {
        const fd = new FormData(form);
        const body = Array.from(fd.entries())
          .filter(([k, v]) => !['access_key', 'botcheck', 'subject'].includes(k) && v)
          .map(([k, v]) => `${k}: ${v}`)
          .join('\n');
        location.href = `mailto:info@30dgree.com?subject=${encodeURIComponent(fd.get('subject') || 'Inquiry')}&body=${encodeURIComponent(body)}`;
        return;
      }

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

      try {
        const fd = new FormData(form);
        const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
        const data = await response.json();
        if (data.success) {
          showNotification(tr('تم إرسال طلبك بنجاح! سنتواصل معك قريباً.', 'Request sent successfully! We will contact you soon.'), 'success');
          form.reset();
          localStorage.setItem('lastFormSubmitTime', String(Date.now()));
          if (ts) ts.value = Date.now();
        } else {
          showNotification(data.message || tr('حدث خطأ أثناء الإرسال.', 'Submission error.'), 'error');
        }
      } catch {
        showNotification(tr('تعذر الاتصال بالخادم، يرجى المحاولة لاحقاً.', 'Connection error, please try again.'), 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
      }
    });
  }

  function showNotification(message, type = 'info') {
    const n = el('div');
    const bg = type === 'success' ? '#0f8a5f' : type === 'error' ? '#c93434' : '#0f9eb8';
    n.style.cssText = `position:fixed;top:92px;${document.documentElement.dir === 'rtl' ? 'right:20px' : 'left:20px'};
      background:${bg};color:#fff;padding:14px 20px;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.28);
      z-index:9999;display:flex;align-items:center;gap:10px;max-width:380px;font-weight:600;font-size:.94rem;`;
    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle';
    n.innerHTML = `<i class="fas fa-${icon}"></i><span></span>`;
    n.querySelector('span').textContent = message;
    document.body.append(n);
    setTimeout(() => {
      n.style.opacity = '0';
      n.style.transition = 'opacity .3s ease';
      setTimeout(() => n.remove(), 300);
    }, 4200);
  }

  function initScrollAndCounters() {
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('click', () => {
        const on = !card.classList.contains('is-active');
        document.querySelectorAll('.service-card').forEach(c => c.classList.toggle('is-active', c === card && on));
      });
    });

    const reveals = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveals.forEach(r => r.classList.add('is-visible'));
      return;
    }

    const animateNum = numEl => {
      const end = parseInt(numEl.dataset.target || '0', 10);
      const prefix = numEl.dataset.prefix || '';
      const start = performance.now();
      const tick = now => {
        const p = Math.min((now - start) / 1100, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        numEl.textContent = prefix + Math.round(end * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        const num = entry.target.querySelector('.stat-number[data-target]');
        if (num) animateNum(num);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.14 });

    reveals.forEach(r => obs.observe(r));
  }

  /* ---------------- Bootstrap ---------------- */

  document.addEventListener('DOMContentLoaded', () => {
    const yr = $('#year');
    if (yr) yr.textContent = new Date().getFullYear();

    initNavigation();
    initContactForm();
    applyTranslations(currentLang);
    initScrollAndCounters();
    resetHeroTimer();

    $('#langToggle')?.addEventListener('click', () => {
      applyTranslations(currentLang === 'ar' ? 'en' : 'ar');
    });

    $('#galleryToggle')?.addEventListener('click', () => {
      portfolioExpanded = !portfolioExpanded;
      portfolioFilter = 'all';
      renderPortfolio();
    });

    $('#lightboxClose')?.addEventListener('click', closeLightbox);
    $('#lightboxNext')?.addEventListener('click', () => stepLightbox(1));
    $('#lightboxPrev')?.addEventListener('click', () => stepLightbox(-1));
    $('#lightbox')?.addEventListener('click', e => {
      if (e.target.id === 'lightbox') closeLightbox();
    });

    $('#detailClose')?.addEventListener('click', () => $('#detailModal')?.close());
    $('#detailModal')?.addEventListener('click', e => {
      if (e.target.id === 'detailModal') e.target.close();
    });

    document.addEventListener('keydown', e => {
      const lb = $('#lightbox');
      if (!lb?.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      const rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowRight') stepLightbox(rtl ? -1 : 1);
      if (e.key === 'ArrowLeft') stepLightbox(rtl ? 1 : -1);
    });
  });
})();