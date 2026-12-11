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
