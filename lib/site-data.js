export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://joupangas.com';
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'Info@joupangas.ir';
export const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || '031-45836047-8';

// Product families and model names are transcribed from the public legacy website/catalogues.
// Availability and all engineering specifications must be approved by Joupan Gas before publication.
export const productFamilies = [
  {
    slug: 'industrial-burners',
    group: 'combustion',
    image: 'https://joupangas.com/wp-content/uploads/2022/06/slider3.png',
    imageAlt: { fa: 'مجموعه قطعات و سر مشعل صنعتی', en: 'Industrial burner head components' },
    code: 'IB SERIES',
    title: { fa: 'مشعل‌های صنعتی', en: 'Industrial burners' },
    description: {
      fa: 'راهکارهای احتراق برای کوره‌ها، خطوط حرارتی و فرایندهای صنعتی با شرایط کاری متنوع.',
      en: 'Combustion solutions for furnaces, thermal lines and industrial processes with varied operating requirements.',
    },
    models: ['IB-1600-GL', 'IB-870-GL-LN', 'IB-165-G', 'IB-125-G', 'IB-65-G', 'IB-600-G-HV', 'IB-700-G-FF'],
    detail: {
      fa: 'در آرشیو وب‌سایت، خانواده‌هایی مانند سرعت متوسط، سرعت بالا، شعله مسطح، کوره دوار، کوره هوفمن و مشعل‌های مورد استفاده در صنایع فولاد معرفی شده‌اند.',
      en: 'The legacy website lists medium- and high-velocity, flat-flame, rotary-kiln, Hoffman-kiln and steel-industry burner families.',
    },
  },
  {
    slug: 'boiler-burners',
    group: 'combustion',
    image: 'https://joupangas.com/wp-content/uploads/2022/06/Group-40@2xwpmonsterco-min.png',
    imageAlt: { fa: 'نمونه مشعل بویلری معرفی‌شده در آرشیو ژوپن گاز', en: 'Boiler burner shown in Joupan Gas archive' },
    code: 'MFB / BGB',
    title: { fa: 'مشعل‌های بویلری', en: 'Boiler burners' },
    description: {
      fa: 'مشعل‌های معرفی‌شده برای دیگ‌های بخار، آب گرم و روغن داغ در نسخه‌های سوخت مختلف.',
      en: 'Burner ranges listed for steam, hot-water and thermal-oil boilers across different fuel configurations.',
    },
    models: ['MFB-G-700…1000', 'MFB-LG-700…1000', 'BGB3500', 'BGB5400', 'BGB6100', 'BGB10500', 'GA / GO / GOA'],
    detail: {
      fa: 'در سایت فعلی نسخه‌های گازسوز، گازوئیل‌سوز، مازوت‌سوز، دوگانه‌سوز و چندسوخته معرفی شده‌اند. کد و موجودی مدل‌ها باید با فهرست تولید فعلی تطبیق داده شود.',
      en: 'The current site lists gas, light-oil, mazut, dual-fuel and multi-fuel versions. Model codes and availability should be reconciled with the current production list.',
    },
  },
  {
    slug: 'atmospheric-burners',
    group: 'combustion',
    image: 'https://joupangas.com/wp-content/uploads/2022/08/slider5.png',
    imageAlt: { fa: 'تصویر شعله و احتراق از آرشیو وب‌سایت', en: 'Combustion flame image from the website archive' },
    code: 'AG SERIES',
    title: { fa: 'مشعل‌های اتمسفریک', en: 'Atmospheric burners' },
    description: {
      fa: 'خانواده مشعل‌های اتمسفریک برای کاربردهای حرارتی و صنعتی کوچک و متوسط.',
      en: 'Atmospheric burner families for small and medium thermal and industrial applications.',
    },
    models: ['AG1', 'AG2', 'AG3', 'AG4', 'AG5', 'AG6', 'AG7', 'AG8', 'AG9', 'AG10'],
    detail: {
      fa: 'مدل‌های AG1 تا AG10 در دسته‌بندی قدیمی سایت دیده می‌شوند. بازه ظرفیت اعلام‌شده باید به مدل‌های متناظر و نسخه فعلی کاتالوگ متصل شود.',
      en: 'Models AG1 to AG10 appear in the legacy catalogue. The listed capacity range must be mapped to the relevant models and current catalogue revision.',
    },
  },
  {
    slug: 'air-equipment',
    group: 'air',
    image: 'https://joupangas.com/wp-content/uploads/2022/06/slider4.png',
    imageAlt: { fa: 'تجهیزات دمنده و پروانه صنعتی', en: 'Industrial blower and impeller equipment' },
    code: 'AIR SYSTEMS',
    title: { fa: 'دمنده، مکنده و پروانه', en: 'Blowers, exhausters & impellers' },
    description: {
      fa: 'تجهیزات جابه‌جایی هوا و قطعات دوار برای نیازهای خطوط و فرایندهای صنعتی.',
      en: 'Air movement equipment and rotating components for industrial lines and process requirements.',
    },
    models: ['دمنده سایز ۲ تا ۶', 'مکنده صنعتی', 'پروانه سفارشی'],
    detail: {
      fa: 'سایت فعلی به طراحی و ساخت دمنده‌ها در اندازه‌های مختلف و پروانه‌های سفارشی اشاره می‌کند. اطلاعات دقیق عملکرد باید از واحد فنی دریافت شود.',
      en: 'The current website mentions blowers in multiple sizes and custom impellers. Exact performance data should be provided by the engineering team.',
    },
  },
  {
    slug: 'hot-air-generators',
    group: 'thermal',
    image: 'https://joupangas.com/wp-content/uploads/2023/03/slider6.png',
    imageAlt: { fa: 'تجهیزات حرارتی و خطوط صنعتی', en: 'Industrial thermal equipment and lines' },
    code: 'THERMAL AIR',
    title: { fa: 'مولدهای هوای گرم', en: 'Hot-air generators' },
    description: {
      fa: 'تجهیزات تولید هوای گرم برای فرایندهای خشک‌کردن، گرمایش و کاربردهای صنعتی.',
      en: 'Hot-air generation equipment for drying, heating and industrial process applications.',
    },
    models: ['مولد هوای گرم صنعتی', 'سیستم‌های گرمایش فرایندی'],
    detail: {
      fa: 'این خانواده در دسته‌بندی سایت فعلی وجود دارد؛ ظرفیت‌ها و نوع کاربرد هر مدل باید تکمیل شود.',
      en: 'This family appears in the current website taxonomy; capacities and applications for each model need to be completed.',
    },
  },
  {
    slug: 'gas-systems',
    group: 'systems',
    image: 'https://joupangas.com/wp-content/uploads/2023/03/slider6.png',
    imageAlt: { fa: 'تجهیزات و خطوط گاز صنعتی', en: 'Industrial gas equipment and piping' },
    code: 'GAS SYSTEMS',
    title: { fa: 'خطوط و ایستگاه‌های گاز', en: 'Gas trains & pressure stations' },
    description: {
      fa: 'معرفی توانمندی شرکت در زمینه خطوط گاز و ایستگاه‌های تقلیل فشار، مطابق اطلاعات سایت فعلی.',
      en: 'Company capabilities in gas lines and pressure-reduction stations, as listed on the current website.',
    },
    models: ['خطوط گاز صنعتی', 'ایستگاه تقلیل فشار'],
    detail: {
      fa: 'جزئیات طراحی، ظرفیت، فشار ورودی و خروجی و استانداردهای مورد استفاده برای انتشار در صفحه محصول هنوز نیازمند تکمیل است.',
      en: 'Design details, capacities, inlet/outlet pressure and applicable standards still need to be confirmed before publication.',
    },
  },
];

