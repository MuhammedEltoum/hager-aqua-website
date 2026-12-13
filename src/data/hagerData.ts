export type Language = 'en' | 'ar';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface KpiMetric {
  id: string;
  value: string;
  label: BilingualText;
  detail: BilingualText;
}

export interface TeamMember {
  id: string;
  name: BilingualText;
  role: BilingualText;
  department: BilingualText;
  photoUrl?: string;
  bio: BilingualText | null;
  office: BilingualText;
  isFeatured: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  image: string;
  imageAlt: string;
  capacityTag?: BilingualText;
  isSolar?: boolean;
  technicalHighlights: { en: string[]; ar: string[] };
  deliverables: { en: string[]; ar: string[] };
}

export interface ExecutionPhase {
  step: string;
  title: BilingualText;
  summary: BilingualText;
  points: { en: string[]; ar: string[] };
}

export type ProjectCategory =
  | 'Water Treatment'
  | 'Solar Energy'
  | 'Water Supply'
  | 'Rehabilitation';

export interface ProjectItem {
  id: string;
  title: BilingualText;
  category: ProjectCategory;
  location: BilingualText;
  client: string;
  year: string;
  duration: BilingualText;
  achievement: BilingualText;
  capacityM3PerDay?: number;
  image: string;
  imageAlt: string;
  overview: BilingualText;
  scopeOfWork: BilingualText;
}

export interface PartnerCategory {
  id: string;
  title: BilingualText;
  description: BilingualText;
  partners: { name: string; sectorTag?: string }[];
}

export interface OfficeLocation {
  id: string;
  country: BilingualText;
  city: BilingualText;
  role: BilingualText;
  address: BilingualText;
}

// ============================================================================
// EDITABLE ASSETS & MEDIA LINKS
// Replace any image URL or document path here without touching UI components.
// ============================================================================
export const HAGER_MEDIA = {
  heroImage: '/src/assets/images/hero_water_solar_plant_1797086260940.jpg',
  compactWtpImage: '/src/assets/images/compact_wtp_aqua_sudan_1797086263337.jpg',
  wastewaterImage: '/src/assets/images/wastewater_effluent_facility_1797086261500.jpg',
  solarPumpingImage: '/src/assets/images/solar_pv_water_pumping_1797086262921.jpg',
  storageCivilImage: '/src/assets/images/water_storage_pipelines_civil_1797086261702.jpg',
  hajarPortrait: '/assets/aistudio/image_db9f865b.png',
  alhadiPortrait: '/assets/aistudio/Alhadi_Adam_69c9ef9c.jpg',
  mahmoudPortrait: '/assets/aistudio/Mahmoud_AlHadi_fa625b69.jpg',
  elHussienPortrait: '/assets/aistudio/ElHussien_Alhadi_a0806382.jpg',
  companyProfilePdf:
    'https://drive.google.com/file/d/1O5iYGdLCsDZQ0tjwm1qUYglh0oU_ocDy/view?usp=sharing',
  youtubeVideoId: 'JDlrrcOJuYk',
  youtubeWatchUrl: 'https://youtu.be/JDlrrcOJuYk',
  youtubeEmbedUrl: 'https://www.youtube.com/embed/JDlrrcOJuYk?autoplay=1&rel=0',
  youtubeCoverUrl: 'https://i.ytimg.com/vi/JDlrrcOJuYk/hqdefault.jpg',
};

export const EMAILJS_CONFIG = {
  serviceId: 'service_t75h4ma',
  templateId: 'template_p8k8c7t',
  publicKey: 'HVcXmFrjp_0ozcUkH',
};

// ============================================================================
// EDITABLE WHATSAPP RFQ CONFIGURATION
// To change the recipient WhatsApp number anytime, update rfqPhoneNumber below
// using digits only (country code + number, without '+' or spaces).
// ============================================================================
export const whatsappConfig = {
  rfqPhoneNumber: '249919799831',
  recipientLabel: 'Hager Engineering RFQ Desk',
};

// ============================================================================
// EDITABLE HEADQUARTERS LOCATION & GOOGLE MAPS CONFIGURATION
// Update coordinates, zoom level, or Google Maps URLs below anytime.
// ============================================================================
export const locationConfig = {
  lat: 15.572544,
  lng: 32.544781,
  zoom: 15,
  embedUrl:
    'https://maps.google.com/maps?q=15.572544,32.544781&hl=en&z=15&output=embed',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=15.572544,32.544781',
};

// ============================================================================
// EDITABLE KPI PLACEHOLDERS ("Our Experience in Numbers")
// DEVELOPER NOTE: Paste verified audited numbers below once confirmed by Hajar
// and the engineering management team (e.g., '30+', '70+', '250,000', '12 MWp').
// ============================================================================
export const HAGER_KPIS: KpiMetric[] = [
  {
    id: 'years',
    value: 'XX+',
    label: {
      en: 'Years of Experience',
      ar: 'سنوات من الخبرة الهندسية',
    },
    detail: {
      en: 'Established in 1995 across East & North Africa',
      ar: 'تأسست عام 1995 في السودان والمنطقة',
    },
  },
  {
    id: 'projects',
    value: 'XXX+',
    label: {
      en: 'Projects Delivered',
      ar: 'مشروعاً منجزاً',
    },
    detail: {
      en: 'Municipal, humanitarian, and industrial plants',
      ar: 'محطات مدنية وإنسانية وصناعية',
    },
  },
  {
    id: 'capacity',
    value: 'XX,XXX',
    label: {
      en: 'm³/day Water Treatment Capacity',
      ar: 'م³/يوم سعة معالجة المياه',
    },
    detail: {
      en: 'Scalable systems from 300 to 30,000 m³/day',
      ar: 'أنظمة مرنة من 300 إلى 30,000 م³/يوم',
    },
  },
  {
    id: 'solar',
    value: 'XX MWp',
    label: {
      en: 'Solar Capacity Installed',
      ar: 'ميجاوات ذروة طاقة شمسية',
    },
    detail: {
      en: 'Off-grid PV pumping & hybrid clean energy',
      ar: 'أنظمة ضخ بالطاقة الشمسية خارج الشبكة',
    },
  },
];

// ============================================================================
// EDITABLE FOUNDER / CHAIRMAN'S MESSAGE
// Swap in Hajar's / Chairman Alhadi Adam's final approved text below.
// ============================================================================
export const FOUNDER_MESSAGE = {
  author: {
    en: 'Alhadi Adam',
    ar: 'الهادي آدم',
  },
  title: {
    en: 'Chairman & Founder, Hager Engineering Co. Ltd.',
    ar: 'رئيس مجلس الإدارة والمؤسس، شركة هاجر للأعمال الهندسية',
  },
  motto: {
    en: '“Water is Life, but safe water means a better life.”',
    ar: '«الماء هو الحياة، ولكن الماء الآمن يعني حياةً أفضل.»',
  },
  body: {
    en: 'Since establishing Hager Engineering in 1995, our mission has been guided by a simple conviction: water is life, but safe, reliable water means a better life for every community and industry we serve. Over three decades across Sudan and the region, our engineers have combined durable modular water treatment technology with clean solar energy to solve complex water challenges—even in the most demanding off-grid environments. As we look toward 2030, we remain deeply committed to partnering with humanitarian organizations, public utilities, and industrial leaders to build resilient infrastructure that sustains communities for generations.',
    ar: 'منذ تأسيس شركة هاجر للأعمال الهندسية عام 1995، استرشدت رسالتنا بقناعة راسخة: الماء هو الحياة، ولكن الماء الآمن والموثوق يعني حياة أفضل لكل مجتمع ومؤسسة صناعية نخدمها. على مدار ثلاثة عقود في السودان والإقليم، جمع مهندسونا بين تقنيات محطات معالجة المياه المدمجة المتينة والطاقة الشمسية النظيفة لحل أعقد تحديات المياه حتى في أصعب البيئات خارج الشبكة. ومع تطلعنا نحو رؤية 2030، نواصل التزامنا العميق بالشراكة مع المنظمات الإنسانية وهيئات المياه الحكومية وقادة الصناعة لبناء بنية تحتية مستدامة تخدم الأجيال القادمة.',
  },
};

