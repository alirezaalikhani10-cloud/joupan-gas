import Link from 'next/link';
import { notFound } from 'next/navigation';
import { companyFacts, featuredModels, industries, labels, localized, newsItems, productFamilies } from '@/lib/site-data';
import { ProductCard, ModelCard } from './product-card';
import { ProductCatalog } from './product-catalog';
import { MediaImage } from './media-image';
import { InquiryForm } from './inquiry-form';
import { Icon } from './icon';

function Eyebrow({ children, light = false }) {
  return <span className={`eyebrow ${light ? 'eyebrow--light' : ''}`}><i />{children}</span>;
}

function SectionHeading({ eyebrow, title, description, light = false, align = 'start' }) {
  return (
    <div className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''}`} data-reveal>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function PageIntro({ locale, number, eyebrow, title, description }) {
  return (
    <section className="page-intro">
      <div className="container page-intro__inner">
        <div className="page-intro__copy" data-reveal>
          <div className="page-intro__meta"><span>{number}</span><Eyebrow>{eyebrow}</Eyebrow></div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <div className="page-intro__stamp" aria-hidden="true"><span>JG</span><i>ENGINEERED<br />FOR INDUSTRY</i></div>
      </div>
    </section>
  );
}

function TextLink({ href, children, light = false }) {
  return <Link href={href} className={`text-link ${light ? 'text-link--light' : ''}`}>{children}<span><Icon name="arrow" size={17} /></span></Link>;
}

export function HomePage({ locale }) {
  const fa = locale === 'fa';
  const t = labels[locale];
  const heroImage = 'https://joupangas.com/wp-content/uploads/2023/03/slider6.png';
  return (
    <div className="home-page">
      <section className="hero" data-hero>
        <div className="hero__backdrop" />
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="hero__kicker" data-hero-kicker><i />{fa ? 'مهندسی احتراق و راهکارهای حرارتی' : 'COMBUSTION ENGINEERING & THERMAL SYSTEMS'}</span>
            <h1 data-hero-title>{fa ? <>مهندسی حرارت،<br /><em>از طراحی تا ساخت.</em></> : <>Thermal engineering.<br /><em>From design to build.</em></>}</h1>
            <p data-hero-copy>{fa ? 'طراحی و ساخت مشعل‌های صنعتی و بویلری، تجهیزات هوای صنعتی و راهکارهای حرارتی برای فرایندهای تولیدی.' : 'Industrial and boiler burners, industrial air equipment and thermal solutions engineered for demanding production processes.'}</p>
            <div className="hero__actions" data-hero-actions>
              <Link href={`/${locale}/contact`} className="button button--red">{t.inquiry}<Icon name="arrow" size={17} /></Link>
              <Link href={`/${locale}/products`} className="button button--outline-light">{t.explore}<Icon name="arrow" size={16} /></Link>
            </div>
            <div className="hero__microcopy" data-hero-copy><span>{fa ? '۱۳۵۷' : 'EST. 1357 SH'}</span><i />{fa ? 'پشتوانه‌ای از تجربه صنعتی' : 'A foundation in industrial experience'}</div>
          </div>
          <div className="hero__visual" data-hero-index>
            <div className="hero__image" data-hero-image>
              <MediaImage src={heroImage} alt={fa ? 'تصویر شعله صنعتی از آرشیو وب‌سایت ژوپن گاز' : 'Industrial flame image from the Joupan Gas website archive'} priority fallback="burner" sizes="(max-width: 900px) 100vw, 52vw" />
              <div className="hero__image-shade" />
            </div>
            <div className="hero__visual-note"><span>01 / 06</span><span>{fa ? 'سیستم‌های احتراق' : 'COMBUSTION SYSTEMS'}</span></div>
            <div className="hero__vertical-label">JOUPAN GAS / THERMAL ENGINEERING</div>
            <div className="hero__crosshair" aria-hidden="true"><span /><span /></div>
          </div>
        </div>
        <div className="hero__bottom container">
          <span>{fa ? 'طراحی مهندسی • تولید صنعتی • راهکار سفارشی' : 'ENGINEERING DESIGN • INDUSTRIAL MANUFACTURING • CUSTOM SOLUTIONS'}</span>
          <a href="#capabilities"><span className="scroll-dot" />{fa ? 'برای کشف بیشتر اسکرول کنید' : 'SCROLL TO EXPLORE'}</a>
          <span className="hero__coordinates">{fa ? 'اصفهان / ایران' : 'ISFAHAN / IRAN'}</span>
        </div>
      </section>

      <section className="proof-strip" id="capabilities">
        <div className="container proof-strip__grid">
          <div className="proof-strip__intro"><span>{fa ? 'توانمندی‌ها در یک نگاه' : 'CAPABILITIES AT A GLANCE'}</span><strong>{fa ? 'از نیاز فرایند تا تجهیز صنعتی' : 'From process needs to engineered equipment'}</strong></div>
          <div className="proof-item"><span>01</span><strong>{fa ? 'طراحی احتراق' : 'Combustion design'}</strong><small>{fa ? 'راهکار متناسب با فرایند' : 'Process-oriented solutions'}</small></div>
          <div className="proof-item"><span>02</span><strong>{fa ? 'ساخت تجهیزات' : 'Equipment manufacturing'}</strong><small>{fa ? 'مشعل و سیستم‌های صنعتی' : 'Burners and industrial systems'}</small></div>
          <div className="proof-item"><span>03</span><strong>{fa ? 'تجهیزات حرارتی' : 'Thermal equipment'}</strong><small>{fa ? 'برای صنایع گوناگون' : 'Across industrial sectors'}</small></div>
        </div>
      </section>

      <section className="section section--light about-preview">
        <div className="container about-preview__grid">
          <div className="about-preview__visual" data-reveal>
            <MediaImage src="https://joupangas.com/wp-content/uploads/2022/06/karkhane1-1-788x631.jpg" alt={fa ? 'تصویر کارخانه از وب‌سایت فعلی ژوپن گاز' : 'Factory image from the current Joupan Gas website'} fallback="factory" sizes="(max-width: 900px) 90vw, 48vw" />
            <div className="about-preview__photo-caption"><span>01 —</span>{fa ? 'تجربه در طراحی و ساخت صنعتی' : 'Experience in industrial design & manufacturing'}</div>
            <div className="about-preview__year"><strong>۱۳۵۷</strong><span>{fa ? 'سال تأسیس درج‌شده در وب‌سایت' : 'ESTABLISHMENT YEAR LISTED ONLINE'}</span></div>
          </div>
          <div className="about-preview__copy" data-reveal>
            <Eyebrow>{fa ? 'درباره ژوپن گاز' : 'ABOUT JOUPAN GAS'}</Eyebrow>
            <h2>{fa ? <>تجربه صنعتی،<br /><em>با نگاه مهندسی.</em></> : <>Industrial experience.<br /><em>Engineering perspective.</em></>}</h2>
            <p>{fa ? 'ژوپن گاز در وب‌سایت فعلی خود به‌عنوان مجموعه‌ای فعال در زمینه طراحی و ساخت مشعل‌های صنعتی و بویلری، تجهیزات هوای صنعتی و سیستم‌های گاز معرفی شده است. در نسخه جدید، این توانمندی‌ها با محتوای دقیق، تصاویر واقعی و ساختار فنی روشن ارائه می‌شوند.' : 'Joupan Gas is presented on its current website as an engineering and manufacturing company focused on industrial and boiler burners, industrial air equipment and gas systems. The new website will communicate these capabilities through clear technical content and authentic visuals.'}</p>
            <div className="about-preview__facts">
              <div><strong>{fa ? 'اصفهان' : 'Isfahan'}</strong><span>{fa ? 'پایگاه فعالیت شرکت' : 'Company location'}</span></div>
              <div><strong>{fa ? 'B2B' : 'B2B'}</strong><span>{fa ? 'همکاری صنعتی و پروژه‌ای' : 'Industrial & project engagement'}</span></div>
            </div>
            <TextLink href={`/${locale}/about`}>{fa ? 'آشنایی بیشتر با شرکت' : 'Discover the company'}</TextLink>
          </div>
        </div>
      </section>

      <section className="section section--paper products-preview">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading eyebrow={fa ? 'خانواده محصولات' : 'PRODUCT FAMILIES'} title={fa ? <>تجهیزات برای <em>فرایندهای دشوار.</em></> : <>Equipment for <em>demanding processes.</em></>} description={fa ? 'از مشعل و سیستم احتراق تا تجهیزات هوای صنعتی؛ خانواده‌های محصول را بر اساس کاربرد و نیاز فنی مرور کنید.' : 'From burners and combustion systems to industrial air equipment — explore product families by application and technical need.'} />
            <TextLink href={`/${locale}/products`}>{t.viewAll}</TextLink>
          </div>
          <div className="product-grid product-grid--home" data-stagger>
            {productFamilies.slice(0, 4).map((product, index) => <ProductCard key={product.slug} product={product} locale={locale} index={index} />)}
          </div>
        </div>
      </section>

      <section className="project-feature section--dark">
        <div className="container project-feature__grid">
          <div className="project-feature__visual" data-reveal>
            <div className="project-blueprint">
              <div className="project-blueprint__top"><span>JG / PROJECT FILE</span><span>RH-01 / 2026</span></div>
              <div className="project-blueprint__drawing">
                <div className="blueprint-ring blueprint-ring--one" />
                <div className="blueprint-ring blueprint-ring--two" />
                <div className="blueprint-core"><span>TOP<br />LANCE</span></div>
                <span className="blueprint-label blueprint-label--a">RH DEGASSING</span>
                <span className="blueprint-label blueprint-label--b">ENGINEERED ASSEMBLY</span>
                <span className="blueprint-cross blueprint-cross--a" />
                <span className="blueprint-cross blueprint-cross--b" />
              </div>
              <div className="project-blueprint__bottom"><span>TECHNICAL CASE STUDY</span><span>32° 42′ N / 51° 35′ E</span></div>
            </div>
          </div>
          <div className="project-feature__copy" data-reveal>
            <Eyebrow light>{fa ? 'نمونه پروژه مهندسی' : 'ENGINEERING CASE STUDY'}</Eyebrow>
            <span className="project-feature__number">01 / FEATURED PROJECT</span>
            <h2>{fa ? <>ساخت تاپ‌لنس<br /><em>واحد گاززدایی RH</em></> : <>TOP-Lance manufacturing<br /><em>for RH degassing</em></>}</h2>
            <p>{fa ? 'در خبر منتشرشده در وب‌سایت شرکت در فوریه ۲۰۲۶، از دستیابی به دانش فنی و ساخت داخل تاپ‌لنس واحد گاززدایی فولاد مبارکه صحبت شده است. این پروژه می‌تواند به مطالعه موردی شاخص سایت جدید تبدیل شود؛ پس از تکمیل تصاویر و مستندات اجرایی.' : 'A February 2026 company news post reports the engineering and domestic manufacturing of a TOP-Lance for the RH degassing unit at Mobarakeh Steel. With approved production and commissioning material, this can become a flagship case study.'}</p>
            <div className="project-feature__tags"><span>STEEL INDUSTRY</span><span>ENGINEERING</span><span>LOCAL MANUFACTURING</span></div>
            <TextLink href={`/${locale}/projects`} light>{fa ? 'مشاهده پروژه‌ها' : 'Explore projects'}</TextLink>
            <small className="content-verification-note">{fa ? 'مبنای محتوا: خبر منتشرشده در وب‌سایت فعلی شرکت؛ تصاویر پروژه هنوز جایگزین نشده‌اند.' : 'Source: company news archive. Project photography is not yet replaced.'}</small>
          </div>
        </div>
      </section>

      <section className="section section--light industries-preview">
        <div className="container">
          <SectionHeading eyebrow={fa ? 'صنایع هدف' : 'INDUSTRIES'} title={fa ? <>فهم فرایند، پیش‌نیاز <em>راهکار درست.</em></> : <>Understand the process.<br /><em>Engineer the right solution.</em></>} description={fa ? 'محصولات و راهکارهای حرارتی ژوپن گاز در دسته‌بندی‌های مختلف صنعتی معرفی شده‌اند.' : 'Joupan Gas lists thermal products and solutions across multiple industrial sectors.'} />
          <div className="industry-grid" data-stagger>
            {industries.slice(0, 6).map((item) => <Link href={`/${locale}/industries#${item.slug}`} className="industry-tile" key={item.slug} data-stagger-item>
              <span className="industry-tile__num">{item.number}</span>
              <span className="industry-tile__icon"><Icon name={item.icon === 'steel' ? 'factory' : item.icon === 'power' ? 'gauge' : item.icon === 'oil' ? 'layers' : 'gear'} size={26} /></span>
              <strong>{localized(item.title, locale)}</strong>
              <span className="industry-tile__arrow"><Icon name="arrow" size={17} /></span>
            </Link>)}
          </div>
        </div>
      </section>

      <section className="section section--paper process-section">
        <div className="container process-section__inner">
          <div className="process-section__intro" data-reveal>
            <Eyebrow>{fa ? 'رویکرد مهندسی' : 'ENGINEERING APPROACH'}</Eyebrow>
            <h2>{fa ? <>از مسئله شروع می‌کنیم،<br /><em>نه از یک محصول آماده.</em></> : <>Start with the challenge,<br /><em>not a predefined product.</em></>}</h2>
            <p>{fa ? 'ساختار پیشنهادی تجربه مشتری در سایت جدید، ابتدا نیاز فرایند را روشن می‌کند و سپس کاربر را به خانواده محصول یا درخواست مهندسی هدایت می‌کند.' : 'The proposed customer journey starts by clarifying the process need, then guides visitors to a product family or an engineering inquiry.'}</p>
            <TextLink href={`/${locale}/contact`}>{fa ? 'گفت‌وگو درباره پروژه' : 'Discuss a project'}</TextLink>
          </div>
          <div className="process-steps" data-stagger>
            {[
              { n: '01', title: fa ? 'شناخت نیاز' : 'Understand', desc: fa ? 'فرایند، سوخت و شرایط کاری' : 'Process, fuel and operating conditions' },
              { n: '02', title: fa ? 'انتخاب راهکار' : 'Define', desc: fa ? 'خانواده تجهیز و الزامات فنی' : 'Equipment family and technical needs' },
              { n: '03', title: fa ? 'بررسی مهندسی' : 'Engineer', desc: fa ? 'تطبیق اطلاعات و مشخصات' : 'Review data and specifications' },
              { n: '04', title: fa ? 'درخواست و پیگیری' : 'Connect', desc: fa ? 'آغاز ارتباط با تیم شرکت' : 'Start a conversation with the team' },
            ].map((step) => <div className="process-step" key={step.n} data-stagger-item><span className="process-step__num">{step.n}</span><div><strong>{step.title}</strong><p>{step.desc}</p></div><span className="process-step__line" data-draw-line /></div>)}
          </div>
        </div>
      </section>

      <section className="section section--light news-section">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading eyebrow={fa ? 'تازه‌های ژوپن گاز' : 'LATEST FROM JOUPAN GAS'} title={fa ? <>اخبار و <em>رویدادهای صنعتی.</em></> : <>News & <em>industry updates.</em></>} description={fa ? 'بازتاب پروژه‌ها، رویدادها و حضور نمایشگاهی شرکت.' : 'Updates on projects, events and exhibition participation.'} />
            <TextLink href={`/${locale}/projects`}>{fa ? 'آرشیو پروژه‌ها' : 'Project archive'}</TextLink>
          </div>
          <div className="news-grid" data-stagger>
            {newsItems.map((item, index) => <article className="news-card" key={item.date + item.title.fa} data-stagger-item>
              <div className="news-card__top"><span>{localized(item.category, locale)}</span><time dateTime={item.date}>{localized(item.displayDate, locale)}</time></div>
              <span className="news-card__number">0{index + 1}</span>
              <h3>{localized(item.title, locale)}</h3>
              <p>{localized(item.description, locale)}</p>
              <a href={item.href} target="_blank" rel="noreferrer" className="news-card__link">{fa ? 'مشاهده منبع' : 'View source'} <Icon name="external" size={15} /></a>
            </article>)}
          </div>
        </div>
      </section>

      <section className="final-cta section--dark">
        <div className="container final-cta__grid">
          <div data-reveal>
            <Eyebrow light>{fa ? 'شروع یک همکاری فنی' : 'START A TECHNICAL CONVERSATION'}</Eyebrow>
            <h2>{fa ? <>برای فرایند شما،<br /><em>چه راهکاری لازم است؟</em></> : <>What does your process<br /><em>need next?</em></>}</h2>
            <p>{fa ? 'نوع کاربرد، ظرفیت یا مدل موردنظر را با ما در میان بگذارید.' : 'Tell us about your application, capacity or target equipment.'}</p>
          </div>
          <div className="final-cta__action" data-reveal>
            <span className="final-cta__symbol"><Icon name="arrow" size={38} /></span>
            <Link href={`/${locale}/contact`} className="button button--red button--large">{t.inquiry}<Icon name="arrow" size={17} /></Link>
            <span className="final-cta__caption">JOUPAN GAS / ENGINEERING INQUIRY</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ProductsPage({ locale }) {
  const fa = locale === 'fa';
  return (
    <>
      <PageIntro locale={locale} number="01 / 07" eyebrow={fa ? 'کاتالوگ محصولات' : 'PRODUCT CATALOGUE'} title={fa ? <>تجهیزات صنعتی،<br /><em>ساخته‌شده برای فرایند.</em></> : <>Industrial equipment,<br /><em>made for the process.</em></>} description={fa ? 'خانواده‌های محصول معرفی‌شده در وب‌سایت ژوپن گاز را بر اساس کاربرد، نوع تجهیز و مدل مرور کنید.' : 'Explore product families listed on the Joupan Gas website by application, equipment type and model.'} />
      <section className="section section--paper"><div className="container"><ProductCatalog locale={locale} /><p className="catalog-disclaimer">{fa ? 'فهرست فوق بر اساس وب‌سایت و کاتالوگ‌های عمومی قبلی تهیه شده است. تولید فعال، موجودی مدل‌ها و تمام مشخصات فنی نیازمند تأیید واحد مهندسی شرکت است.' : 'This catalogue is based on previous public website and brochure content. Current production status, model availability and all technical specifications require engineering approval.'}</p></div></section>
      <section className="section section--dark"><div className="container split-cta"><div><Eyebrow light>{fa ? 'راهنمای انتخاب' : 'SELECTION SUPPORT'}</Eyebrow><h2>{fa ? 'برای انتخاب تجهیز مناسب، اطلاعات فرایند مهم است.' : 'The right equipment starts with process data.'}</h2><p>{fa ? 'کاربرد، نوع سوخت و شرایط کاری را ارسال کنید تا درخواست شما برای بررسی فنی آماده شود.' : 'Share your application, fuel and operating conditions to start a technical discussion.'}</p></div><Link className="button button--red" href={`/${locale}/contact`}>{labels[locale].inquiry}<Icon name="arrow" size={17} /></Link></div></section>
    </>
  );
}