export const featuredModels = [
  {
    slug: 'ib-870-gl-ln',
    family: 'industrial-burners',
    code: 'IB-870-GL-LN',
    title: { fa: 'مشعل صنعتی سرعت متوسط', en: 'Medium-velocity industrial burner' },
    description: {
      fa: 'در سایت فعلی برای کوره‌های عملیات حرارتی، خشک‌کن‌ها و کاربردهای فرایندی معرفی شده است.',
      en: 'Listed on the current website for heat-treatment furnaces, dryers and process applications.',
    },
    image: 'https://joupangas.com/wp-content/uploads/2022/08/IB-870-GL-LN.png',
    specs: [
      { label: { fa: 'نوع', en: 'Type' }, value: { fa: 'سرعت متوسط', en: 'Medium velocity' } },
      { label: { fa: 'سوخت', en: 'Fuel' }, value: { fa: 'گاز / گازوئیل', en: 'Gas / light oil' } },
      { label: { fa: 'کاربرد', en: 'Application' }, value: { fa: 'کوره عملیات حرارتی و خشک‌کن', en: 'Heat-treatment furnaces and dryers' } },
    ],
    note: { fa: 'مشخصات نهایی باید با آخرین دیتاشیت واحد فنی تطبیق داده شود.', en: 'Final specifications must be checked against the latest engineering datasheet.' },
  },
  {
    slug: 'bgb3500',
    family: 'boiler-burners',
    code: 'BGB3500',
    title: { fa: 'مشعل بویلری', en: 'Boiler burner' },
    description: {
      fa: 'در صفحه فعلی با نسخه‌های گازسوز، گازوئیل‌سوز و دوگانه‌سوز معرفی شده است.',
      en: 'Listed on the current website in gas, light-oil and dual-fuel versions.',
    },
    image: 'https://joupangas.com/wp-content/uploads/2022/06/Group-40@2xwpmonsterco-min.png',
    specs: [
      { label: { fa: 'ظرفیت درج‌شده', en: 'Listed capacity' }, value: { fa: '۷۰۰ تا ۳۵۰۰ کیلووات', en: '700–3,500 kW' } },
      { label: { fa: 'سوخت', en: 'Fuel' }, value: { fa: 'گاز / گازوئیل / دوگانه', en: 'Gas / light oil / dual fuel' } },
      { label: { fa: 'کاربرد', en: 'Application' }, value: { fa: 'دیگ بخار، آب گرم و روغن داغ', en: 'Steam, hot-water and thermal-oil boilers' } },
    ],
    note: { fa: 'بازه ظرفیت برگرفته از سایت قدیمی است و باید پیش از انتشار تأیید شود.', en: 'The capacity range is transcribed from the legacy site and requires approval before publication.' },
  },
  {
    slug: 'mfb-g-700-1000',
    family: 'boiler-burners',
    code: 'MFB-G 700–1000',
    title: { fa: 'خانواده مشعل گازسوز اتوماتیک', en: 'Automatic gas-fired burner range' },
    description: {
      fa: 'خانواده معرفی‌شده برای دیگ‌های بخار، آب گرم و روغن داغ.',
      en: 'A burner family listed for steam, hot-water and thermal-oil boilers.',
    },
    image: 'https://joupangas.com/wp-content/uploads/2022/06/slider3.png',
    specs: [
      { label: { fa: 'ظرفیت خانواده درج‌شده', en: 'Listed family range' }, value: { fa: '۷۵۰ تا ۱۰٬۰۰۰ کیلووات', en: '750–10,000 kW' } },
      { label: { fa: 'مدل‌ها', en: 'Models' }, value: { fa: 'MFB-G-700 تا MFB-G-1000', en: 'MFB-G-700 to MFB-G-1000' } },
      { label: { fa: 'کاربرد', en: 'Application' }, value: { fa: 'دیگ بخار، آب گرم و روغن داغ', en: 'Steam, hot-water and thermal-oil boilers' } },
    ],
    note: { fa: 'ارقام و جدول هر مدل از کاتالوگ قدیمی استخراج شده و نیازمند بازبینی مهندسی است.', en: 'Figures and model tables were taken from a legacy catalogue and require engineering review.' },
  },
];

