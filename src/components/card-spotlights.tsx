'use client';

import { useEffect } from 'react';

// One delegated listener updates local CSS coordinates; scroll and pointer
// motion never cause React renders or change a card's layout.
export function CardSpotlights() {
  useEffect(() => {
    const media = matchMedia('(hover: hover) and (pointer: fine)');
    const update = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== 'mouse') return;
      const card = (event.target as Element).closest<HTMLElement>('.service-card,.contact-card,.case-meta-card');
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
      card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
    };
    document.addEventListener('pointermove', update, { passive: true });
    return () => document.removeEventListener('pointermove', update);
  }, []);
  return null;
}
