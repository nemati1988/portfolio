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

      const select = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
      const entrances = new Map<HTMLElement, gsap.core.Tween>();
      const owned = new Set<HTMLElement>();
      const home = root.querySelector<HTMLElement>('.portfolio-home');
      let lenis: Lenis | undefined;
      const anchor = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (!(event.target instanceof Element)) return;
        const link = event.target.closest<HTMLAnchorElement>('a[href]');
        if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
        const url = new URL(link.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
        let target: HTMLElement | null;
        try { target = document.getElementById(decodeURIComponent(url.hash.slice(1))); } catch { return; }
        if (!target) return;
        event.preventDefault();
        if (location.hash !== url.hash) history.pushState(history.state ?? {}, '', url.hash);
        revealFocused(target);
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        if (lenis) lenis.scrollTo(target, { offset: -96, immediate: event.detail === 0 });
        else target.scrollIntoView({block:'start',behavior:'instant'});
      };
      window.addEventListener('click', anchor);
      if (reduce) return () => {
        window.removeEventListener('click', anchor);
        delete root.dataset.motionProfile;
      };


      // Visible/deep-linked content stays readable; everything also renders
      // in its final state when JavaScript is unavailable.
      function enter(targets: HTMLElement[], vars: gsap.TweenVars, trigger?: HTMLElement, id?: string) {
        const pending = targets.filter(el => !owned.has(el) && el.getBoundingClientRect().top >= innerHeight * .88);
        if (!pending.length) return;
        pending.forEach(el => owned.add(el));
        const {duration = home ? .52 : .85, stagger = .065, ease = 'power2.out', delay = 0, ...from} = vars;
        const initial = {opacity: home ? 1 : 0, y: 0, ...from};
        const final: gsap.TweenVars = {};
        for (const key of ['x','y','rotation','rotationX','rotationY']) if (key in initial) final[key] = 0;
        if ('scale' in initial) final.scale = 1;
        if ('opacity' in initial) final.opacity = 1;
        if ('clipPath' in initial) final.clipPath = 'inset(0% 0% 0% 0%)';
        if ('filter' in initial) final.filter = 'blur(0px)';
        const tween = gsap.fromTo(pending, initial, {
          ...final, duration, stagger, ease, delay,
          clearProps: 'transform,transformOrigin,opacity,clipPath,filter',
          scrollTrigger: { id, trigger: trigger ?? pending[0], start: 'top 88%', once: true },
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
      let heroActive = false;
      let floatingParticles: gsap.core.Timeline | undefined;
      const syncHeroPlayback = () => {
        if (!hero) return;
        const running = heroActive && !document.hidden;
        hero.dataset.motionPaused = String(!running);
        const grid = hero.querySelector<HTMLElement>('.hero-grid');
        if (grid) grid.dataset.pulsesActive = String(running);
        floatingParticles?.paused(!running);
      };
      if (hero) {
        const pulseTrigger = ScrollTrigger.create({ trigger: hero, start: 'top bottom', end: 'bottom top',
          onToggle: self => { heroActive = self.isActive; syncHeroPlayback(); },
        });
        // Apply the initial state too: a restored page may already be inside
        // this range without crossing a trigger boundary after setup.
        heroActive = !!pulseTrigger.isActive;
        syncHeroPlayback();
        document.addEventListener('visibilitychange', syncHeroPlayback);
      }
      if (hero && desktop) {
        for (const [selector, y] of [['.hero-grid', -36], ['.hero-glows', -90], ['.hero-particles', -140]] as const) {
          gsap.to(hero.querySelector(selector), {
            y, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .5 },
          });
        }
        const particles = hero.querySelectorAll('.hero-particles i');
        const drift = gsap.timeline({ paused: true });
        floatingParticles = drift;
        drift.to(particles, {
          y: index => index % 2 ? -22 : 18,
          x: index => index % 2 ? 8 : -8,
          duration: index => 4.5 + index * .3, repeat: -1, yoyo: true,
          stagger: .35, ease: 'sine.inOut',
        }, 0);
        drift.to(particles, {
          rotation: index => index % 2 ? 360 : -360,
          duration: index => 18 + index * 1.5, repeat: -1, ease: 'none',
          transformOrigin: '50% 50%',
        }, 0);
        syncHeroPlayback();
      }

      // Each section has a distinct visual material. Text remains in normal
      // document order, and nothing already visible is hidden at setup.
      if (home) {
        const heading = (id: string) => select(`#${id} .section-heading h2`);
        enter(heading('about'), {x: desktop ? 12 : 0, duration: .5}, undefined, 'about-heading');
        enter(select('.portrait'), {
          clipPath: desktop ? 'inset(0% 100% 0% 0% round 20px)' : 'inset(0% 0% 12% 0% round 20px)',
          y: desktop ? 10 : 6, duration: .65, ease: 'power3.out',
        }, undefined, 'about-portrait');
        enter(select('.about-facts > div'), {y: 8, stagger: .07, duration: .45}, undefined, 'about-facts');

        enter(heading('experience'), {opacity: .85, duration: .4}, undefined, 'experience-heading');
        select('.timeline-entry').forEach((entry, index) => {
          enter([entry], {x: desktop ? -16 : -8}, undefined, `experience-role-${index}`);
          const marker = entry.querySelector<HTMLElement>('.timeline-marker');
          if (marker) enter([marker], {scale: .65, duration: .45}, entry, `experience-marker-${index}`);
        });
        select('.credential').forEach((card, index) => enter([card], {
          x: desktop ? 64 : 32, opacity: .35,
          clipPath: 'inset(0% 0% 0% 18% round 16px)',
          duration: .75, ease: 'power3.out',
        }, undefined, `experience-credential-${index}`));

        enter(heading('work'), {clipPath:'inset(0% 100% 0% 0%)', duration:.56}, undefined, 'work-heading');
        enter(heading('capabilities'), {y: 10, duration:.48}, undefined, 'services-heading');
        const services = select('.service-card');
        services.forEach((card,index) => enter([card], {
          y: desktop ? 44 : 28, rotation: (index % 3 - 1) * (desktop ? 4 : 2),
          transformOrigin: 'center bottom', opacity: .5,
          duration: .8, ease: 'power3.out', delay: desktop ? (index % 3) * .09 : 0,
        }, desktop ? services[Math.floor(index / 3) * 3] : undefined, `service-${index}`));

        enter(heading('process'), {clipPath:'inset(0% 0% 100% 0%)',y:6,duration:.5}, undefined, 'process-heading');
        select('.process-grid > li').forEach((step,index) => {
          enter([step], {y:desktop?10:6,duration:.48}, undefined, `process-step-${index}`);
          const marker = step.querySelector<HTMLElement>('.process-marker');
          if(marker) enter([marker], {scale:.65,duration:.45}, step, `process-marker-${index}`);
        });
        enter(select('.ai-area > h3'), {x:desktop?12:0,duration:.45}, undefined, 'ai-heading');
        select('.ai-card').forEach((card,index) => enter([card], {
          clipPath: index % 2 ? 'inset(0% 0% 0% 100% round 16px)' : 'inset(0% 100% 0% 0% round 16px)',
          x: (index % 2 ? 1 : -1) * (desktop ? 32 : 18),
          duration: .8, ease: 'power3.out',
        }, undefined, `ai-card-${index}`));

        enter(select('.contact-heading h2'), {clipPath:'inset(0% 0% 12% 0%)',y:10,duration:.55}, undefined, 'contact-heading');
        enter(select('.contact-arrow'), {rotation:-12,scale:.92,duration:.6,ease:'power3.out'}, undefined, 'contact-action');
        select('.contact-card').forEach((card,index) => enter([card], {
          clipPath: 'inset(30% 0% 0% 0% round 16px)',
          y: desktop ? 48 : 28, opacity: .3, duration: .8,
          ease: 'power3.out', delay: desktop ? index * .1 : 0,
        }, undefined, `contact-card-${index}`));
        enter(select('.opportunities > h3'), {opacity:.85,duration:.4}, undefined, 'contact-opportunities');
        enter(select('.opportunities > div > span'), {scale:.94,duration:.4,stagger:.04}, undefined, 'contact-tags');
        const glow=root.querySelector('.contact-glow');
        const contact=root.querySelector<HTMLElement>('#contact');
        if(desktop && glow && contact) gsap.fromTo(glow,{y:16},{y:-16,ease:'none',scrollTrigger:{id:'contact-glow',trigger:contact,start:'top bottom',end:'bottom top',scrub:.45}});
        const header=document.querySelector<HTMLElement>('.header-inner');
        if(header && window.scrollY<24) gsap.fromTo(header,{opacity:.85},{opacity:1,duration:.42,clearProps:'opacity',ease:'power2.out'});
      }

      select('.project-card').forEach((card, index) => {
        enter([card], home ? {
          y: desktop ? 72 : 40, scale: desktop ? .94 : .97,
          rotationX: desktop ? 7 : 0, transformPerspective: 1000,
          transformOrigin: 'center bottom', opacity: .4,
          duration: .9, ease: 'power3.out',
          delay: desktop && index > 0 && index % 2 === 0 ? .1 : 0,
        } : {y: desktop ? 18 : 8, scale: desktop ? .99 : 1, duration: .56, ease: 'power3.out'}, undefined, `work-card-${index}`);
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

      const processSteps = select('.process-grid > li:not(:last-child)');
      const processList = root.querySelector<HTMLElement>('.process-grid');
      if (processList && processSteps.length) {
        const sequence = gsap.timeline({scrollTrigger: {
          trigger: processSteps[0], endTrigger: processList.lastElementChild,
          start: 'top 75%', end: 'top 55%', scrub: .3,
        }});
        processSteps.forEach(step => sequence.fromTo(step,
          { '--step-progress': 0 },
          { '--step-progress': 1, duration: 1, ease: 'none' },
        ));
      }

      const line = root.querySelector('.timeline-fill');
      if (line) gsap.fromTo(line, { scaleY: 0 }, {
        scaleY: 1, ease: 'none', scrollTrigger: {
          trigger: root.querySelector('.timeline'), start: 'top 75%', end: 'bottom 55%', scrub: .3,
        },
      });
      if (!hero) {
        // Preserve the established case-study presentation.
        enter(select('.contact-heading h2'), { opacity: 1, clipPath: 'inset(100% 0% 0% 0%)', duration: 1.1, ease: 'power4.out' });
        enter(select('.contact-arrow'), { y: 25, rotation: -40, scale: .6, duration: 1.1 });
        enter(select('.contact-card'), { y: 30, stagger: .12 });
        enter(select('.opportunities > div > span'), { scale: .94, stagger: .07 });
      }
      enter(select('.case-meta-card'), { y: 30, stagger: .12 });
      enter(select('.case-cover'), { y: desktop ? 40 : 20, scale: desktop ? .98 : 1, duration: .9 });
      enter(select('.case-overview > .eyebrow'), { opacity: 0, duration: .6 });
      enter(select('.case-overview > div'), { x: desktop ? 28 : 0, duration: .85 });
      enter(select('.case-gallery > .eyebrow'), { opacity: 0, duration: .6 });
      select('.case-figure').forEach(figure => enter([figure], { y: desktop ? 48 : 22, scale: desktop ? .97 : 1, duration: .9 }));
      enter(select('.case-bottom'), { opacity: 0, duration: .75 });
      const footer = document.querySelector<HTMLElement>('.footer');
      if (footer) {
        enter(Array.from(footer.querySelectorAll<HTMLElement>('.footer-main > *')), {y:home?10:25,stagger:.065,duration:home ? .5 : .85}, footer, 'footer-composition');
        if(home) enter(Array.from(footer.querySelectorAll<HTMLElement>('.footer-bottom > span')), {opacity:.85,duration:.4,stagger:.06}, undefined, 'footer-signature');
      }

      function revealFocused(target: HTMLElement) {
        for (const [el, tween] of entrances) {
          if (el === target || el.contains(target) || target.contains(el)) tween.progress(1);
        }
      }
      const focus = (event: FocusEvent) => revealFocused(event.target as HTMLElement);
      document.addEventListener('focusin', focus);

      const tick = (time: number) => lenis?.raf(time * 1000);
      if (desktop) {
        lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false,
          anchors: false, prevent: node => node.closest('dialog') !== null });
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      }

      let alive = true;
      document.fonts.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
      return () => {
        alive = false;
        delete root.dataset.motionProfile;
        document.removeEventListener('focusin', focus);
        document.removeEventListener('visibilitychange', syncHeroPlayback);
        if (hero) {
          delete hero.dataset.motionPaused;
          hero.querySelector<HTMLElement>('.hero-grid')?.removeAttribute('data-pulses-active');
        }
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
