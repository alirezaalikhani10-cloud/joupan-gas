# Joupan Gas — Landing Page Creative & GSAP Motion Specification

## Creative premise: “Heat. Precision. Engineering.”

The landing page should behave like a hook: immediately communicate industrial seriousness, then prove capability with real equipment, a documented project, a recognizable product range and a clear engineering inquiry path. Avoid generic corporate stock photos, random counters, fake customer logos, autoplay sound and unnecessary scroll-jacking.

## Hero concept

**Visual:** full-bleed, high-contrast real image of a burner/furnace/industrial production process. Use the existing flame image only as a temporary art-direction reference. For the final release, prioritize a real photo from the Joupan factory or a specific product. Add a restrained dark graphite overlay and a thin red technical line or measurement grid.

**Persian headline draft:**

> مهندسی حرارت، از طراحی تا ساخت

Supporting copy draft:

> طراحی و ساخت مشعل‌های صنعتی و بویلری و تجهیزات هوای صنعتی برای فرایندهای تولیدی؛ با تمرکز بر راهکار متناسب با نیاز هر پروژه.

**English headline draft:**

> Thermal Engineering. From Design to Manufacturing.

Supporting copy draft:

> Industrial and boiler burners, combustion systems and industrial air equipment engineered around real process requirements.

**Primary CTA:** درخواست مشاوره فنی / Request Engineering Consultation

**Secondary CTA:** مشاهده محصولات / Explore Products

Below the headline: one short evidence statement, such as “تأسیس ۱۳۵۷” / “Established 1978” only after checking the company-approved Gregorian conversion and current brand records. Do not repeat the unverified “44 years” statement.

## Landing-page narrative / section order

1. Hero and primary CTA.
2. Proof band with only verified metrics (establishment year, factory area, approvals, project count). Hide any metric not approved.
3. Featured engineering proof: Mobarakeh Steel TOP-Lance case-study teaser. Use a real clean project photo when obtained; use the current newspaper clipping only within news context.
4. Product systems: industrial burners, boiler burners, atmospheric burners, blowers/exhausters/impellers, hot-air generators and gas systems.
5. Industry solutions: steel & metals, cement & kilns, power generation, oil & gas, petrochemical/refinery, process heating and drying.
6. Engineering / manufacturing journey: requirement → design → manufacturing → test → installation / commissioning (show only the real capabilities the company confirms).
7. Selected products with model code, application and “view technical data” action.
8. Customer / partner strip only after relationship and logo-use permission checks.
9. Latest exhibition/news cards.
10. Final high-contrast RFQ section with a short qualification form.

## GSAP animation language

Use GSAP Core + ScrollTrigger, integrated through `@gsap/react` and `useGSAP()` for React / Next.js cleanup. Use `gsap.matchMedia()` to build separate desktop/mobile behavior and respect `(prefers-reduced-motion: reduce)`. ScrollTrigger supports trigger, scrub, pin and responsive media queries; it does not require overriding native scroll.

### Animation plan

| Section | Animation | Intensity |
|---|---|---|
| Hero | Text/CTA stagger fade-up; background image very slow scale from 1.04 to 1.0; a thin red technical rule draws in | Strong first impression, only once |
| Proof band | Values fade/slide in as a group; counters only if verified numeric facts | Subtle |
| TOP-Lance feature | Two-column reveal: photo mask/clip reveal, title and engineering facts stagger in | Medium |
| Product cards | Staggered opacity + y 18–24px when entering viewport; hover image translates/scales a few percent | Subtle |
| Industry grid | Small stagger and active underline / edge accent | Subtle |
| Engineering process | A thin SVG line draws across the steps; each step enters in sequence | Medium |
| Final inquiry CTA | Background image remains stable; heading and form fields reveal calmly | Subtle |

### Guardrails

- Do not pin multiple long sections. At most one short desktop-only pin, and only if it materially improves the story.
- No scroll-smoothing plugin by default; keep native scroll behavior.
- Do not animate layout properties such as width/height/top/left continuously; prefer transform and opacity. Use clip-path sparingly and test on mobile.
- Use one entrance animation per content group; avoid re-triggering on every tiny scroll movement.
- Do not block interaction while an animation runs. CTA buttons must be immediately usable.
- Reserve image dimensions / aspect ratios to prevent layout shift. Lazy-load below-the-fold photos and use responsive WebP/AVIF derivatives.
- Avoid heavy SplitText / DrawSVG features unless the project confirms the needed GSAP plugin licensing/availability. Use CSS masks, simple SVG stroke animation and text wrappers if sufficient.
- Disable parallax, pinning and scrub effects on small screens or reduced-motion preference. Replace with immediate/static states or a short opacity transition.
- Test RTL and LTR separately. Motion direction must feel natural for both reading directions.
- Keep all important text visible if JS fails; animation must enhance content, not hide it.

## Suggested React / Next.js setup (implementation note)

Install `gsap` and `@gsap/react`. Register `ScrollTrigger`. Use `useGSAP()` scoped to a component ref and return `mm.revert()` for media-query changes. Example architecture (adapt after repository inspection):

```jsx
'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroMotion() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 900px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      ({ conditions }) => {
        const { desktop, reduceMotion } = conditions;
        if (reduceMotion) return;

        const intro = gsap.timeline();
        intro
          .from('[data-hero-kicker]', { autoAlpha: 0, y: 12, duration: 0.45 })
          .from('[data-hero-title-line]', { autoAlpha: 0, y: 28, stagger: 0.12, duration: 0.7 }, '-=0.15')
          .from('[data-hero-copy], [data-hero-actions]', {
            autoAlpha: 0,
            y: 18,
            stagger: 0.12,
            duration: 0.55,
          }, '-=0.25');

        if (desktop) {
          gsap.to('[data-hero-image]', {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }
      },
      root
    );

    return () => mm.revert();
  }, { scope: root });

  return <section ref={root}>{/* accessible hero content remains in the DOM */}</section>;
}
```

Note: This is a starter pattern, not production-ready code. Verify GSAP / @gsap/react versions, selector scoping and lifecycle against the actual repository, and implement a no-JS visible fallback.


## Visual direction refinement — 9 December 2026

The homepage is now dark-first rather than alternating with broad white sections. Use deep graphite (`#0c1115` / `#12191e`), steel-gray elevated panels, controlled red (`#bd2732`) and warm ember (`#e58b56`) highlights. Hero uses a local, low-contrast generated flame / industrial furnace background at `public/images/joupan-flame-background.webp`, layered with directional dark gradients to preserve text contrast in both RTL and LTR. The separate hero image is now an industrial-equipment image rather than another flame image. Maintain the same dark palette through proof strip, company preview, product cards, industry tiles, process, news and final inquiry CTA. Avoid pure black, pure-white panels, neon glows and excessive parallax.