export function ProductDetailPage({ locale, slug }) {
  const fa = locale === 'fa';
  const family = productFamilies.find((item) => item.slug === slug);
  const model = featuredModels.find((item) => item.slug === slug);
  if (!family && !model) notFound();
  const title = family ? localized(family.title, locale) : localized(model.title, locale);
  const description = family ? localized(family.description, locale) : localized(model.description, locale);
  const image = family?.image || model.image;
  const specs = model?.specs || [];
  return (
    <>
      <section className="detail-hero section--dark">
        <div className="container">
          <div className="detail-breadcrumb"><Link href={`/${locale}`}>{labels[locale].nav.home}</Link><span>/</span><Link href={`/${locale}/products`}>{labels[locale].nav.products}</Link><span>/</span><span>{title}</span></div>
          <div className="detail-hero__grid">
            <div className="detail-hero__copy" data-reveal>
              <Eyebrow light>{family?.code || model.code}</Eyebrow>
              <h1>{title}</h1>
              <p>{description}</p>
              <Link href={`/${locale}/contact`} className="button button--red">{labels[locale].inquiry}<Icon name="arrow" size={16} /></Link>
            </div>
            <div className="detail-hero__image" data-reveal><MediaImage src={image} alt={family ? localized(family.imageAlt, locale) : title} fallback="burner" sizes="(max-width: 900px) 90vw, 48vw" /></div>
          </div>
        </div>
      </section>
      <section className="section section--light"><div className="container detail-content-grid">
        <div><Eyebrow>{fa ? 'معرفی فنی' : 'TECHNICAL OVERVIEW'}</Eyebrow><h2>{fa ? 'شناخت تجهیز و کاربرد آن' : 'Equipment overview & application'}</h2><p>{family ? localized(family.detail, locale) : (fa ? 'این مدل در محتوای عمومی وب‌سایت فعلی معرفی شده است. اطلاعات مربوط به گزینه‌های ساخت، سوخت و کاربرد باید با نسخه جاری دیتاشیت تطبیق داده شود.' : 'This model appears in the public content of the current website. Construction options, fuel and application data should be checked against the current datasheet.')}</p></div>
        <div className="detail-spec-panel"><span className="detail-spec-panel__label">{fa ? 'اطلاعات در دسترس' : 'AVAILABLE INFORMATION'}</span>
          {specs.length ? specs.map((spec) => <div className="detail-spec-row" key={localized(spec.label, locale)}><span>{localized(spec.label, locale)}</span><strong>{localized(spec.value, locale)}</strong></div>) : <div className="detail-spec-row"><span>{fa ? 'مدل‌های درج‌شده در سایت' : 'Models listed online'}</span><strong>{family.models.slice(0, 5).join(' / ')}</strong></div>}
          {model?.note && <p className="technical-warning">{localized(model.note, locale)}</p>}
          {family && <div className="detail-models"><span>{labels[locale].models}</span><p>{family.models.join(' · ')}</p></div>}
        </div>
      </div></section>
      <section className="section section--paper"><div className="container"><div className="section-heading-row"><SectionHeading eyebrow={fa ? 'محصولات مرتبط' : 'RELATED PRODUCTS'} title={fa ? 'سایر خانواده‌های محصول' : 'Explore related families'} /></div><div className="product-grid" data-stagger>{productFamilies.filter((item) => item.slug !== family?.slug).slice(0, 3).map((item, index) => <ProductCard key={item.slug} product={item} locale={locale} index={index} />)}</div></div></section>
    </>
  );
}