// ============================================================================
// EDITABLE LEADERSHIP & TEAM DIRECTORY
// Add bio text (en / ar) and photoUrl for each member when ready.
// ============================================================================
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'alhadi-adam',
    name: { en: 'Alhadi Adam', ar: 'الهادي آدم' },
    role: { en: 'Chairman', ar: 'رئيس مجلس الإدارة' },
    department: { en: 'Executive Board', ar: 'مجلس الإدارة' },
    photoUrl: HAGER_MEDIA.alhadiPortrait,
    bio: null,
    office: { en: 'Khartoum HQ', ar: 'المقر الرئيسي - الخرطوم' },
    isFeatured: false,
  },
  {
    id: 'mahmoud',
    name: { en: 'Mahmoud Alhadi', ar: 'محمود الهادي' },
    role: { en: 'Managing Director', ar: 'المدير العام' },
    department: { en: 'Executive Leadership', ar: 'الإدارة التنفيذية' },
    photoUrl: HAGER_MEDIA.mahmoudPortrait,
    bio: null,
    office: { en: 'Khartoum / Regional', ar: 'الخرطوم / الإقليمي' },
    isFeatured: false,
  },
  {
    id: 'elhussaein-alhadi',
    name: { en: 'Elhussaein Alhadi', ar: 'الحسين الهادي' },
    role: { en: 'Project Manager', ar: 'مدير المشاريع' },
    department: { en: 'Project Delivery', ar: 'إدارة وتنفيذ المشاريع' },
    photoUrl: HAGER_MEDIA.elHussienPortrait,
    bio: null,
    office: { en: 'Regional Operations', ar: 'العمليات الإقليمية' },
    isFeatured: false,
  },
  {
    id: 'hajar',
    name: { en: 'Hajar (Hager)', ar: 'هاجر' },
    role: {
      en: 'Executive & Business Development',
      ar: 'الإدارة التنفيذية وتطوير الأعمال',
    },
    department: {
      en: 'Institutional Partnerships & Strategy',
      ar: 'الشراكات المؤسسية والاستراتيجية',
    },
    photoUrl: HAGER_MEDIA.hajarPortrait,
    bio: {
      en: 'Executive leadership and international partnership profile for Hager Engineering Co. Ltd. (AQUA SUDAN). Ready for your finalized bilingual executive biography, international donor relations portfolio, and institutional credentials.',
      ar: 'الملف التنفيذي لتطوير الأعمال والشراكات الدولية في شركة هاجر للأعمال الهندسية (أكوا السودان). المساحة مهيأة لإضافة السيرة الذاتية التنفيذية المعتمدة باللغتين العربية والإنجليزية.',
    },
    office: { en: 'Khartoum / Doha', ar: 'الخرطوم / الدوحة' },
    isFeatured: true,
  },
  {
    id: 'salha',
    name: { en: 'Salha', ar: 'صالحة' },
    role: { en: 'Engineering & Operations', ar: 'الهندسة والعمليات' },
    department: { en: 'Operations Engineering', ar: 'هندسة العمليات' },
    bio: null,
    office: { en: 'Khartoum HQ', ar: 'المقر الرئيسي - الخرطوم' },
    isFeatured: false,
  },
  {
    id: 'mohamed-ibrahim',
    name: { en: 'Mohamed Ibrahim', ar: 'محمد إبراهيم' },
    role: {
      en: 'Engineering & Technical Systems',
      ar: 'الهندسة والأنظمة التقنية',
    },
    department: { en: 'Technical Systems', ar: 'الأنظمة الهندسية والتقنية' },
    bio: null,
    office: { en: 'Field Engineering', ar: 'الهندسة الميدانية' },
    isFeatured: false,
  },
  {
    id: 'al-badri',
    name: { en: 'Al-Badri', ar: 'البدري' },
    role: {
      en: 'Senior Engineering Advisor',
      ar: 'المستشار الهندسي الأول',
    },
    department: { en: 'Technical Advisory', ar: 'الاستشارات الهندسية' },
    bio: null,
    office: { en: 'Technical Board', ar: 'المجلس الهندسي' },
    isFeatured: false,
  },
];

