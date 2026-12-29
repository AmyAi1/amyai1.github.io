import { createRoot } from 'react-dom/client';
import TextType from './TextType';

const greeting = document.getElementById('greeting');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const text = greeting.textContent;
  const nameStart = text.indexOf(greeting.querySelector('em').textContent);
  createRoot(greeting).render(
    <TextType as="span" text={text} nameStart={nameStart}
      typingSpeed={75} typeEffect="fade" loop={false}
      cursorStyle="bar" cursorColor="var(--green)" cursorGlide showCursor />
  );
}

import FlexCarousel from './FlexCarousel';

const gallery = document.querySelector('#hobbies .gallery');
function showCarousel() {
  const items = Array.from(gallery.querySelectorAll('.photos img'), img => ({
    src: window.travelPhotos?.[img.src.split('/').pop()] || img.src,
    alt: img.alt
  }));
  const mount = document.createElement('div');
  mount.className = 'travel-carousel';
  gallery.before(mount);
  createRoot(mount).render(
    <FlexCarousel items={items} preset="liquid" curl="rise" intro="rise" radius={12}
      cardHeight={0.57} gap={12} squeeze={0.2} focusOnClick captions captureWheel={false} />
  );
}
if (gallery && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // Local file origins cannot upload sibling JPEGs directly to WebGL.
  if (gallery.querySelector('img')?.src.startsWith('file:')) {
    const local = document.createElement('script');
    local.src = 'travel-local.js';
    local.onload = showCarousel;
    document.head.append(local);
  } else {
    showCarousel();
  }
}

import { badge } from './Badge';
const holder = document.getElementById('badge');
badge().then(content => createRoot(holder).render(content));