export function IndustriesPage({ locale }) {
  const fa = locale === 'fa';
  return <>
    <PageIntro locale={locale} number="02 / 07" eyebrow={fa ? 'صنایع و کاربردها' : 'INDUSTRIES & APPLICATIONS'} title={fa ? <>راهکارهای حرارتی<br /><em>برای صنایع گوناگون.</em></> : <>Thermal solutions<br /><em>across industries.</em></>} description={fa ? 'حوزه‌هایی که در وب‌سایت فعلی به‌عنوان بازارها و کاربردهای محصولات ژوپن گاز معرفی شده‌اند.' : 'Markets and applications associated with Joupan Gas products on the current website.'} />
    <section className="section section--paper"><div className="container industry-list" data-stagger>{industries.map((item) => <article className="industry-row" key={item.slug} id={item.slug} data-stagger-item><span className="industry-row__number">{item.number}</span><div className="industry-row__icon"><Icon name={item.icon === 'steel' ? 'factory' : item.icon === 'power' ? 'gauge' : item.icon === 'oil' ? 'layers' : 'gear'} size={28} /></div><div><h2>{localized(item.title, locale)}</h2><p>{localized(item.description, locale)}</p></div><span className="industry-row__tag">{item.slug.toUpperCase()}</span></article>)}</div></section>
    <section className="section section--dark"><div className="container split-cta"><div><Eyebrow light>{fa ? 'یک نیاز مشخص دارید؟' : 'HAVE A SPECIFIC REQUIREMENT?'}</Eyebrow><h2>{fa ? 'راهکار را بر اساس فرایند بررسی کنیم.' : 'Let’s review the process first.'}</h2><p>{fa ? 'جزئیات کاربرد و شرایط کاری را با تیم شرکت در میان بگذارید.' : 'Share the application and operating conditions with the team.'}</p></div><Link href={`/${locale}/contact`} className="button button--red">{labels[locale].inquiry}<Icon name="arrow" size={16} /></Link></div></section>
  </>;
}