// ============================================================================
// INTEGRATED ENGINEERING SERVICES
// ============================================================================
export const SERVICES: ServiceItem[] = [
  {
    id: 'drinking-water',
    number: '01',
    title: {
      en: 'Drinking Water Treatment Plants (AQUA SUDAN Series)',
      ar: 'محطات معالجة مياه الشرب (سلسلة أكوا السودان)',
    },
    subtitle: {
      en: 'Compact 8mm high-pressure steel plants & full civil waterworks',
      ar: 'محطات مدمجة من الفولاذ عالي الضغط (8 ملم) وأعمال مدنية متكاملة',
    },
    summary: {
      en: 'Engineered modular compact water treatment plants and conventional civil works scaled from 300 to 30,000 m³/day for river, surface, and groundwater—engineered for rapid deployment and long-term municipal or industrial reliability.',
      ar: 'تصميم وتصنيع وتركيب محطات معالجة المياه المدمجة والأعمال المدنية بقدرات تتراوح من 300 إلى 30,000 م³/يوم لمعالجة المياه السطحية والجوفية بكفاءة عالية وعمر تشغيلي طويل.',
    },
    image: HAGER_MEDIA.compactWtpImage,
    imageAlt: 'AQUA SUDAN compact modular steel water treatment plant',
    capacityTag: {
      en: '300 – 30,000 m³/day',
      ar: '300 – 30,000 م³/يوم',
    },
    technicalHighlights: {
      en: [
        'Coagulation, flocculation & lamella/clarifier sedimentation',
        'Rapid sand filtration & automated backwash cycles',
        'Precision chlorination, fluoridation & corrosion control',
        'Aeration for taste/odour & Iron, Manganese, Arsenic & Fluoride removal',
      ],
      ar: [
        'التخثير والتلبد وأحواض الترسيب عالية الكفاءة',
        'المرشحات الرملية السريعة ونظام الغسل العكسي الفعال',
        'التعقيم بالكلور والفلورة والتحكم في التآكل',
        'التهوية وإزالة الحديد والمنجنيز والزرنيخ والفلورايد',
      ],
    },
    deliverables: {
      en: [
        'Fabricated from 8mm high-pressure structural steel',
        'Smart raw water intake & pontoon pumping stations',
        'Full scalability for municipal & industrial expansion',
      ],
      ar: [
        'مصنعة من الفولاذ عالي الضغط بسماكة 8 ملم',
        'مآخذ مياه ذكية ومحطات ضخ عائمة (بونتون)',
        'قابلية التوسع والتعديل لزيادة السعة الإنتاجية',
      ],
    },
  },
  {
    id: 'wastewater',
    number: '02',
    title: {
      en: 'Wastewater & Industrial Effluent Treatment',
      ar: 'معالجة مياه الصرف الصحي والمخلفات الصناعية',
    },
    subtitle: {
      en: 'WHO-compliant biological, chemical & closed-loop recycling',
      ar: 'معالجة فيزيائية وكيميائية وبيولوجية مطابقة لمواصفات الصحة العالمية',
    },
    summary: {
      en: 'Complete effluent treatment plants integrating physical, chemical, and biological stages to meet World Health Organization (WHO) standards for safe discharge, recreational irrigation, and closed-loop industrial water reuse.',
      ar: 'تصميم وتشغيل محطات معالجة مياه الصرف الصحي والصناعي وفق إرشادات منظمة الصحة العالمية (WHO) لإعادة الاستخدام في الري أو تدوير المياه في الحلقات الصناعية.',
    },
    image: HAGER_MEDIA.wastewaterImage,
    imageAlt: 'Industrial wastewater and biological effluent treatment plant',
    capacityTag: {
      en: 'WHO Guideline Compliant',
      ar: 'مطابق لمواصفات WHO',
    },
    technicalHighlights: {
      en: [
        'Coarse & fine bar screening for sludge and suspended solids',
        'Quiescent settling basins separating heavy and light solids',
        'Biological treatment of suspended & dissolved organic matter',
        'Tertiary polishing for agricultural & recreational irrigation',
      ],
      ar: [
        'فصل الحمأة والمواد الصلبة العالقة عبر المصافي الميكانيكية',
        'أحواض الترسيب الهادئة لفصل المواد الثقيلة والخفيفة',
        'المعالجة البيولوجية والكيميائية للمواد العضوية المذابة',
        'المعالجة الثلاثية لإعادة الاستخدام في الري والزراعة',
      ],
    },
    deliverables: {
      en: [
        'Closed-loop factory water recycling & demineralization',
        'Reduced process retention time & energy conservation',
        'Turnkey electro-mechanical & civil commissioning',
      ],
      ar: [
        'إعادة تدوير المياه الصناعية وإزالة المعادن الذائبة',
        'تقليل زمن المكث وترشيد استهلاك الطاقة',
        'تسليم متكامل للأعمال المدنية والكهروميكانيكية',
      ],
    },
  },
  {
    id: 'solar-pumping',
    number: '03',
    title: {
      en: 'Solar Energy & Off-Grid Water Pumping',
      ar: 'الطاقة الشمسية وأنظمة الضخ خارج الشبكة',
    },
    subtitle: {
      en: 'High-efficiency PV submersible pumping & hybrid clean energy',
      ar: 'مضخات غاطسة بالطاقة الشمسية وأنظمة هجينة منخفضة الانبعاثات',
    },
    summary: {
      en: 'Partnering with leading solar technology providers to deliver off-grid solar PV submersible pumping systems for rural water yards, schools, agriculture, and remote industrial sites—slashing diesel operating costs.',
      ar: 'تعاون مع أفضل مزودي تكنولوجيا الطاقة الشمسية لتنفيذ أنظمة ضخ غاطسة تعمل بالطاقة الشمسية للقرى والمدارس والزراعة والمواقع النائية لتقليل تكاليف التشغيل.',
    },
    image: HAGER_MEDIA.solarPumpingImage,
    imageAlt: 'Off-grid solar PV array powering rural water pumping station',
    capacityTag: {
      en: 'Solar Energy Systems',
      ar: 'أنظمة الطاقة الشمسية',
    },
    isSolar: true,
    technicalHighlights: {
      en: [
        'Solar PV array sizing for deep borehole & surface pumping',
        'High-efficiency DC/AC submersible pump & MPPT controllers',
        'Hybrid low-emission diesel generator synchronization',
        'Ionized & lithium battery energy storage for 24/7 operation',
      ],
      ar: [
        'تصميم حقول الألواح الشمسية لضخ الآبار العميقة والمياه السطحية',
        'مضخات غاطسة عالية الكفاءة مع وحدات تحكم ذكية',
        'أنظمة هجينة بمولدات ديزل حديثة صديقة للبيئة',
        'تخزين الطاقة ببطاريات الليثيوم للتشغيل المستمر',
      ],
    },
    deliverables: {
      en: [
        'Zero fuel logistics dependency for humanitarian camps & schools',
        'Significant OPEX reduction across rural water yards',
        'Galvanized anti-theft mounting & surge protection',
      ],
      ar: [
        'استقلالية تامة عن الوقود للمدارس والمجتمعات النائية',
        'خفض كبير في تكاليف التشغيل والصيانة السنوية',
        'هياكل تثبيت مجلفنة وحماية كهربائية متكاملة',
      ],
    },
  },
  {
    id: 'storage-civil',
    number: '04',
    title: {
      en: 'Water Storage Tanks, Pipelines & Civil Works',
      ar: 'خزانات المياه وخطوط الأنابيب والأعمال المدنية',
    },
    subtitle: {
      en: 'GST, UST, EST steel/concrete reservoirs & transmission networks',
      ar: 'خزانات سطحية وأرضية ومرتفعة وشبكات نقل وتوزيع المياه',
    },
    summary: {
      en: 'Complete structural and hydraulic infrastructure including Ground Surface Tanks (GST), waterproof Underground Reinforced Concrete Tanks (UST), Elevated Steel Tanks (EST), bulk transmission lines, and site compounds.',
      ar: 'تنفيذ خزانات المياه السطحية (GST) والخزانات الأرضية الخرسانية المعزولة (UST) والخزانات المرتفعة الفولاذية (EST) وخطوط النقل والمباني الإدارية.',
    },
    image: HAGER_MEDIA.storageCivilImage,
    imageAlt: 'Elevated stainless steel water tower and reinforced concrete reservoir',
    capacityTag: {
      en: 'Turnkey Civil & Pipelines',
      ar: 'أعمال مدنية وخطوط نقل',
    },
    technicalHighlights: {
      en: [
        'Surface Storage Tanks (GST) with integrated wash & drain systems',
        'Underground Reinforced Concrete Tanks (UST) with anti-rust coating',
        'Elevated Steel Storage Tanks (EST) with cylindrical stair access',
        'Bulk transmission & municipal distribution pipeline networks',
      ],
      ar: [
        'خزانات سطحية (GST) مزودة بنظام غسيل وتصريف متكامل',
        'خزانات خرسانية أرضية (UST) بعوازل ومواد مانعة للصدأ',
        'خزانات مرتفعة (EST) من الفولاذ الكربوني/المقاوم للصدأ مع درج أسطواني',
        'خطوط نقل المياه الرئيسية وشبكات التوزيع الحضرية والريفية',
      ],
    },
    deliverables: {
      en: [
        'Reinforced concrete plant slabs & drainage channels',
        'Administrative & laboratory buildings, guard stations & fencing',
        'Electrical switchboards, gauges, cabling & site lighting',
      ],
      ar: [
        'القواعد الخرسانية المسلحة للمحطات وقنوات التصريف',
        'مباني الإدارة والمعمل وغرف الحراسة والتسوير الكامل',
        'لوحات كهربائية وعدادات وكابلات وإنارة متكاملة',
      ],
    },
  },
  {
    id: 'drilling-labs',
    number: '05',
    title: {
      en: 'Groundwater Drilling, Water Quality Labs & O&M Training',
      ar: 'حفر الآبار الجوفية ومختبرات الجودة والتدريب',
    },
    subtitle: {
      en: 'Hydrogeological surveys, lab instrumentation, chemicals & operator training',
      ar: 'مسوحات جيوفيزيائية، معدات مخبرية، مواد كيميائية وتدريب المشغلين',
    },
    summary: {
      en: 'End-to-end groundwater extraction and long-term plant sustainability: aquifer composition surveys, borehole drilling, on-site testing laboratories, continuous chemical supply, and hands-on operator capacity building.',
      ar: 'حلول متكاملة من المسح الهيدروجيولوجي وحفر الآبار وحتى تجهيز مختبرات فحص المياه وتوريد المواد الكيميائية وتدريب الكوادر المحلية على التشغيل والصيانة.',
    },
    image: HAGER_MEDIA.heroImage,
    imageAlt: 'Water quality laboratory monitoring and borehole engineering plant',
    capacityTag: {
      en: 'End-to-End Lifecycle',
      ar: 'دعم تشغيلي متكامل',
    },
    technicalHighlights: {
      en: [
        'Hydrogeological surveys for confined & unconfined aquifers',
        'Plume remediation & heavy metal removal (Fe, Mn, Zn, Pb, Ba)',
        'On-site laboratory kits: Turbidity Meter, Chlorine Colorimeter & Conductivity Meter',
        'Supply of certified treatment consumables: PAC, Chlorine & Alum',
      ],
      ar: [
        'دراسات هيدروجيولوجية لتحديد مواقع وتكوين المياه الجوفية',
        'معالجة التلوث وإزالة المعادن (الحديد، المنجنيز، الرصاص، الزنك)',
        'تجهيز المختبرات بأجهزة قياس العكارة والكلور والتوصيل الكهربائي',
        'توريد المواد الكيميائية المستهلكة (PAC، الكلور، الشبة)',
      ],
    },
    deliverables: {
      en: [
        'Chemical containment & safety storage structures',
        'Structured staff training on water quality & duty-cycle maintenance',
        'Hydraulic restructuring & capacity expansion consultancy',
      ],
      ar: [
        'مخازن آمنة ومطابقة للمواد الكيميائية',
        'برامج تدريبية مستمرة للكوادر على التشغيل والسلامة وفحص الجودة',
        'استشارات هيدروليكية لإعادة الهيكلة وزيادة السعة الإنتاجية',
      ],
    },
  },
];

