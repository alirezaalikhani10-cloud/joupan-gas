'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MediaImage } from './media-image';
import { Icon } from './icon';

const slides = [
  {
    id: 'top-lance',
    number: '01',
    code: 'JG / PROJECT 2026',
    category: { fa: 'پروژه مهندسی · صنایع فولاد', en: 'ENGINEERING PROJECT · STEEL INDUSTRY' },
    kicker: { fa: 'دانش فنی و ساخت داخل', en: 'ENGINEERING & LOCAL MANUFACTURING' },
    title: { fa: ['ساخت تاپ‌لنس', 'واحد گاززدایی فولاد'], en: ['TOP-Lance manufacturing', 'for steel degassing'] },
    description: {
      fa: 'دستیابی به دانش فنی و ساخت تاپ‌لنس واحد گاززدایی فولاد مبارکه؛ یکی از پروژه‌های شاخص معرفی‌شده در وب‌سایت ژوپن گاز.',
      en: 'Engineering know-how and manufacturing of the TOP-Lance for Mobarakeh Steel’s degassing unit, a featured project reported by Joupan Gas.',
    },
    tags: { fa: ['فولاد مبارکه', 'گاززدایی RH', 'ساخت صنعتی'], en: ['Mobarakeh Steel', 'RH degassing', 'Industrial manufacturing'] },
    image: 'https://joupangas.com/wp-content/uploads/2026/02/Top-lance-mobarakeh-1.jpg',
    alt: { fa: 'تجهیز تاپ‌لنس واحد گاززدایی فولاد مبارکه', en: 'TOP-Lance equipment for Mobarakeh Steel RH degassing unit' },
    fallback: 'factory',
    foot: { fa: 'پروژه‌محوری · مهندسی · ساخت', en: 'PROJECT DELIVERY · ENGINEERING · BUILD' },
    primary: { fa: 'مشاهده پروژه', en: 'Explore the project' },
    primaryHref: '/projects',
    secondary: { fa: 'درخواست مشاوره', en: 'Engineering inquiry' },
    secondaryHref: '/contact',
  },
  {
    id: 'industrial-burners',
    number: '02',
    code: 'JG / COMBUSTION SYSTEMS',
    category: { fa: 'مشعل‌های صنعتی', en: 'INDUSTRIAL BURNERS' },
    kicker: { fa: 'راهکارهای احتراق برای فرایندهای تولید', en: 'COMBUSTION FOR INDUSTRIAL PROCESSES' },
    title: { fa: ['طراحی و تولید', 'مشعل‌های صنعتی'], en: ['Industrial burner', 'design & manufacturing'] },
    description: {
      fa: 'تولید انواع مشعل صنعتی در ظرفیت‌های مختلف برای صنایع فولاد، نیروگاهی، پتروشیمی، پالایشگاهی، نفت و گاز؛ در کنار تجهیزات هوای صنعتی.',
      en: 'Industrial burners in a range of capacities for steel, power, petrochemical, refinery, oil and gas applications, alongside industrial air equipment.',
    },
    tags: { fa: ['تک‌سوخت', 'دوگانه‌سوز', 'چندسوخته'], en: ['Single-fuel', 'Dual-fuel', 'Multi-fuel'] },
    image: 'https://joupangas.com/wp-content/uploads/2022/08/slider5.png',
    alt: { fa: 'تصویر مشعل و سیستم احتراق صنعتی از وب‌سایت ژوپن گاز', en: 'Industrial burner and combustion system from the Joupan Gas website' },
    fallback: 'burner',
    foot: { fa: 'احتراق صنعتی · ظرفیت‌های متنوع', en: 'INDUSTRIAL COMBUSTION · MULTIPLE CAPACITIES' },
    primary: { fa: 'مشاهده محصولات', en: 'Explore products' },
    primaryHref: '/products',
    secondary: { fa: 'درخواست مشاوره', en: 'Engineering inquiry' },
    secondaryHref: '/contact',
  },
  {
    id: 'boiler-burners',
    number: '03',
    code: 'JG / BOILER BURNERS',
    category: { fa: 'مشعل‌های بویلری', en: 'BOILER BURNERS' },
    kicker: { fa: 'طراحی متناسب با نوع سوخت و کاربرد', en: 'DESIGNED AROUND FUEL & APPLICATION' },
    title: { fa: ['مشعل‌های بویلری', 'برای کاربردهای حرارتی'], en: ['Boiler burners', 'for thermal applications'] },
    description: {
      fa: 'طراحی و تولید مشعل در ظرفیت‌های مختلف؛ گازسوز، گازوئیل‌سوز، مازوت‌سوز، دوگانه‌سوز و چندسوخته برای دیگ بخار، روغن داغ و آب گرم.',
      en: 'Burners in a range of capacities: gas, light-oil, heavy-oil, dual-fuel and multi-fuel configurations for steam, thermal-oil and hot-water boilers.',
    },
    tags: { fa: ['دیگ بخار', 'روغن داغ', 'آب گرم'], en: ['Steam boilers', 'Thermal oil', 'Hot water'] },
    image: 'https://joupangas.com/wp-content/uploads/2022/06/Group-40%402xwpmonsterco-min.png',
    alt: { fa: 'مجموعه مشعل بویلری از آرشیو سایت ژوپن گاز', en: 'Boiler burner assembly from the Joupan Gas website archive' },
    fallback: 'burner',
    foot: { fa: 'مشعل بویلری · انتخاب بر اساس کاربرد', en: 'BOILER BURNERS · APPLICATION-LED SELECTION' },
    primary: { fa: 'مشاهده مشعل‌های بویلری', en: 'Explore boiler burners' },
    primaryHref: '/products/boiler-burners',
    secondary: { fa: 'درخواست مشاوره', en: 'Engineering inquiry' },
    secondaryHref: '/contact',
  },
  {
    id: 'gas-lines',
    number: '04',
    code: 'JG / GAS INFRASTRUCTURE',
    category: { fa: 'خطوط و تجهیزات گاز', en: 'GAS LINES & EQUIPMENT' },
    kicker: { fa: 'از تأمین تا کنترل فشار گاز', en: 'FROM SUPPLY TO PRESSURE CONTROL' },
    title: { fa: ['خطوط گاز و', 'ایستگاه‌های تقلیل فشار'], en: ['Gas lines &', 'pressure reduction stations'] },
    description: {
      fa: 'طراحی و تولید خطوط گاز و ایستگاه‌های تقلیل فشار، به‌عنوان یکی از حوزه‌های فعالیت معرفی‌شده در وب‌سایت ژوپن گاز.',
      en: 'Gas lines and pressure-reduction stations, listed among the engineering and manufacturing capabilities of Joupan Gas.',
    },
    tags: { fa: ['خطوط گاز', 'کنترل فشار', 'تجهیزات صنعتی'], en: ['Gas lines', 'Pressure control', 'Industrial systems'] },
    image: 'https://joupangas.com/wp-content/uploads/2023/03/slider6.png',
    alt: { fa: 'خط و تجهیزات گاز صنعتی در کارخانه', en: 'Industrial gas line and equipment in a factory' },
    fallback: 'factory',
    foot: { fa: 'زیرساخت گاز · تجهیزات فرایندی', en: 'GAS INFRASTRUCTURE · PROCESS EQUIPMENT' },
    primary: { fa: 'مشاهده محصولات', en: 'Explore products' },
    primaryHref: '/products/gas-systems',
    secondary: { fa: 'درخواست مشاوره', en: 'Engineering inquiry' },
    secondaryHref: '/contact',
  },
  {
    id: 'industrial-air',
    number: '05',
    code: 'JG / INDUSTRIAL AIR',
    category: { fa: 'دمنده و مکنده صنعتی', en: 'INDUSTRIAL BLOWERS & EXHAUSTERS' },
    kicker: { fa: 'طراحی سفارشی بر اساس نیاز مشتری', en: 'CUSTOM-DESIGNED FOR CUSTOMER NEEDS' },
    title: { fa: ['دمنده و مکنده', 'برای هوای صنعتی'], en: ['Blowers & exhausters', 'for industrial air systems'] },
    description: {
      fa: 'طراحی انواع دمنده و مکنده صنعتی به‌صورت سفارشی و متناسب با درخواست مشتری، در ظرفیت‌های مختلف.',
      en: 'Custom design of industrial blowers and exhausters, developed around customer requirements and supplied across different capacities.',
    },
    tags: { fa: ['طراحی سفارشی', 'ظرفیت‌های متنوع', 'هوای صنعتی'], en: ['Custom design', 'Multiple capacities', 'Industrial air'] },
    image: 'https://joupangas.com/wp-content/uploads/2022/06/slider4.png',
    alt: { fa: 'تجهیزات دمنده و پروانه صنعتی از آرشیو سایت ژوپن گاز', en: 'Industrial blower and impeller equipment from the Joupan Gas website archive' },
    fallback: 'air',
    foot: { fa: 'هوای صنعتی · طراحی بر اساس سفارش', en: 'INDUSTRIAL AIR · MADE TO REQUIREMENT' },
    primary: { fa: 'مشاهده تجهیزات هوای صنعتی', en: 'Explore air equipment' },
    primaryHref: '/products/air-equipment',
    secondary: { fa: 'ثبت نیاز فنی', en: 'Share requirements' },
    secondaryHref: '/contact',
  },
  {
    id: 'atmospheric-burners',
    number: '06',
    code: 'JG / ATMOSPHERIC BURNERS',
    category: { fa: 'مشعل‌های اتمسفریک', en: 'ATMOSPHERIC BURNERS' },
    kicker: { fa: 'راهکار حرارتی برای صنایع کوچک و متوسط', en: 'THERMAL SOLUTIONS FOR SMALL & MID-SIZE INDUSTRY' },
    title: { fa: ['مشعل‌های اتمسفریک', 'با سوخت گاز'], en: ['Atmospheric burners', 'for gas applications'] },
    description: {
      fa: 'طراحی و تولید مشعل‌های اتمسفریک در ظرفیت‌های مختلف، با قابلیت استفاده از گاز طبیعی و گاز مایع برای مصارف صنایع کوچک و متوسط.',
      en: 'Atmospheric burners in a range of capacities, using natural gas or LPG for small and medium-scale industrial applications.',
    },
    tags: { fa: ['گاز طبیعی', 'گاز مایع', 'صنایع کوچک و متوسط'], en: ['Natural gas', 'LPG', 'Small & mid-size industry'] },
    image: 'https://joupangas.com/wp-content/uploads/2022/06/slider3.png',
    alt: { fa: 'مشعل اتمسفریک از مجموعه محصولات ژوپن گاز', en: 'Atmospheric burner from the Joupan Gas product range' },
    fallback: 'burner',
    foot: { fa: 'مشعل اتمسفریک · کاربردهای متنوع', en: 'ATMOSPHERIC BURNERS · MULTIPLE APPLICATIONS' },
    primary: { fa: 'مشاهده محصولات', en: 'Explore products' },
    primaryHref: '/products/atmospheric-burners',
    secondary: { fa: 'درخواست مشاوره', en: 'Engineering inquiry' },
    secondaryHref: '/contact',
  },
];