export function ProjectsPage({ locale }) {
  const fa = locale === 'fa';
  return <>
    <PageIntro locale={locale} number="03 / 07" eyebrow={fa ? 'پروژه‌ها و دستاوردها' : 'PROJECTS & ENGINEERING'} title={fa ? <>توان مهندسی،<br /><em>در میدان عمل.</em></> : <>Engineering capability,<br /><em>put into practice.</em></>} description={fa ? 'پروژه‌های منتخب و خبرهای اجرایی قابل مشاهده در آرشیو عمومی ژوپن گاز.' : 'Selected project records and engineering updates found in the public Joupan Gas archive.'} />
    <section className="section section--paper"><div className="container">
      <article className="case-study-card" data-reveal>
        <div className="case-study-card__visual"><div className="project-blueprint project-blueprint--large"><div className="project-blueprint__top"><span>JG / PROJECT FILE</span><span>RH-01 / 2026</span></div><div className="project-blueprint__drawing"><div className="blueprint-ring blueprint-ring--one"/><div className="blueprint-ring blueprint-ring--two"/><div className="blueprint-core"><span>TOP<br/>LANCE</span></div><span className="blueprint-label blueprint-label--a">RH DEGASSING</span><span className="blueprint-label blueprint-label--b">MOBARAKEH STEEL</span></div><div className="project-blueprint__bottom"><span>ENGINEERING CASE</span><span>2026</span></div></div></div>
        <div className="case-study-card__copy"><Eyebrow>{fa ? 'خبر منتشرشده در آرشیو شرکت' : 'COMPANY NEWS ARCHIVE'}</Eyebrow><span className="case-study-card__date">01 FEB 2026 / ۱۲ بهمن ۱۴۰۴</span><h2>{fa ? 'ساخت تاپ‌لنس واحد گاززدایی RH فولاد مبارکه' : 'TOP-Lance manufacturing for Mobarakeh Steel RH degassing unit'}</h2><p>{fa ? 'خبر منتشرشده در سایت ژوپن گاز از دستیابی به دانش فنی و ساخت داخل این تجهیز تخصصی خبر می‌دهد. صفحه نهایی پروژه باید با عکس‌های ساخت، نصب و مستندات قابل انتشار تکمیل شود.' : 'A Joupan Gas news post reports engineering and domestic manufacturing of this specialized assembly. The final case page should be completed with approved fabrication, installation and project documentation.'}</p><div className="case-study-card__tags"><span>STEEL</span><span>RH DEGASSING</span><span>TOP-LANCE</span></div><a className="text-link" href="https://joupangas.com/" target="_blank" rel="noreferrer">{fa ? 'مراجعه به وب‌سایت شرکت' : 'Visit company website'}<span><Icon name="external" size={16}/></span></a></div>
      </article>
      <div className="project-note"><Icon name="file" size={18}/><p>{fa ? 'آرشیو فعلی پروژه‌ها هنگام بررسی با اختلال بارگذاری مواجه بود. به همین دلیل فقط این مورد مستند و قابل ردیابی به‌عنوان پروژه شاخص وارد پیش‌نمایش شده است.' : 'The legacy projects archive failed to load during review. This is the only clearly traceable project currently included as a featured case.'}</p></div>
    </div></section>
  </>;
}