// ============================================================================
// 4-PHASE PROJECT EXECUTION MODEL & QUALITY WARRANTIES
// ============================================================================
export const EXECUTION_PHASES: ExecutionPhase[] = [
  {
    step: '01',
    title: {
      en: 'Audited Assessment',
      ar: 'التقييم المدقق والتحليل الفني',
    },
    summary: {
      en: 'Source water laboratory profiling, land surveying, and structural reliability diagnostics.',
      ar: 'فحص مصدر المياه ونوعيتها، مسح الموقع الجيولوجي، والتشخيص الهندسي الميداني.',
    },
    points: {
      en: [
        'Auditing raw water purity & daily demand curves',
        'Topographical & geological land surveying',
        'Reliability diagnostics & capacity fluctuation modeling',
      ],
      ar: [
        'فحص مصدر المياه ونوعيتها ومطابقة الاحتياج اليومي',
        'مسح الأراضي والدراسة الجيولوجية للموقع',
        'وضع خطط مرنة لتقلبات المصدر وضمان الموثوقية',
      ],
    },
  },
  {
    step: '02',
    title: {
      en: 'Preparation & Value Control',
      ar: 'الإعداد والتحكم في القيمة والمخاطر',
    },
    summary: {
      en: 'Master implementation scheduling, international/local procurement, and QA inspection.',
      ar: 'إعداد الجدول الزمني، توريد المعدات من موردين معتمدين، وفحص الجودة المسبق.',
    },
    points: {
      en: [
        'Master implementation schedule with engineering consultancy',
        'Procurement from certified local & international vendors',
        'Procedural QA inspection & accelerated route logistics',
      ],
      ar: [
        'إعداد جدول زمني شامل لجميع مراحل التنفيذ',
        'توريد المواد والمعدات وفق أعلى المواصفات العالمية',
        'التفتيش الإجرائي وتخطيط المسارات لتسريع التسليم',
      ],
    },
  },
  {
    step: '03',
    title: {
      en: 'Rapid Manufacturing & Execution',
      ar: 'التصنيع السريع والتنفيذ الميداني',
    },
    summary: {
      en: 'Precision chemical dosing math, rapid plant fabrication, and heavy mobilization to site.',
      ar: 'الحسابات الكيميائية الدقيقة، التصنيع السريع بالورش، ونقل الكوادر والمعدات للموقع.',
    },
    points: {
      en: [
        'Precision chemical dosing & hydraulic conversion math',
        'Prompt steel fabrication per exact client capacity specs',
        'Turnkey mobilization, erection & electro-mechanical tie-in',
      ],
      ar: [
        'الحسابات الكيميائية الدقيقة ومعايير التحويل',
        'التصنيع السريع وفق سعة المحطة والمواصفات المطلوبة',
        'نقل المعدات والكوادر والتركيب والتشغيل التجريبي',
      ],
    },
  },
  {
    step: '04',
    title: {
      en: 'Delivery & Shared O&M Training',
      ar: 'التسليم والتدريب المشترك على التشغيل',
    },
    summary: {
      en: 'Joint commissioning, periodic output auditing, and local operator empowerment.',
      ar: 'المسؤولية المشتركة في التشغيل والصيانة، الفحص الدوري، وتدريب الكوادر المحلية.',
    },
    points: {
      en: [
        'Shared responsibility during commissioning & warranty period',
        'Periodic water quality & production output audits',
        'Hands-on training for local technicians & community stewards',
      ],
      ar: [
        'المسؤولية المشتركة في التشغيل والصيانة الأولية',
        'الفحص الدوري ومتابعة إنتاجية وجودة المياه',
        'تعاون وتدريب الفنيين المحليين لضمان الإشراف الأمثل',
      ],
    },
  },
];

export const WARRANTY_GUARANTEES = [
  {
    en: 'Manufacturing Warranty',
    ar: 'ضمان ضد عيوب التصنيع',
    detail: {
      en: 'Full structural guarantee on 8mm steel compact units and pressure vessels.',
      ar: 'ضمان هيكلي شامل لوحدات الفولاذ عالي الضغط (8 ملم).',
    },
  },
  {
    en: 'Electrical & Control Systems',
    ar: 'الأنظمة والتوصيلات الكهربائية',
    detail: {
      en: 'Certified panels, pump starters, solar inverters, and protection relays.',
      ar: 'لوحات تحكم معتمدة وتوصيلات ومحولات شمسية محمية.',
    },
  },
  {
    en: 'Civil Works & Reservoirs',
    ar: 'الأعمال المدنية والخزانات',
    detail: {
      en: 'Reinforced concrete foundations, drainage channels, and structural waterproofing.',
      ar: 'قواعد خرسانية مسلحة وقنوات صرف وعزل مائي معتمد.',
    },
  },
  {
    en: 'Anti-Rust & Corrosion Shield',
    ar: 'الحماية من الصدأ والتآكل',
    detail: {
      en: 'Industrial multi-coat epoxy & anti-corrosion liners for long asset life.',
      ar: 'طلاءات إيبوكسي صناعية متعددة الطبقات مقاومة للصدأ والتآكل.',
    },
  },
];

