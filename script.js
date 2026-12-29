// Maira visual layer — presentation only; page copy and links remain untouched.
// Resolve shared assets from the site root or the /servicios/ subdirectory.
const assetBase = window.location.pathname.includes('/servicios/') ? '../' : './';
(() => {
  const redesign = document.createElement('link');
  redesign.rel = 'stylesheet';
  redesign.href = `${assetBase}redesign.css?v=20261112`;
  document.head.appendChild(redesign);

  const mimiStyles = document.createElement('link');
  mimiStyles.rel = 'stylesheet';
  mimiStyles.href = `${assetBase}mimi.css?v=20261112`;
  document.head.appendChild(mimiStyles);

  const updateScrollUI = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? window.scrollY / max : 0;
    document.body.style.setProperty('--scroll-progress', progress.toFixed(4));
    document.body.classList.toggle('maira-progress', window.scrollY > 12);
    document.querySelector('.site-header')?.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();
})();

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  observer.observe(element);
});

// Subtle pointer response on desktop: visual only, never changes content or navigation.
if (window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.button,.nav-cta').forEach(button => {
    button.addEventListener('pointermove', event => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      button.style.transform = `translate(${x * 5}px, ${y * 4}px) rotate(${x * 1.5}deg)`;
    });
    button.addEventListener('pointerleave', () => { button.style.transform = ''; });
  });
}

// Mimi: the mascot lives in the hero, reacts softly to the pointer and celebrates at the end.
const initMimi = () => {
  const mimi = document.querySelector('.hero-mascot');
  if (!mimi) return;

  mimi.setAttribute('role', 'img');
  mimi.setAttribute('aria-label', 'Mimi, mascota creativa de Maira');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduceMotion.matches && window.matchMedia('(pointer:fine)').matches) {
    const heroArt = document.querySelector('.hero-art');
    heroArt?.addEventListener('pointermove', event => {
      const rect = heroArt.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      mimi.style.setProperty('--mimi-x', `${x * 12}px`);
      mimi.style.setProperty('--mimi-y', `${y * 8}px`);
      mimi.classList.toggle('mimi-look-left', x < -.12);
      mimi.classList.toggle('mimi-look-right', x > .12);
    });

    heroArt?.addEventListener('pointerleave', () => {
      mimi.style.removeProperty('--mimi-x');
      mimi.style.removeProperty('--mimi-y');
      mimi.classList.remove('mimi-look-left', 'mimi-look-right');
    });
  }

  const contact = document.querySelector('.contact');
  if (contact && !reduceMotion.matches) {
    const celebrationObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        mimi.classList.add('mimi-celebrate');
        window.setTimeout(() => mimi.classList.remove('mimi-celebrate'), 1400);
      }
    }, { threshold: .35 });
    celebrationObserver.observe(contact);
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMimi, { once: true });
} else {
  initMimi();
}

const whatsappButton = document.querySelector('#whatsappFormButton');
whatsappButton?.addEventListener('click', () => {
  const name = document.querySelector('#name')?.value.trim() || '';
  const email = document.querySelector('#email')?.value.trim() || '';
  const project = document.querySelector('#project')?.value.trim() || '';
  const message = `Hola, quiero cotizar un proyecto web.\n\nNombre: ${name || 'Por definir'}\nCorreo: ${email || 'Por definir'}\n\nProyecto:\n${project || 'Quiero conocer las opciones de servicio web.'}`;
  window.open(`https://wa.me/573136205519?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

// Trust/legal links: keep them visible without altering the visual layout of the main footer.
const footer = document.querySelector('footer');
if (footer && !footer.querySelector('.legal-links')) {
  const legal = document.createElement('span');
  legal.className = 'legal-links';
  legal.innerHTML = '<a href="nosotros.html">Nosotros</a> · <a href="contacto.html">Contacto</a> · <a href="aviso-legal.html">Aviso legal</a> · <a href="politica-privacidad.html">Privacidad</a> · <a href="terminos.html">Términos</a> · <a href="cookies.html">Cookies</a>';
  footer.appendChild(legal);
}

// Inline Grows Digital logo to avoid stale external image caching.
const injectMairaLogo = () => {
  const brand = document.querySelector('.site-header .brand');
  if (!brand || brand.dataset.logoReady === 'true') return;
  brand.innerHTML = "<svg class=\"grows-logo\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 900 430\" role=\"img\" aria-labelledby=\"growsTitle growsDesc\">\n<title id=\"growsTitle\">Grows Digital</title><desc id=\"growsDesc\">Marketing y soluciones digitales</desc>\n<g fill=\"none\" stroke-linecap=\"square\"><path d=\"M105 355 L555 92\" stroke=\"#F2A18D\" stroke-width=\"26\"/><path d=\"M200 355 L690 38\" stroke=\"#E99AB5\" stroke-width=\"26\"/></g>\n<path d=\"M515 90 L580 57 L566 128 Z\" fill=\"#F2A18D\"/><path d=\"M650 39 L718 7 L705 83 Z\" fill=\"#E99AB5\"/>\n<text x=\"450\" y=\"247\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-size=\"190\" font-weight=\"bold\" letter-spacing=\"-12\" fill=\"#422F0E\">Grows</text>\n<text x=\"450\" y=\"335\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"91\" font-weight=\"700\" letter-spacing=\"-3\" fill=\"#422F0E\">Digital</text>\n<text x=\"450\" y=\"407\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"35\" fill=\"#171411\">Marketing y soluciones digitales</text>\n</svg>";
  brand.setAttribute('aria-label', 'Grows Digital, inicio');
  brand.classList.add('brand-logo');
  brand.dataset.logoReady = 'true';
  const style = document.createElement('style');
  style.textContent = '.site-header .brand.brand-logo{display:flex;align-items:center;width:132px;height:64px;flex:0 0 132px;line-height:0}.grows-logo{display:block;width:132px;height:auto;max-height:64px;object-fit:contain}@media(max-width:900px){.site-header .brand.brand-logo{width:116px;flex-basis:116px}.grows-logo{width:116px}}@media(max-width:600px){.site-header .brand.brand-logo{width:96px;flex-basis:96px;height:56px}.grows-logo{width:96px}}';
  document.head.appendChild(style);
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectMairaLogo, { once: true }); else injectMairaLogo();

// Lightweight conversion-event layer. A GA4/GTM container can consume these events once configured.
(() => {
  if (window.__mairaConversionTrackingReady) return;
  window.__mairaConversionTrackingReady = true;
  window.dataLayer = window.dataLayer || [];
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.href || '';
    let eventName = '';
    if (href.includes('wa.me/')) eventName = 'whatsapp_click';
    else if (href.startsWith('mailto:')) eventName = 'email_click';
    else if (href.startsWith('tel:')) eventName = 'phone_click';
    if (!eventName) return;
    window.dataLayer.push({
      event: eventName,
      link_url: href,
      link_text: (link.innerText || link.getAttribute('aria-label') || '').trim().slice(0, 120),
      page_path: window.location.pathname
    });
  });
})();