export function ResourcesPage({ locale }) {
  const fa = locale === 'fa';
  const resources = [
    {
      code: 'JG / CATALOGUE',
      title: { fa: 'کاتالوگ جامع محصولات', en: 'General product catalogue' },
      description: { fa: 'نسخه عمومی کاتالوگ محصولات ژوپن گاز؛ برای بررسی اولیه خانواده‌ها و مدل‌های معرفی‌شده.', en: 'Public product catalogue for an initial review of the listed Joupan Gas product families and models.' },
      detail: { fa: 'نسخه موجود در وب‌سایت قدیمی · ۲۰۲۲', en: 'Legacy website copy · 2022' },
      href: 'https://joupangas.com/wp-content/uploads/2022/11/catalogue6.pdf',
    },
    {
      code: 'JG / FAN BURNERS',
      title: { fa: 'کاتالوگ مشعل‌های فن جدا', en: 'Separate-fan burner catalogue' },
      description: { fa: 'مستند معرفی بخشی از خانواده مشعل‌های فن جدا، بر اساس فایل عمومی سایت.', en: 'A brochure covering part of the separate-fan burner range, based on the public website file.' },
      detail: { fa: 'نسخه موجود در وب‌سایت قدیمی · ۲۰۲۴', en: 'Legacy website copy · 2024' },
      href: 'https://joupangas.com/wp-content/uploads/2024/06/%DA%A9%D8%A7%D8%AA%D8%A7%D9%84%D9%88%DA%AF-%D9%85%D8%B4%D8%B9%D9%84-%D9%81%D9%86-%D8%AC%D8%AF%D8%A7.pdf',
    },
    {
      code: 'JG / IB SERIES',
      title: { fa: 'کاتالوگ مشعل‌های IB-50 تا IB-1100', en: 'IB-50 to IB-1100 burner catalogue' },
      description: { fa: 'فایل فنی عمومی برای بخشی از سری مشعل‌های IB؛ نسخه و مشخصات باید با اطلاعات جاری شرکت تطبیق داده شود.', en: 'A public technical brochure for part of the IB burner range; revision and specifications should be checked against current company data.' },
      detail: { fa: 'کاتالوگ عمومی سایت', en: 'Public website brochure' },
      href: 'https://joupangas.com/wp-content/uploads/2022/11/IB-50-1100-GL-LN.pdf',
    },
    {
      code: 'JG / FGB SERIES',
      title: { fa: 'کاتالوگ مشعل‌های FGB', en: 'FGB burner catalogue' },
      description: { fa: 'کاتالوگ عمومی سری FGB جهت بررسی اولیه محصول و اطلاعات فنی درج‌شده.', en: 'Public FGB series brochure for an initial review of the product and listed technical information.' },
      detail: { fa: 'کاتالوگ عمومی سایت', en: 'Public website brochure' },
      href: 'https://joupangas.com/wp-content/uploads/2022/10/FGB.pdf',
    },
  ];

  return <>
    <PageIntro locale={locale} number="05 / 07" eyebrow={fa ? 'مرکز منابع فنی' : 'TECHNICAL RESOURCE CENTER'} title={fa ? <>دانش فنی،<br /><em>در دسترس شما.</em></> : <>Engineering resources,<br /><em>within reach.</em></>} description={fa ? 'کاتالوگ‌ها و فایل‌های عمومی قابل دسترس در وب‌سایت فعلی ژوپن گاز را یک‌جا مرور کنید. نسخه‌های قدیمی پیش از استفاده مهندسی باید کنترل شوند.' : 'Browse public brochures and files currently available from the Joupan Gas website. Older revisions must be checked before engineering use.'} />
    <section className="section section--paper"><div className="container">
      <div className="resource-grid" data-stagger>
        {resources.map((item, index) => <article className="resource-card" key={item.code} data-stagger-item>
          <div className="resource-card__top"><span>{item.code}</span><span>{String(index + 1).padStart(2, '0')}</span></div>
          <div className="resource-card__icon"><Icon name="file" size={34} /></div>
          <h2>{localized(item.title, locale)}</h2>
          <p>{localized(item.description, locale)}</p>
          <span className="resource-card__detail">{localized(item.detail, locale)}</span>
          <a className="button button--dark resource-card__link" href={item.href} target="_blank" rel="noreferrer">{fa ? 'مشاهده کاتالوگ PDF' : 'Open PDF catalogue'}<Icon name="external" size={16} /></a>
        </article>)}
      </div>
      <p className="catalog-disclaimer">{fa ? 'این فایل‌ها از نشانی عمومی وب‌سایت فعلی شناسایی شده‌اند. پیش از استناد به مشخصات، ظرفیت‌ها یا نقشه‌ها، نسخه معتبر را از واحد مهندسی ژوپن گاز دریافت و تأیید کنید.' : 'These files were identified at public URLs on the current website. Obtain and verify the current revision with Joupan Gas engineering before relying on specifications, capacities or drawings.'}</p>
    </div></section>
    <section className="section section--dark"><div className="container split-cta"><div><Eyebrow light>{fa ? 'به فایل فنی خاصی نیاز دارید؟' : 'LOOKING FOR A SPECIFIC DOCUMENT?'}</Eyebrow><h2>{fa ? 'برای دریافت اطلاعات به‌روز با شرکت در ارتباط باشید.' : 'Contact the team for current technical documentation.'}</h2><p>{fa ? 'برای دیتاشیت، نقشه یا نسخه معتبر کاتالوگ، درخواست خود را ارسال کنید.' : 'Request an up-to-date datasheet, drawing or approved catalogue revision.'}</p></div><Link className="button button--red" href={`/${locale}/contact`}>{labels[locale].inquiry}<Icon name="arrow" size={17} /></Link></div></section>
  </>;
}