// ============================================================================
// ALL 12 VERIFIED PROJECTS
// ============================================================================
export const PROJECTS: ProjectItem[] = [
  {
    id: 'berber-new-halfa',
    title: {
      en: 'Berber & New Halfa Urban Water Infrastructure',
      ar: 'البنية التحتية لمياه الشرب - بربر وحلفا الجديدة',
    },
    category: 'Rehabilitation',
    location: { en: 'River Nile & Kassala States, Sudan', ar: 'ولايتا نهر النيل وكسلا، السودان' },
    client: 'UNICEF',
    year: 'Ongoing',
    duration: { en: 'Multi-phase contract', ar: 'عقد متعدد المراحل' },
    achievement: {
      en: 'Construction & rehabilitation of WTPs and water networks',
      ar: 'إنشاء وإعادة تأهيل محطات المعالجة وشبكات المياه',
    },
    image: HAGER_MEDIA.storageCivilImage,
    imageAlt: 'Urban water treatment plant and pipeline network rehabilitation',
    overview: {
      en: 'Comprehensive humanitarian urban water infrastructure program executed in partnership with UNICEF to restore and expand potable water access across Berber and New Halfa municipal zones.',
      ar: 'برنامج متكامل للبنية التحتية لمياه الشرب الحضرية بالشراكة مع اليونيسف لإعادة تأهيل وتوسيع محطات المعالجة وشبكات المياه في بربر وحلفا الجديدة.',
    },
    scopeOfWork: {
      en: 'Civil rehabilitation, electromechanical upgrades of water treatment plants, bulk transmission pipelines, and distribution network restoration.',
      ar: 'الأعمال المدنية، تحديث المعدات الكهروميكانيكية لمحطات المياه، وإعادة تأهيل خطوط النقل وشبكات التوزيع.',
    },
  },
  {
    id: 'red-sea-solar-schools',
    title: {
      en: 'Solar Water Supply Systems – Red Sea State',
      ar: 'أنظمة إمداد المياه بالطاقة الشمسية – ولاية البحر الأحمر',
    },
    category: 'Solar Energy',
    location: { en: 'Red Sea State, Sudan', ar: 'ولاية البحر الأحمر، السودان' },
    client: 'UNICEF',
    year: 'Completed',
    duration: { en: 'Turnkey deployment', ar: 'تنفيذ وتسليم متكامل' },
    achievement: {
      en: '16 solar water supply systems for schools',
      ar: '16 نظام إمداد مياه بالطاقة الشمسية للمدارس',
    },
    image: HAGER_MEDIA.solarPumpingImage,
    imageAlt: 'Solar PV water supply installation for Red Sea State schools',
    overview: {
      en: 'Off-grid clean-energy water program delivering sixteen independent solar-powered borehole pumping and storage systems across rural schools in Red Sea State.',
      ar: 'مشروع إمداد مائي بالطاقة النظيفة خارج الشبكة لتشغيل 16 نظام ضخ وتخزين مياه بالطاقة الشمسية للمدارس في ولاية البحر الأحمر.',
    },
    scopeOfWork: {
      en: 'Solar PV arrays, high-efficiency submersible pumps, elevated storage tanks, school tap stands, and local maintenance training.',
      ar: 'توريد وتركيب الألواح الشمسية والمضخات الغاطسة والخزانات المرتفعة ونقاط الشرب المدرسية مع تدريب المشغلين.',
    },
  },
  {
    id: 'al-salha-wtp',
    title: {
      en: 'Al-Salha Water Treatment Plant',
      ar: 'محطة معالجة مياه الصالحة',
    },
    category: 'Water Treatment',
    location: { en: 'Omdurman, Sudan', ar: 'أم درمان، السودان' },
    client: 'Khartoum Water Corporation',
    year: '2011',
    duration: { en: '5 months', ar: '5 أشهر' },
    achievement: {
      en: '15,000 m³/day',
      ar: '15,000 م³/يوم',
    },
    capacityM3PerDay: 15000,
    image: HAGER_MEDIA.compactWtpImage,
    imageAlt: 'Al-Salha 15,000 m3/day water treatment plant in Omdurman',
    overview: {
      en: 'Hager supplied and constructed an Aqua Master water treatment plant with a daily treatment capacity of 15,000 cubic meters to meet the water supply needs of Al-Salha residents.',
      ar: 'قامت شركة هاجر بتوريد وإنشاء محطة معالجة مياه من طراز أكوا ماستر بسعة إنتاجية يومية تبلغ 15,000 متر مكعب لتلبية احتياجات سكان منطقة الصالحة.',
    },
    scopeOfWork: {
      en: 'Supply and construction of the water treatment plant, including associated equipment, accessories, and treatment chemicals.',
      ar: 'توريد وإنشاء محطة معالجة المياه بالكامل شاملة كافة المعدات والملحقات والمواد الكيميائية للمعالجة.',
    },
  },
  {
    id: 'white-nile-sugar-wtp',
    title: {
      en: 'White Nile Sugar Factory Water Treatment Plant',
      ar: 'محطة مياه مصنع سكر النيل الأبيض',
    },
    category: 'Water Treatment',
    location: { en: 'White Nile State, Sudan', ar: 'ولاية النيل الأبيض، السودان' },
    client: 'White Nile Sugar Company',
    year: '2009–2010',
    duration: { en: 'Turnkey industrial contract', ar: 'عقد صناعي متكامل' },
    achievement: {
      en: '15,000 m³/day',
      ar: '15,000 م³/يوم',
    },
    capacityM3PerDay: 15000,
    image: HAGER_MEDIA.heroImage,
    imageAlt: 'White Nile Sugar Factory high-capacity industrial water plant',
    overview: {
      en: 'High-capacity industrial and potable water treatment facility engineered to sustain continuous agro-industrial processing and worker township water demands.',
      ar: 'محطة معالجة مياه عالية السعة صُممت لتلبية الاحتياجات الصناعية والخدمية المتواصلة لمصنع سكر النيل الأبيض والمدينة السكنية.',
    },
    scopeOfWork: {
      en: 'Engineering design, modular treatment trains, raw water intake pumping, chemical dosing systems, and commissioning.',
      ar: 'التصميم الهندسي وتصنيع وحدات المعالجة ومحطات السحب والضخ وأنظمة الجرعات الكيميائية والتشغيل.',
    },
  },
  {
    id: 'al-shwak-wtp',
    title: {
      en: 'Al-Shwak Water Treatment Plant',
      ar: 'محطة معالجة مياه الشوك',
    },
    category: 'Water Treatment',
    location: { en: 'Gadarif State, Sudan', ar: 'ولاية القضارف، السودان' },
    client: 'Gadarif Water Corporation',
    year: '2009–2010',
    duration: { en: 'Completed on schedule', ar: 'منجز وفق الجدول الزمني' },
    achievement: {
      en: '8,000 m³/day',
      ar: '8,000 م³/يوم',
    },
    capacityM3PerDay: 8000,
    image: HAGER_MEDIA.compactWtpImage,
    imageAlt: 'Al-Shwak Water Treatment Plant in Gadarif State',
    overview: {
      en: 'Municipal surface water treatment plant constructed for Gadarif Water Corporation to deliver reliable potable water to Al-Shwak and surrounding districts.',
      ar: 'محطة معالجة مياه سطحية أنشئت لصالح هيئة مياه ولاية القضارف لتوفير مياه شرب نقية ومستدامة لمدينة الشوك والمناطق المجاورة.',
    },
    scopeOfWork: {
      en: 'Supply, fabrication, civil installation, filtration and chlorination systems, and operator handover training.',
      ar: 'التوريد والتصنيع والأعمال المدنية ومنظومات الترشيح والتعقيم وتدريب كوادر التشغيل.',
    },
  },
  {
    id: 'sagadi-wtp',
    title: {
      en: 'Sagadi Water Treatment Plant',
      ar: 'محطة معالجة مياه سقدي',
    },
    category: 'Water Treatment',
    location: { en: 'White Nile State, Sudan', ar: 'ولاية النيل الأبيض، السودان' },
    client: 'Qatar Charity',
    year: '2014–2015',
    duration: { en: 'Turnkey humanitarian build', ar: 'تنفيذ إنساني متكامل' },
    achievement: {
      en: '3,000 m³/day',
      ar: '3,000 م³/يوم',
    },
    capacityM3PerDay: 3000,
    image: HAGER_MEDIA.compactWtpImage,
    imageAlt: 'Sagadi Water Treatment Plant built with Qatar Charity',
    overview: {
      en: 'Community potable water plant delivered in partnership with Qatar Charity, supplying clean treated river water to rural communities across White Nile State.',
      ar: 'محطة مياه شرب مجتمعية نُفذت بالشراكة مع قطر الخيرية لتوفير مياه نهرية معالجة وآمنة للمجتمعات المحلية بولاية النيل الأبيض.',
    },
    scopeOfWork: {
      en: 'Compact 8mm steel water treatment units, elevated storage towers, chemical house, perimeter fencing, and commissioning.',
      ar: 'وحدات معالجة مدمجة من الفولاذ (8 ملم) وأبراج تخزين مرتفعة ومبنى الكيماويات والتسوير والتشغيل.',
    },
  },
  {
    id: 'kenana-sugar-wtp',
    title: {
      en: 'Kenana Sugar Project Water Plant',
      ar: 'محطة مياه مشروع سكر كنانة',
    },
    category: 'Water Treatment',
    location: { en: 'White Nile State, Sudan', ar: 'ولاية النيل الأبيض، السودان' },
    client: 'Kenana Ethanol Factory',
    year: '2008–2009',
    duration: { en: 'Turnkey industrial delivery', ar: 'تسليم صناعي متكامل' },
    achievement: {
      en: '3,000 m³/day',
      ar: '3,000 م³/يوم',
    },
    capacityM3PerDay: 3000,
    image: HAGER_MEDIA.wastewaterImage,
    imageAlt: 'Kenana Ethanol Factory water treatment installation',
    overview: {
      en: 'Process and utility water treatment plant engineered for Kenana Ethanol Factory, ensuring stable water purity for continuous industrial operations.',
      ar: 'محطة معالجة مياه للمنشآت الصناعية بمصنع إيثانول كنانة لضمان جودة واستمرارية إمدادات المياه للعمليات الإنتاجية.',
    },
    scopeOfWork: {
      en: 'Clarification, rapid sand filtration, chemical treatment skids, piping manifolds, and commissioning.',
      ar: 'أنظمة الترويق والترشيح السريع ووحدات المعالجة الكيميائية وخطوط الربط والتشغيل.',
    },
  },
  {
    id: 'dar-mali-wtp',
    title: {
      en: 'Dar Mali Water Treatment Plant',
      ar: 'محطة معالجة مياه دار مالي',
    },
    category: 'Water Treatment',
    location: { en: 'River Nile State, Sudan', ar: 'ولاية نهر النيل، السودان' },
    client: 'Qatar Charity',
    year: '2017',
    duration: { en: 'Completed 2017', ar: 'منجز 2017' },
    achievement: {
      en: '2,800 m³/day',
      ar: '2,800 م³/يوم',
    },
    capacityM3PerDay: 2800,
    image: HAGER_MEDIA.storageCivilImage,
    imageAlt: 'Dar Mali Water Treatment Plant and elevated tank',
    overview: {
      en: 'Turnkey community water treatment plant and elevated storage complex delivered for Qatar Charity to provide safe drinking water in Dar Mali.',
      ar: 'محطة معالجة مياه متكاملة مع خزان مرتفع نُفذت لصالح قطر الخيرية لتأمين مياه الشرب النقية لأهالي دار مالي.',
    },
    scopeOfWork: {
      en: 'Intake pumping, compact treatment plant fabrication, elevated steel storage tank, civil building works, and local training.',
      ar: 'مضخات السحب وتصنيع المحطة المدمجة والخزان المرتفع والأعمال المدنية وتدريب المشغلين.',
    },
  },
  {
    id: 'berber-cement-wtp',
    title: {
      en: 'Berber Cement Factory (River Nile WTP)',
      ar: 'محطة مصنع أسمنت بربر (محطة نهر النيل)',
    },
    category: 'Water Treatment',
    location: { en: 'River Nile State, Sudan', ar: 'ولاية نهر النيل، السودان' },
    client: 'Berber Cement Company',
    year: '2019–2020',
    duration: { en: 'Turnkey plant delivery', ar: 'تسليم متكامل' },
    achievement: {
      en: '1,800 m³/day (Aqua-Sudan 180)',
      ar: '1,800 م³/يوم (أكوا السودان 180)',
    },
    capacityM3PerDay: 1800,
    image: HAGER_MEDIA.compactWtpImage,
    imageAlt: 'Aqua-Sudan 180 plant at Berber Cement Factory',
    overview: {
      en: 'Deployment of Hager’s proprietary Aqua-Sudan 180MS compact water treatment system supplying industrial cooling and potable water for Berber Cement Company.',
      ar: 'توريد وتركيب محطة أكوا السودان 180MS المدمجة لتزويد مصنع أسمنت بربر بالمياه المعالجة للعمليات الصناعية والشرب.',
    },
    scopeOfWork: {
      en: 'Aqua-Sudan 180MS modular steel unit fabrication, river intake, piping, instrumentation, and commissioning.',
      ar: 'تصنيع وحدة أكوا السودان 180MS الفولاذية ومأخذ النهر والأنابيب وأجهزة القياس والتشغيل.',
    },
  },
  {
    id: 'apapa-lagos-wtp',
    title: {
      en: 'Apapa Lagos Water Treatment Plant, Nigeria',
      ar: 'محطة معالجة مياه أبابا لاغوس، نيجيريا',
    },
    category: 'Water Treatment',
    location: { en: 'Lagos, Nigeria', ar: 'لاغوس، نيجيريا' },
    client: 'Dangote Sugar Refinery',
    year: '2001',
    duration: { en: 'International turnkey project', ar: 'مشروع دولي متكامل' },
    achievement: {
      en: '1,000 m³/day',
      ar: '1,000 م³/يوم',
    },
    capacityM3PerDay: 1000,
    image: HAGER_MEDIA.wastewaterImage,
    imageAlt: 'Apapa Lagos Water Treatment Plant for Dangote Sugar Refinery',
    overview: {
      en: 'Cross-border industrial water treatment deployment in West Africa engineered for Dangote Sugar Refinery at Apapa Port, Lagos.',
      ar: 'مشروع دولي لمعالجة المياه الصناعية في غرب أفريقيا لصالح مصفاة سكر دانغوتي في ميناء أبابا بمدينة لاغوس.',
    },
    scopeOfWork: {
      en: 'International logistics, plant fabrication, chemical clarification and filtration systems, and industrial commissioning.',
      ar: 'الشحن الدولي والتصنيع وتجهيز منظومات الترويق والترشيح الكيميائي والتشغيل الصناعي.',
    },
  },
  {
    id: 'white-nile-koica',
    title: {
      en: 'White Nile Community Water Projects',
      ar: 'مشاريع المياه المجتمعية في النيل الأبيض',
    },
    category: 'Water Supply',
    location: { en: 'White Nile State, Sudan', ar: 'ولاية النيل الأبيض، السودان' },
    client: 'KOICA / KAHP',
    year: '2018',
    duration: { en: 'Multi-site program', ar: 'برنامج متعدد المواقع' },
    achievement: {
      en: 'Three treatment plants and two water yards',
      ar: 'ثلاث محطات معالجة ومحطتا مياه (دونكي)',
    },
    image: HAGER_MEDIA.storageCivilImage,
    imageAlt: 'White Nile Community Water Plants for KOICA and KAHP',
    overview: {
      en: 'Multi-site rural water infrastructure program delivered for KOICA and KAHP, expanding clean drinking water access across underserved White Nile villages.',
      ar: 'برنامج متعدد المواقع نُفذ لصالح الوكالة الكورية للتعاون الدولي (KOICA) وشركائها لتوسيع إمدادات المياه النظيفة في قرى النيل الأبيض.',
    },
    scopeOfWork: {
      en: 'Construction of three modular water treatment plants and two fully equipped community water yards with storage and distribution points.',
      ar: 'إنشاء ثلاث محطات معالجة مياه مدمجة ومحطتي مياه متكاملتين مع خزانات ونقاط توزيع مجتمعية.',
    },
  },
  {
    id: 'alelafoun-rehab',
    title: {
      en: 'Water Yard Rehabilitation – Alelafoun',
      ar: 'إعادة تأهيل محطات المياه – العيلفون',
    },
    category: 'Rehabilitation',
    location: { en: 'Alelafoun, Khartoum State, Sudan', ar: 'العيلفون، ولاية الخرطوم، السودان' },
    client: 'BAPCO',
    year: 'Completed',
    duration: { en: '9-site rapid rehab', ar: 'تأهيل 9 مواقع' },
    achievement: {
      en: 'Rehabilitation of nine water yards',
      ar: 'إعادة تأهيل تسع محطات مياه',
    },
    image: HAGER_MEDIA.solarPumpingImage,
    imageAlt: 'Alelafoun water yard rehabilitation for BAPCO',
    overview: {
      en: 'Corporate social responsibility and community water restoration initiative with BAPCO to modernize nine rural borehole water yards in Alelafoun.',
      ar: 'مبادرة لتطوير البنية التحتية المائية بالتعاون مع شركة بابكو لإعادة تأهيل وتحديث تسع محطات مياه جوفية في منطقة العيلفون.',
    },
    scopeOfWork: {
      en: 'Pump replacement, electrical and civil rehabilitation, storage tank waterproofing, pipework renewal, and community handover.',
      ar: 'استبدال المضخات، التأهيل الكهربائي والمدني، عزل الخزانات، وتجديد شبكات الأنابيب والتسليم للمجتمع.',
    },
  },
];

