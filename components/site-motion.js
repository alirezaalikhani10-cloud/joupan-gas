'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function SiteMotion({ children }) {
  const root = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const hero = root.current?.querySelector('[data-hero]');
      if (hero) {
        const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
        timeline
          .from(hero.querySelectorAll('[data-hero-kicker]'), { autoAlpha: 0, y: 18, duration: 0.55 })
          .from(hero.querySelectorAll('[data-hero-title]'), { autoAlpha: 0, y: 34, duration: 0.82 }, '-=0.22')
          .from(hero.querySelectorAll('[data-hero-copy], [data-hero-actions]'), { autoAlpha: 0, y: 20, duration: 0.58, stagger: 0.1 }, '-=0.35')
          .from(hero.querySelectorAll('[data-hero-index]'), { autoAlpha: 0, x: 18, duration: 0.6 }, '-=0.5');

        const image = hero.querySelector('[data-hero-image]');
        if (image && window.matchMedia('(min-width: 900px)').matches) {
          gsap.to(image, {
            yPercent: 7,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.7 },
          });
        }
      }

      root.current?.querySelectorAll('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          autoAlpha: 0,
          y: 26,
          duration: 0.72,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });

      root.current?.querySelectorAll('[data-stagger]').forEach((group) => {
        const items = group.querySelectorAll('[data-stagger-item]');
        if (!items.length) return;
        gsap.from(items, {
          autoAlpha: 0,
          y: 22,
          stagger: 0.1,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: { trigger: group, start: 'top 86%', once: true },
        });
      });

      root.current?.querySelectorAll('[data-draw-line]').forEach((line) => {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: 'right center',
          duration: 1.05,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: line, start: 'top 90%', once: true },
        });
      });
    });

    return () => media.revert();
  }, { scope: root });

  return <div ref={root} className="motion-root">{children}</div>;
}