function localized(value, locale) {
  return value[locale] || value.fa || value.en;
}

function SliderArrow({ direction = 'next' }) {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true">
      <path d={direction === 'next' ? 'M4.5 12h14m-6.5-6.5 6.5 6.5-6.5 6.5' : 'M19.5 12h-14m6.5-6.5L5.5 12l6.5 6.5'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HeroSlider({ locale = 'fa' }) {
  const fa = locale === 'fa';
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const interacting = hovering || focusWithin;
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const rootRef = useRef(null);
  const contentRef = useRef(null);
  const visualRef = useRef(null);
  const lockedRef = useRef(false);

  const activeSlide = slides[activeIndex];
  const goTo = useCallback((targetIndex) => {
    const nextIndex = (targetIndex + slides.length) % slides.length;
    if (nextIndex === activeIndex || lockedRef.current) return;

    if (reducedMotion || !contentRef.current || !visualRef.current) {
      setActiveIndex(nextIndex);
      return;
    }

    lockedRef.current = true;
    gsap.killTweensOf([contentRef.current, visualRef.current]);
    gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      onComplete: () => {
        setActiveIndex(nextIndex);
        lockedRef.current = false;
      },
    })
      .to(contentRef.current, { autoAlpha: 0, y: 13, duration: 0.24 })
      .to(visualRef.current, { autoAlpha: 0.34, scale: 0.985, duration: 0.3 }, 0);
  }, [activeIndex, reducedMotion]);

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const previous = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener?.('change', sync);
    return () => media.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => setPageVisible(document.visibilityState === 'visible');
    onVisibilityChange();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    if (paused || interacting || reducedMotion || !pageVisible) return undefined;
    const timer = window.setTimeout(next, 7600);
    return () => window.clearTimeout(timer);
  }, [activeIndex, paused, interacting, reducedMotion, pageVisible, next]);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.68, ease: 'power3.out', clearProps: 'transform' });
      gsap.fromTo(visualRef.current, { autoAlpha: 0.72, scale: 0.99 }, { autoAlpha: 1, scale: 1, duration: 0.82, ease: 'power2.out', clearProps: 'transform' });
      const heroImage = visualRef.current?.querySelector('.media-frame__image');
      if (heroImage) gsap.fromTo(heroImage, { scale: 1.075 }, { scale: 1, duration: 1.25, ease: 'power2.out', clearProps: 'transform' });
      gsap.fromTo('.hero-slider__tag', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.06, delay: 0.14, ease: 'power2.out' });
      gsap.fromTo('.hero__visual-note', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.45, delay: 0.18, ease: 'power2.out' });
    }, rootRef);
    return () => ctx.revert();
  }, [activeIndex, reducedMotion]);

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
  };

  return (
    <section
      className="hero hero-slider"
      ref={rootRef}
      aria-roledescription={fa ? 'اسلایدر' : 'carousel'}
      aria-label={fa ? 'معرفی توانمندی‌ها و محصولات ژوپن گاز' : 'Joupan Gas capabilities and products'}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === (fa ? 'ArrowLeft' : 'ArrowRight')) { event.preventDefault(); next(); }
        if (event.key === (fa ? 'ArrowRight' : 'ArrowLeft')) { event.preventDefault(); previous(); }
      }}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setFocusWithin(true)}
      onBlurCapture={handleBlur}
    >
      <div className="hero__backdrop" />
      <div className="hero-slider__ambient" aria-hidden="true" />
      <div className="container hero__grid hero-slider__grid">
        <div className="hero__copy hero-slider__copy" ref={contentRef}>
          <span className="hero__kicker hero-slider__kicker" data-hero-kicker><i />{localized(activeSlide.kicker, locale)}</span>
          <div className="hero-slider__code"><span>{activeSlide.code}</span><span>{activeSlide.number} / 06</span></div>
          <div aria-live={paused || interacting ? 'polite' : 'off'} aria-atomic="true">
            <h1 data-hero-title>
              {activeSlide.title[locale][0]}<br />
              <em>{activeSlide.title[locale][1]}</em>
            </h1>
            <p data-hero-copy>{localized(activeSlide.description, locale)}</p>
          </div>
          <div className="hero-slider__tags" aria-label={fa ? 'موضوعات اسلاید' : 'Slide topics'}>
            {localized(activeSlide.tags, locale).map((tag) => <span className="hero-slider__tag" key={tag}>{tag}</span>)}
          </div>
          <div className="hero__actions" data-hero-actions>
            <Link href={`/${locale}${activeSlide.primaryHref}`} className="button button--red">
              {localized(activeSlide.primary, locale)}<Icon name="arrow" size={17} />
            </Link>
            <Link href={`/${locale}${activeSlide.secondaryHref}`} className="button button--outline-light">
              {localized(activeSlide.secondary, locale)}<Icon name="arrow" size={16} />
            </Link>
          </div>
          <div className="hero__microcopy" data-hero-copy>
            <span>{fa ? '۱۳۵۷' : 'EST. 1357 SH'}</span><i />{fa ? 'تجربه در طراحی و ساخت صنعتی' : 'Industrial design & manufacturing experience'}
          </div>
        </div>

        <div className="hero__visual hero-slider__visual" ref={visualRef} data-hero-index>
          <div className="hero__image hero-slider__image" data-hero-image>
            <MediaImage key={activeSlide.id} src={activeSlide.image} alt={localized(activeSlide.alt, locale)} priority={activeIndex === 0} fallback={activeSlide.fallback} sizes="(max-width: 900px) 100vw, 52vw" />
            <div className="hero__image-shade" />
            <div className="hero-slider__image-overlay">
              <span>{activeSlide.code}</span>
              <strong>{localized(activeSlide.category, locale)}</strong>
            </div>
          </div>
          <div className="hero__visual-note"><span>{activeSlide.number} / 06</span><span>{localized(activeSlide.category, locale)}</span></div>
          <div className="hero__vertical-label">JOUPAN GAS / THERMAL ENGINEERING</div>
          <div className="hero__crosshair" aria-hidden="true"><span /><span /></div>
        </div>
      </div>

      <div className="hero__bottom container hero-slider__bottom">
        <span className="hero-slider__footnote">{localized(activeSlide.foot, locale)}</span>
        <div className="hero-slider__controls" aria-label={fa ? 'کنترل اسلایدر' : 'Slider controls'}>
          <span className="hero-slider__current">{activeSlide.number}<i>/</i>06</span>
          <div className="hero-slider__segments" role="group" aria-label={fa ? 'انتخاب اسلاید' : 'Choose slide'}>
            {slides.map((slide, index) => (
              <button
                className={`hero-slider__segment ${index === activeIndex ? 'is-active' : ''}`}
                key={slide.id}
                type="button"
                aria-label={`${fa ? 'اسلاید' : 'Slide'} ${index + 1}: ${localized(slide.category, locale)}`}
                aria-pressed={index === activeIndex}
                onClick={() => goTo(index)}
              ><span /></button>
            ))}
          </div>
          <button className="hero-slider__control" type="button" onClick={previous} aria-label={fa ? 'اسلاید قبلی' : 'Previous slide'}>
            <SliderArrow direction="previous" />
          </button>
          <button className="hero-slider__control" type="button" onClick={next} aria-label={fa ? 'اسلاید بعدی' : 'Next slide'}>
            <SliderArrow direction="next" />
          </button>
          <button className="hero-slider__control hero-slider__pause" type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? (fa ? 'پخش اسلایدر' : 'Play slider') : (fa ? 'توقف اسلایدر' : 'Pause slider')} aria-pressed={paused}>
            {paused ? <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg> : <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM14 5h4v14h-4z" /></svg>}
          </button>
        </div>
        <a href="#capabilities"><span className="scroll-dot" />{fa ? 'برای کشف بیشتر اسکرول کنید' : 'SCROLL TO EXPLORE'}</a>
        <span className="hero__coordinates">{fa ? 'اصفهان / ایران' : 'ISFAHAN / IRAN'}</span>
      </div>
    </section>
  );
}