// ============================================================================
// CATEGORIZED CLIENTS & INSTITUTIONAL PARTNERS
// ============================================================================
export const PARTNER_CATEGORIES: PartnerCategory[] = [
  {
    id: 'humanitarian',
    title: {
      en: 'UN & International Humanitarian Agencies',
      ar: 'وكالات الأمم المتحدة والمنظمات الإنسانية الدولية',
    },
    description: {
      en: 'Rapid-response potable water, school solar pumping, and WASH infrastructure across emergency and development programs.',
      ar: 'تنفيذ مشاريع المياه الصالحة للشرب والطاقة الشمسية للمدارس وبرامج الإصحاح البيئي وفق المعايير الدولية.',
    },
    partners: [
      { name: 'UNICEF', sectorTag: 'WASH & Schools' },
      { name: 'UNHCR', sectorTag: 'Humanitarian Water' },
      { name: 'WFP (World Food Programme)', sectorTag: 'Community Resilience' },
      { name: 'Qatar Charity', sectorTag: 'Rural & Urban WTPs' },
      { name: 'Qatar Red Crescent', sectorTag: 'Water Supply Relief' },
      { name: 'KOICA', sectorTag: 'Korea International Cooperation' },
      { name: 'ALIGHT', sectorTag: 'Community WASH' },
    ],
  },
  {
    id: 'government',
    title: {
      en: 'Government & Public Utilities',
      ar: 'الجهات الحكومية وهيئات المياه العامة',
    },
    description: {
      en: 'High-capacity municipal water treatment plants, bulk transmission lines, and utility network rehabilitations.',
      ar: 'محطات معالجة المياه الحضرية عالية السعة وخطوط النقل وإعادة تأهيل الشبكات العامة.',
    },
    partners: [
      { name: 'Khartoum Water Corporation', sectorTag: 'Municipal Utility' },
      { name: 'Gadarif Water Corporation', sectorTag: 'State Water Authority' },
      { name: 'KAHP', sectorTag: 'Rural Water Programs' },
      { name: 'Ministry of Energy & Mining (Sudan)', sectorTag: 'National Infrastructure' },
    ],
  },
  {
    id: 'industrial',
    title: {
      en: 'Industrial & Energy Leaders',
      ar: 'الشركات الصناعية وقطاع الطاقة',
    },
    description: {
      en: 'Process water, cooling water plants, and effluent recycling for major regional manufacturing and energy operators.',
      ar: 'معالجة المياه الصناعية ومياه التبريد وإعادة تدوير المخلفات السائلة لكبرى المصانع وشركات الطاقة.',
    },
    partners: [
      { name: 'Dangote Group (Nigeria)', sectorTag: 'Sugar Refining · West Africa' },
      { name: 'Kenana Sugar Company (KSC)', sectorTag: 'Agro-Industry & Ethanol' },
      { name: 'White Nile Sugar Company', sectorTag: '15,000 m³/day Plant' },
      { name: 'Berber Cement Company', sectorTag: 'Aqua-Sudan 180MS' },
      { name: 'BAPCO', sectorTag: 'Energy & CSR Water Yards' },
      { name: 'Taqat Trading & Business Solutions', sectorTag: 'Industrial Partner' },
      { name: 'KETS', sectorTag: 'Engineering & Trade' },
    ],
  },
];

