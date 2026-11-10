'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Motion({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add({
      desktop: '(min-width: 1024px) and (hover: hover) and (pointer: fine)',
      compact: '(max-width: 1023px), (hover: none), (pointer: coarse)',
      reduce: '(prefers-reduced-motion: reduce)',
    }, context => {
      const root = scope.current;
      if (!root) return;
      const { desktop, reduce } = context.conditions!;
      root.dataset.motionProfile = reduce ? 'reduced' : desktop ? 'desktop' : 'compact';
      if (reduce) return () => { delete root.dataset.motionProfile; };

      const select = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
      const entrances = new Map<HTMLElement, gsap.core.Tween>();
      const owned = new Set<HTMLElement>();

      // Visible/deep-linked content stays readable; everything also renders
      // in its final state when JavaScript is unavailable.
      function enter(targets: HTMLElement[], vars: gsap.TweenVars, trigger?: HTMLElement) {
        const pending = targets.filter(el => !owned.has(el) && el.getBoundingClientRect().top >= innerHeight * .88);
        if (!pending.length) return;
        pending.forEach(el => owned.add(el));
        const tween = gsap.from(pending, {
          opacity: 0, y: 0, duration: .85,
          stagger: desktop ? .1 : .06, ease: 'power3.out', ...vars,
          scrollTrigger: { trigger: trigger ?? pending[0], start: 'top 88%', once: true },
        });
        pending.forEach(el => entrances.set(el, tween));
      }

      const progress = root.querySelector('.reading-progress');
      if (progress) gsap.fromTo(progress, { scaleX: 0 }, {
        scaleX: 1, ease: 'none', scrollTrigger: {
          trigger: document.documentElement, start: 'top top', end: 'max', scrub: .2,
        },
      });

      const hero = root.querySelector<HTMLElement>('.hero');
      if (hero) {
        const grid = hero.querySelector<HTMLElement>('.hero-grid');
        ScrollTrigger.create({ trigger: hero, start: 'top bottom', end: 'bottom top',
          onToggle: self => { if (grid) grid.dataset.pulsesActive = String(self.isActive); },
        });
      }
      if (hero && desktop) {
        for (const [selector, y] of [['.hero-grid', -36], ['.hero-glows', -90], ['.hero-particles', -140]] as const) {
          gsap.to(hero.querySelector(selector), {
            y, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .5 },
          });
        }
        const particles = hero.querySelectorAll('.hero-particles i');
        const drift = gsap.timeline({ paused: true });
        drift.to(particles, {
          y: index => index % 2 ? -22 : 18,
          x: index => index % 2 ? 8 : -8,
          duration: index => 7 + index * .4, repeat: -1, yoyo: true,
          stagger: .35, ease: 'sine.inOut',
        }, 0);
        drift.to(particles, {
          rotation: index => index % 2 ? 360 : -360,
          duration: index => 28 + index * 2, repeat: -1, ease: 'none',
          transformOrigin: '50% 50%',
        }, 0);
        ScrollTrigger.create({ trigger: hero, start: 'top bottom', end: 'bottom top',
          onToggle: self => { if (self.isActive) drift.play(); else drift.pause(); } });
      }

      select('.section-heading').forEach(heading => {
        const section = heading.closest('section')?.id;
        const styles: Record<string, gsap.TweenVars> = {
          about: { x: desktop ? 28 : 12, stagger: .14 },
          work: { clipPath: 'inset(0% 100% 0% 0%)', opacity: 1, stagger: .12, duration: 1 },
          capabilities: { scale: .94, stagger: .1, transformOrigin: 'left center' },
          'design-systems': { rotationX: desktop ? -35 : 0, y: desktop ? 12 : 0, transformOrigin: 'center bottom', stagger: .12 },
          process: { letterSpacing: '.06em', stagger: .12, duration: 1 },
          experience: { x: desktop ? -32 : 0, stagger: .12 },
        };
        enter(Array.from(heading.children) as HTMLElement[], styles[section ?? ''] ?? { opacity: 0 }, heading);
      });
      select('.project-card').forEach((card, index) => {
        enter([card], { y: desktop ? 48 : 22, scale: desktop ? .97 : 1,
          duration: .9, delay: desktop && index > 0 ? (index % 2 ? 0 : .12) : 0,
          ease: 'power3.out' });
      });

      // Scroll, entrance and hover each own a separate media wrapper.
      select('[data-media]').forEach((frame, index) => {
        const work = !!frame.closest('#work');
        const from = desktop ? (work ? (index === 0 ? 20 : index % 2 ? 32 : -24) : 24) : 8;
        gsap.fromTo(frame.querySelector('.media-travel'), { y: from }, {
          y: -from, ease: 'none', scrollTrigger: {
            trigger: frame, start: 'top 95%', end: 'bottom 5%', scrub: desktop ? .55 : .25,
          },
        });
      });

      enter(select('.service-card'), { y: 30, stagger: .12 });
      enter(select('.product-types > span'), { y: 20, scale: .9, stagger: .07 });
      enter(select('.pillars > div'), { rotationY: desktop ? -20 : 0, transformOrigin: 'left center', stagger: .15 });

      const stage = root.querySelector<HTMLElement>('.system-previews');
      if (stage && desktop && stage.getBoundingClientRect().top >= innerHeight) {
        select('.system-previews .media-frame').forEach((sheet, index) => {
          gsap.from(sheet, {
            x: index === 0 ? 75 : index === 2 ? -75 : 0,
            y: index === 1 ? 65 : 35, rotation: (index - 1) * 7, scale: .9,
            ease: 'power2.out', scrollTrigger: {
              trigger: stage, start: 'top 90%', end: 'top 40%', scrub: .6,
            },
          });
        });
      } else enter(select('.system-previews > div'), { y: 28, stagger: .12 });

      enter(select('.process-grid > li'), { opacity: 0, stagger: .16, duration: .5 });
      select('.step-number').forEach(step => enter([step], { scale: .4, rotation: -90, duration: .7, ease: 'back.out(1.6)' }, step.closest('li') as HTMLElement));
      const process = root.querySelector<HTMLElement>('.process-grid');
      if (process && desktop) gsap.fromTo(process, { '--process-progress': 0 }, {
        '--process-progress': 1, ease: 'none', scrollTrigger: {
          trigger: process, start: 'top 80%', end: 'bottom 45%', scrub: .4,
        },
      });
      enter(select('.ai-grid > div'), { opacity: 0, stagger: .16 });

      enter(select('.portrait'), { opacity: 1, clipPath: 'inset(0% 100% 0% 0% round 24px)', duration: 1.15, ease: 'power3.inOut' });
      enter(select('.bio'), { opacity: 0, duration: .9, stagger: .14 });
      enter(select('.about-facts > div'), { x: 18, stagger: .12 });
      select('.timeline-entry').forEach(entry => enter([entry], { x: desktop ? -30 : 0, y: 20 }));
      select('.credential').forEach(card => enter([card], { opacity: 1, clipPath: 'inset(0% 0% 0% 100% round 20px)' }));

      const line = root.querySelector('.timeline-fill');
      if (line) gsap.fromTo(line, { scaleY: 0 }, {
        scaleY: 1, ease: 'none', scrollTrigger: {
          trigger: root.querySelector('.timeline'), start: 'top 75%', end: 'bottom 55%', scrub: .3,
        },
      });
      enter(select('.contact-heading h2'), { opacity: 1, clipPath: 'inset(100% 0% 0% 0%)', duration: 1.1, ease: 'power4.out' });
      enter(select('.contact-arrow'), { y: 25, rotation: -40, scale: .6, duration: 1.1 });
      enter(select('.contact-card'), { y: 30, stagger: .12 });
      enter(select('.opportunities > div > span'), { scale: .94, stagger: .07 });
      enter(select('.case-meta-card'), { y: 30, stagger: .12 });
      enter(select('.case-cover'), { y: desktop ? 40 : 20, scale: desktop ? .98 : 1, duration: .9 });
      enter(select('.case-overview > .eyebrow'), { opacity: 0, duration: .6 });
      enter(select('.case-overview > div'), { x: desktop ? 28 : 0, duration: .85 });
      enter(select('.case-gallery > .eyebrow'), { opacity: 0, duration: .6 });
      select('.case-figure').forEach(figure => enter([figure], { y: desktop ? 48 : 22, scale: desktop ? .97 : 1, duration: .9 }));
      enter(select('.case-bottom'), { opacity: 0, duration: .75 });
      const footer = document.querySelector<HTMLElement>('.footer');
      if (footer) enter(Array.from(footer.querySelectorAll<HTMLElement>('.footer-main > *')), { y: 25, stagger: .08 }, footer);

      function revealFocused(target: HTMLElement) {
        for (const [el, tween] of entrances) {
          if (el === target || el.contains(target)) tween.progress(1);
        }
      }
      const focus = (event: FocusEvent) => revealFocused(event.target as HTMLElement);
      document.addEventListener('focusin', focus);

      let lenis: Lenis | undefined;
      const tick = (time: number) => lenis?.raf(time * 1000);
      if (desktop) {
        lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false,
          anchors: false, prevent: node => node.closest('dialog') !== null });
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      }
      const anchor = (event: MouseEvent) => {
        if (!lenis || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
        if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
        const url = new URL(link.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
        let target: HTMLElement | null;
        try { target = document.getElementById(decodeURIComponent(url.hash.slice(1))); } catch { return; }
        if (!target) return;
        event.preventDefault();
        history.pushState(null, '', url.hash);
        revealFocused(target);
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        lenis.scrollTo(target, { offset: -96 });
      };
      window.addEventListener('click', anchor);
      let alive = true;
      document.fonts.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
      return () => {
        alive = false;
        delete root.dataset.motionProfile;
        document.removeEventListener('focusin', focus);
        window.removeEventListener('click', anchor);
        gsap.ticker.remove(tick);
        lenis?.off('scroll', ScrollTrigger.update);
        lenis?.destroy();
      };
    });
    return () => mm.revert();
  }, { scope, dependencies: [path], revertOnUpdate: true });

  return <div ref={scope}><div className="reading-progress" aria-hidden="true"/>{children}</div>;
}