export function AboutPage({ locale }) {
  const fa = locale === 'fa';
  return <>
    <PageIntro locale={locale} number="04 / 07" eyebrow={fa ? 'درباره ژوپن گاز' : 'ABOUT JOUPAN GAS'} title={fa ? <>تجربه تولید،<br /><em>مسئولیت مهندسی.</em></> : <>Manufacturing experience.<br /><em>Engineering responsibility.</em></>} description={fa ? 'اطلاعاتی که در معرفی عمومی فعلی شرکت درباره تاریخچه و حوزه فعالیت آن درج شده است.' : 'A summary of company history and capabilities as described in its current public profile.'} />
    <section className="section section--light"><div className="container about-story-grid"><div className="about-story-grid__image" data-reveal><MediaImage src="https://joupangas.com/wp-content/uploads/2022/06/karkhane1-810x690.jpg" alt={fa ? 'تصویر کارخانه از وب‌سایت فعلی ژوپن گاز' : 'Factory photograph from current Joupan Gas website'} fallback="factory" sizes="(max-width: 900px) 90vw, 48vw" /></div><div data-reveal><Eyebrow>{fa ? 'پیشینه شرکت' : 'COMPANY BACKGROUND'}</Eyebrow><h2>{fa ? 'آغاز فعالیت در سال ۱۳۵۷' : 'Established in 1357 SH'}</h2><p>{fa ? 'در صفحه معرفی فعلی، ژوپن گاز به‌عنوان واحد صنعتی خصوصی فعال در زمینه تحقیقات، طراحی و ساخت مشعل‌های صنعتی و بویلری و خطوط گاز معرفی شده است. همچنین دریافت تأییدیه ساخت مشعل‌های گازسوز از شرکت ملی گاز ایران در سال ۱۳۶۲ ذکر شده است.' : 'The current company profile describes Joupan Gas as a private industrial enterprise involved in research, design and manufacturing of industrial and boiler burners and gas lines. It also refers to an Iran National Gas Company approval for manufacturing gas-fired burners in 1362 SH.'}</p><p className="technical-warning">{fa ? 'تاریخ دقیق تأییدیه در صفحه درباره ما و کاتالوگ قدیمی یکسان نیست؛ تصویر و متن گواهی باید بررسی شود.' : 'The exact approval date differs between the About page and an older catalogue; the original certificate should be checked.'}</p><div className="about-story-grid__facts"><div><strong>۱۳۵۷</strong><span>{fa ? 'سال تأسیس درج‌شده' : 'Year listed online'}</span></div><div><strong>۱۲٬۰۰۰ m²</strong><span>{fa ? 'مساحت اعلام‌شده در سایت' : 'Area stated on the website'}</span></div></div></div></div></section>
    <section className="section section--paper"><div className="container"><SectionHeading eyebrow={fa ? 'حوزه فعالیت' : 'SCOPE OF WORK'} title={fa ? 'طراحی و تولید تجهیزات صنعتی' : 'Industrial equipment design & manufacturing'} description={fa ? 'حوزه‌های زیر در دسته‌بندی‌ها و معرفی فعلی شرکت دیده می‌شوند؛ جزئیات ظرفیت‌ها و دامنه خدمات باید در مرحله تأیید محتوا نهایی شود.' : 'The following scopes appear in the company’s current categories and profile. Exact capacities and service boundaries should be confirmed before publication.'}/><div className="about-capabilities" data-stagger>{productFamilies.map((item) => <div key={item.slug} data-stagger-item><span>{item.code}</span><strong>{localized(item.title, locale)}</strong></div>)}</div></div></section>
  </>;
}