// ============================================================================
// REGIONAL OFFICES & CONTACT CHANNELS
// ============================================================================
export const REGIONAL_OFFICES: OfficeLocation[] = [
  {
    id: 'sudan',
    country: { en: 'Sudan (Headquarters)', ar: 'السودان (المقر الرئيسي)' },
    city: { en: 'Khartoum', ar: 'الخرطوم' },
    role: {
      en: 'Engineering HQ, Fabrication & Operations',
      ar: 'المقر الهندسي، التصنيع والعمليات',
    },
    address: {
      en: 'Khartoum, Amarat, Street 33–35, Albaik Building, Apartment 4',
      ar: 'الخرطوم، العمارات، شارع 33–35، عمارة البيك، شقة رقم 4',
    },
  },
  {
    id: 'qatar',
    country: { en: 'Qatar Office', ar: 'مكتب قطر' },
    city: { en: 'Doha', ar: 'الدوحة' },
    role: {
      en: 'Gulf Institutional Relations & Donor Coordination',
      ar: 'العلاقات المؤسسية وتنسيق المانحين في الخليج',
    },
    address: {
      en: 'Doha, State of Qatar',
      ar: 'الدوحة، دولة قطر',
    },
  },
  {
    id: 'uganda',
    country: { en: 'Uganda Office', ar: 'مكتب أوغندا' },
    city: { en: 'Kampala', ar: 'كمبالا' },
    role: {
      en: 'East Africa Projects & Logistics Hub',
      ar: 'مركز مشاريع شرق أفريقيا واللوجستيات',
    },
    address: {
      en: 'Kampala, Republic of Uganda',
      ar: 'كمبالا، جمهورية أوغندا',
    },
  },
];

