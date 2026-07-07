/**
 * Motion-Design Phase 1b (Briefing Sektion 6).
 * Wird per dynamischem Import lazy geladen (eigener Chunk, blockiert
 * den Initial Load nicht) und nur ohne prefers-reduced-motion
 * initialisiert. Animiert werden ausschließlich transform + opacity.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initMotion(): void {
  gsap.registerPlugin(ScrollTrigger);

  // Hero-Entrance: Headline, Sub, CTAs und Countdown staggern ein.
  // Übernimmt vom CSS-Sicherheitsnetz (autoreveal), daher zuerst
  // dessen Animation abschalten.
  const heroItems = gsap.utils.toArray<HTMLElement>('[data-hero-item]');
  if (heroItems.length) {
    heroItems.forEach((el) => (el.style.animation = 'none'));
    gsap.fromTo(
      heroItems,
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        stagger: 0.12,
        delay: 0.1,
        clearProps: 'transform',
      },
    );
  }

  // Hero-Exit: dezentes Scale/Fade beim Rausscrollen (scrub).
  const hero = document.querySelector('[data-hero]');
  const heroInner = document.querySelector('[data-hero-inner]');
  if (hero && heroInner) {
    gsap.to(heroInner, {
      opacity: 0.15,
      scale: 0.95,
      yPercent: -6,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom 30%',
        scrub: true,
      },
    });
  }

  // Scroll-Reveals: Sektionen, Video-Karten und Säulen staggern beim
  // Reinscrollen ein. Unterhalb des Folds passiert erst bei Bedarf etwas
  // (ScrollTrigger.batch). Ohne JS bleibt alles sichtbar, weil der
  // Ausgangszustand erst hier gesetzt wird.
  const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]');
  if (reveals.length) {
    gsap.set(reveals, { opacity: 0, y: 26 });
    ScrollTrigger.batch(reveals, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.09,
          overwrite: true,
          clearProps: 'transform',
        }),
    });
  }
}
