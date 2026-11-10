'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const point = useRef<{x:number;y:number;visible:boolean}|null>(null);
  const [dialogHost, setDialogHost] = useState<HTMLDialogElement|null>(null);

  // A modal makes everything outside its DOM subtree inert. Keep the cursor
  // inside that subtree, then promote it above the dialog with its popover.
  useEffect(() => {
    const sync = () => {
      const dialogs = Array.from(document.querySelectorAll<HTMLDialogElement>('dialog[open]'));
      const active = dialogs.at(-1) ?? null;
      setDialogHost(current => current === active ? current : active);
    };
    sync();
    const observer = new MutationObserver(records => {
      if (records.some(record => record.type === 'attributes' ||
        [...record.addedNodes, ...record.removedNodes].some(node => node instanceof Element &&
          (node.matches('dialog') || node.querySelector('dialog'))))) sync();
    });
    observer.observe(document.body, {subtree:true,childList:true,attributes:true,attributeFilter:['open']});
    return () => observer.disconnect();
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const glow = ref.current;
      if (!glow) return;
      let positioned = false;
      const show = () => {
        try {
          if (typeof glow.showPopover === 'function' && !glow.matches(':popover-open')) glow.showPopover();
          return true;
        } catch {
          delete document.documentElement.dataset.customCursor;
          return false;
        }
      };
      // Preserve the last position through the portal handoff, even if the
      // visitor opens/closes the chat without moving the mouse afterwards.
      if (point.current?.visible && show()) {
        gsap.set(glow, {x:point.current.x,y:point.current.y,opacity:1});
        document.documentElement.dataset.customCursor = 'active';
        positioned = true;
      }
      const x = gsap.quickTo(glow, 'x', { duration: .14, ease: 'power2.out' });
      const y = gsap.quickTo(glow, 'y', { duration: .14, ease: 'power2.out' });
      const opacity = gsap.quickTo(glow, 'opacity', { duration: .3 });
      const scale = gsap.quickTo(glow, 'scale', { duration: .3, ease: 'power2.out' });
      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        point.current = {x:event.clientX,y:event.clientY,visible:true};
        if (!show()) return;
        if (!positioned) {
          gsap.set(glow, { x: event.clientX, y: event.clientY });
          positioned = true;
        }
        x(event.clientX); y(event.clientY); opacity(1);
        document.documentElement.dataset.customCursor = 'active';
        scale((event.target as Element).closest('a,button,input,textarea') ? 1.08 : 1);
      };
      const hide = () => { if (point.current) point.current.visible = false; opacity(0); delete document.documentElement.dataset.customCursor; };
      const leave = (event: PointerEvent) => { if (!event.relatedTarget) hide(); };
      const press = () => scale(.8);
      const release = () => scale(1);
      window.addEventListener('pointermove', move, { passive: true, capture:true });
      document.addEventListener('pointerout', leave);
      window.addEventListener('blur', hide);
      window.addEventListener('pointerdown', press);
      window.addEventListener('pointerup', release);
      return () => {
        delete document.documentElement.dataset.customCursor;
        if (typeof glow.hidePopover === 'function' && glow.matches(':popover-open')) glow.hidePopover();
        window.removeEventListener('pointermove', move, true);
        document.removeEventListener('pointerout', leave);
        window.removeEventListener('blur', hide);
        window.removeEventListener('pointerdown', press);
        window.removeEventListener('pointerup', release);
        [x, y, opacity, scale].forEach(setter => setter.tween.kill());
      };
    });
    return () => mm.revert();
  }, { scope: ref, dependencies:[dialogHost], revertOnUpdate:true });
  const cursor = <div ref={ref} className="cursor-glow" data-cursor-layer={dialogHost?'dialog':'page'} popover="manual" aria-hidden="true"/>;
  return dialogHost ? createPortal(cursor, dialogHost) : cursor;
}