export const CONTACT_CHANNELS = {
  email: 'aquasudan.info@gmail.com',
  website: 'hager-aqua.com',
  phones: [
    { display: '+249 12 376 394', tel: '+24912376394', whatsapp: '24912376394' },
    { display: '+249 91 245 1251', tel: '+249912451251', whatsapp: '249912451251' },
  ],
};

// ============================================================================
// BILINGUAL UI COPY DICTIONARY
// ============================================================================
export const UI_COPY = {
  brandName: {
    en: 'HAGER ENGINEERING',
    ar: 'هاجر للهندسة',
  },
  nav: {
    about: { en: 'About Us', ar: 'من نحن' },
    services: { en: 'Services', ar: 'خدماتنا' },
    projects: { en: 'Projects', ar: 'مشاريعنا' },
    partners: { en: 'Clients & Partners', ar: 'عملاؤنا وشركاؤنا' },
    contact: { en: 'Contact Us', ar: 'تواصل معنا' },
    profileBtn: { en: '2026 Profile', ar: 'ملف 2026' },
    quoteBtn: { en: 'Request a Quote', ar: 'اطلب عرض سعر' },
  },
  hero: {
    eyebrow: {
      en: 'Delivering Clean Water. Harnessing Clean Energy',
      ar: 'توفير المياه النظيفة. تسخير الطاقة النظيفة',
    },
    headline: {
      en: 'Engineering Excellence in Water & Energy',
      ar: 'التميز الهندسي في حلول المياه والطاقة',
    },
    subheadline: {
      en: "Hager for Engineering Works delivers integrated engineering solutions in water treatment, wastewater management, pumping systems, and solar energy. With extensive technical expertise and project experience, we design and implement reliable, efficient, and sustainable infrastructure that meets our clients' evolving needs.",
      ar: 'تقدم شركة هاجر للأعمال الهندسية حلولاً هندسية متكاملة في معالجة المياه وإدارة مياه الصرف الصحي وأنظمة الضخ والطاقة الشمسية. وبفضل خبرتنا التقنية الواسعة وتجربتنا الميدانية، نصمم وننفذ بنية تحتية موثوقة وفعالة ومستدامة تلبي احتياجات عملائنا المتنامية.',
    },
    primaryCta: {
      en: 'Explore Our Projects',
      ar: 'استكشف مشاريعنا',
    },
    videoCta: {
      en: 'Play Corporate Film',
      ar: 'تشغيل الفيلم التعريفي',
    },
    profileLink: {
      en: 'Download 2026 Profile (PDF)',
      ar: 'تحميل ملف الشركة 2026 (PDF)',
    },
    videoBadge: {
      en: 'Watch Corporate Film — 2026 Presentation',
      ar: 'شاهد الفيلم التعريفي — عرض 2026',
    },
    theaterEnter: {
      en: 'Theater Mode',
      ar: 'وضع السينما',
    },
    theaterExit: {
      en: 'Exit Theater',
      ar: 'إغلاق التكبير',
    },
  },
  kpi: {
    title: {
      en: 'Our Experience in Numbers',
      ar: 'خبرتنا بالأرقام',
    },
    subtitle: {
      en: 'Three decades of turnkey hydraulic, treatment, and solar engineering across Africa and the Gulf.',
      ar: 'ثلاثة عقود من الهندسة الهيدروليكية ومعالجة المياه والطاقة الشمسية في أفريقيا والخليج.',
    },
  },
  about: {
    kicker: {
      en: 'Established 1995 · AQUA SUDAN Engineering',
      ar: 'تأسست عام 1995 · هندسة أكوا السودان',
    },
    title: {
      en: 'Built for Critical Water & Energy Infrastructure',
      ar: 'خبرة راسخة في البنية التحتية للمياه والطاقة',
    },
    visionTitle: {
      en: '2030 Strategic Vision',
      ar: 'الرؤية الاستراتيجية 2030',
    },
    profileTitle: {
      en: '2026 Corporate Profile',
      ar: 'ملف الشركة التعريفي 2026',
    },
    founderTitle: {
      en: "Founder & Chairman's Message",
      ar: 'كلمة المؤسس ورئيس مجلس الإدارة',
    },
    teamTitle: {
      en: 'Leadership & Engineering Team',
      ar: 'فريق القيادة والهندسة',
    },
    teamSubtitle: {
      en: 'Select any team member card to inspect their dedicated profile record.',
      ar: 'اضغط على أي عضو لعرض صفحة الملف الشخصي الخاصة به.',
    },
  },
  services: {
    kicker: {
      en: 'Integrated Engineering Capabilities',
      ar: 'القدرات الهندسية المتكاملة',
    },
    title: {
      en: 'Turnkey Water, Wastewater & Solar Systems',
      ar: 'أنظمة متكاملة للمياه والصرف الصحي والطاقة الشمسية',
    },
    phasesTitle: {
      en: '4-Phase Project Execution Model',
      ar: 'نموذج تنفيذ المشاريع من 4 مراحل',
    },
    warrantyTitle: {
      en: 'Quality Assurance & Engineering Warranties',
      ar: 'ضمانات الجودة والاعتماد الهندسي',
    },
  },
  projects: {
    title: {
      en: 'Our Projects',
      ar: 'مشاريعنا',
    },
    subtitle: {
      en: 'Delivering sustainable infrastructure across communities and industries.',
      ar: 'تنفيذ بنية تحتية مستدامة تخدم المجتمعات والقطاعات الصناعية.',
    },
  },
  estimator: {
    kicker: {
      en: 'Interactive Engineering Tool',
      ar: 'أداة التقدير الهندسي التفاعلية',
    },
    title: {
      en: 'Quick Project & Capacity Estimator',
      ar: 'مُقدِّر المشاريع والسعات الهندسية',
    },
    subtitle: {
      en: 'Scope an AQUA SUDAN treatment plant, solar water yard, or rehabilitation package and export the specification directly into your quote request.',
      ar: 'حدد متطلبات مشروعك للحصول على مواصفة هندسية مبدئية من سلسلة أكوا السودان وإرسالها مباشرة لطلب عرض السعر.',
    },
  },
  partners: {
    kicker: {
      en: 'Verified Institutional Ecosystem',
      ar: 'شركاء النجاح والجهات المانحة',
    },
    title: {
      en: 'Our Clients & Institutional Partners',
      ar: 'عملاؤنا وشركاؤنا المؤسسيون',
    },
  },
  contact: {
    kicker: {
      en: 'Global Offices & RFQ Portal',
      ar: 'المكاتب الإقليمية وبوابة طلب العروض',
    },
    title: {
      en: 'Start Your Engineering Inquiry',
      ar: 'ابدأ استفسارك الهندسي أو طلب التسعير',
    },
  },
};