export const industries = [
  { slug: 'steel', number: '01', icon: 'steel', title: { fa: 'فولاد و فلزات', en: 'Steel & metals' }, description: { fa: 'تجهیزات حرارتی و راهکارهای احتراق برای خطوط تولید و فرایندهای متالورژی.', en: 'Thermal equipment and combustion solutions for production lines and metallurgical processes.' } },
  { slug: 'cement', number: '02', icon: 'cement', title: { fa: 'سیمان و کوره‌ها', en: 'Cement & kilns' }, description: { fa: 'راهکارهای احتراق برای کوره‌های دوار و فرایندهای حرارتی.', en: 'Combustion solutions for rotary kilns and thermal processes.' } },
  { slug: 'power', number: '03', icon: 'power', title: { fa: 'نیروگاه', en: 'Power generation' }, description: { fa: 'مشعل‌ها و تجهیزات احتراق برای کاربردهای نیروگاهی و دیگ‌های صنعتی.', en: 'Burners and combustion equipment for power-generation and industrial boiler applications.' } },
  { slug: 'oil-gas', number: '04', icon: 'oil', title: { fa: 'نفت، گاز و پالایش', en: 'Oil, gas & refining' }, description: { fa: 'تجهیزات و سیستم‌های حرارتی برای فرایندهای پالایشگاهی و گازی.', en: 'Thermal equipment and systems for refinery and gas processes.' } },
  { slug: 'petrochemical', number: '05', icon: 'chemical', title: { fa: 'پتروشیمی', en: 'Petrochemicals' }, description: { fa: 'تجهیزات احتراق و هوای صنعتی برای فرایندهای پیوسته و حساس.', en: 'Combustion and industrial air equipment for continuous and sensitive processes.' } },
  { slug: 'process', number: '06', icon: 'process', title: { fa: 'حرارت فرایندی', en: 'Process heating' }, description: { fa: 'راهکارهای گرمایش، عملیات حرارتی، خشک‌کردن و ذوب مواد.', en: 'Heating, heat treatment, drying and material-melting solutions.' } },
];