export function ContactPage({ locale }) {
  const fa = locale === 'fa';
  return <>
    <PageIntro locale={locale} number="06 / 07" eyebrow={fa ? 'تماس و درخواست مشاوره' : 'CONTACT & INQUIRY'} title={fa ? <>پروژه خود را<br /><em>با ما مطرح کنید.</em></> : <>Let’s discuss<br /><em>your next project.</em></>} description={fa ? 'برای دریافت اطلاعات محصول یا مطرح‌کردن نیاز فنی، از راه‌های ارتباطی زیر استفاده کنید یا فرم اولیه را تکمیل کنید.' : 'Contact the company for product information or a technical discussion, or fill out the initial inquiry form.'} />
    <section className="section section--paper"><div className="container contact-layout"><div className="contact-info" data-reveal><Eyebrow>{fa ? 'اطلاعات ارتباطی درج‌شده' : 'PUBLISHED CONTACT DETAILS'}</Eyebrow><h2>{fa ? 'با ژوپن گاز در ارتباط باشید.' : 'Connect with Joupan Gas.'}</h2><div className="contact-info__item"><Icon name="pin" size={20}/><div><span>{fa ? 'نشانی' : 'Address'}</span><strong>{companyFacts.address[locale]}</strong></div></div><div className="contact-info__item"><Icon name="phone" size={20}/><div><span>{fa ? 'تلفن' : 'Phone'}</span><a href={`tel:${companyFacts.phone.replaceAll('-', '')}`}>{companyFacts.phone}</a></div></div><div className="contact-info__item"><Icon name="mail" size={20}/><div><span>{fa ? 'ایمیل' : 'Email'}</span><a href={`mailto:${companyFacts.email}`}>{companyFacts.email}</a></div></div><div className="contact-info__item"><Icon name="file" size={20}/><div><span>{fa ? 'فکس' : 'Fax'}</span><strong>{companyFacts.fax}</strong></div></div><div className="contact-info__hours"><span>{fa ? 'ساعات کاری اعلام‌شده' : 'Published working hours'}</span><strong>{companyFacts.hours[locale]}</strong></div><p className="technical-warning">{fa ? 'اطلاعات تماس از سایت فعلی برداشته شده و پیش از انتشار نهایی باید تأیید شود.' : 'Contact details were taken from the current website and must be verified before launch.'}</p></div><div className="contact-form-panel" data-reveal><div className="contact-form-panel__head"><span>JG / INQUIRY DESK</span><strong>{fa ? 'فرم درخواست اولیه' : 'Initial inquiry form'}</strong></div><InquiryForm locale={locale}/></div></div></section>
  </>;
}