export const newsItems = [
  {
    date: '2026-02-01',
    displayDate: { fa: '۱۲ بهمن ۱۴۰۴', en: '1 February 2026' },
    category: { fa: 'پروژه مهندسی', en: 'Engineering project' },
    title: { fa: 'ساخت تاپ‌لنس واحد گاززدایی فولاد مبارکه', en: 'TOP-Lance manufacturing for Mobarakeh Steel RH degassing unit' },
    description: { fa: 'خبر منتشرشده در وب‌سایت شرکت درباره دستیابی به دانش فنی و ساخت داخل تجهیز تاپ‌لنس.', en: 'A company-published report on the engineering and domestic manufacturing of a TOP-Lance assembly.' },
    href: 'https://joupangas.com/%D8%AF%D8%B3%D8%AA-%DB%8C%D8%A7%D8%A8%DB%8C-%D8%A8%D9%87-%D8%AF%D8%A7%D9%86%D8%B4-%D9%81%D9%86%DB%8C-%D9%88-%D8%B3%D8%A7%D8%AE%D8%AA-%D8%AA%D8%A7%D9%BE-%D9%84%D9%86%D8%B3-%D9%81%D9%88%D9%84%D8%A7/',
  },
  {
    date: '2025-05-15',
    displayDate: { fa: 'اردیبهشت ۱۴۰۴', en: 'May 2025' },
    category: { fa: 'نمایشگاه', en: 'Exhibition' },
    title: { fa: 'حضور در نمایشگاه بین‌المللی نفت، گاز، پالایش و پتروشیمی', en: 'Participation in the International Oil, Gas, Refining & Petrochemical Exhibition' },
    description: { fa: 'گزارش حضور شرکت در رویداد تخصصی صنعت انرژی.', en: 'Company coverage of an industry event in the energy sector.' },
    href: 'https://joupangas.com/%D8%AD%D8%B6%D9%88%D8%B1-%D8%B4%D8%B1%DA%A9%D8%AA-%DA%98%D9%88%D9%BE%D9%86-%DA%AF%D8%A7%D8%B2-%D8%AF%D8%B1-%D8%A8%DB%8C%D8%B3%D8%AA-%D9%88-%D9%86%D9%87%D9%85%DB%8C%D9%86-%D9%86%D9%85%D8%A7%DB%8C%D8%B4/',
  },
  {
    date: '2024-11-30',
    displayDate: { fa: 'آذر ۱۴۰۳', en: 'November 2024' },
    category: { fa: 'نمایشگاه', en: 'Exhibition' },
    title: { fa: 'نمایشگاه بین‌المللی ایران متافو', en: 'Iran Metafo International Exhibition' },
    description: { fa: 'آرشیو تصویری حضور ژوپن گاز در نمایشگاه صنایع فلزی.', en: 'Archive coverage of Joupan Gas at the metals industry exhibition.' },
    href: 'https://joupangas.com/%D8%AD%D8%B6%D9%88%D8%B1-%D8%B4%D8%B1%DA%A9%D8%AA-%DA%98%D9%88%D9%BE%D9%86-%DA%AF%D8%A7%D8%B2-%D8%AF%D8%B1-%D8%A8%DB%8C%D8%B3%D8%AA-%D9%88-%DB%8C%DA%A9%D9%85%DB%8C%D9%86-%D9%86%D9%85%D8%A7%DB%8C%D8%B4/',
  },
];

export const companyFacts = {
  founded: '۱۳۵۷',
  area: '۱۲٬۰۰۰',
  areaEn: '12,000',
  address: { fa: 'اصفهان، کیلومتر ۳ منطقه صنعتی دولت‌آباد، خیابان عطار', en: 'Attar Street, km 3, Dowlatabad Industrial Zone, Isfahan, Iran' },
  phone: CONTACT_PHONE,
  fax: '031-45836148',
  email: CONTACT_EMAIL,
  secondaryEmail: 'Joupan.gas@gmail.com',
  hours: { fa: 'شنبه تا چهارشنبه، ۷ تا ۱۵ | پنجشنبه، ۷ تا ۱۲', en: 'Saturday–Wednesday, 07:00–15:00 | Thursday, 07:00–12:00' },
};

export const labels = {
  fa: {
    nav: { home: 'خانه', products: 'محصولات', industries: 'صنایع', projects: 'پروژه‌ها', about: 'درباره ما', contact: 'تماس با ما', resources: 'مرکز منابع' },
    inquiry: 'درخواست مشاوره فنی', explore: 'مشاهده محصولات', viewAll: 'مشاهده همه', learnMore: 'اطلاعات بیشتر', models: 'مدل‌های معرفی‌شده', technicalNote: 'یادداشت فنی', back: 'بازگشت', search: 'جست‌وجوی محصول یا مدل...',
  },
  en: {
    nav: { home: 'Home', products: 'Products', industries: 'Industries', projects: 'Projects', about: 'About', contact: 'Contact', resources: 'Resources' },
    inquiry: 'Request engineering consultation', explore: 'Explore products', viewAll: 'View all', learnMore: 'Learn more', models: 'Listed models', technicalNote: 'Technical note', back: 'Back', search: 'Search products or model...',
  },
};

export function localized(value, locale = 'fa') {
  if (value && typeof value === 'object' && (value.fa || value.en)) return value[locale] || value.fa || value.en;
  return value;
}
