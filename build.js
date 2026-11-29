#!/usr/bin/env node
// Zero-dependency static site generator for ORYQEN STUDIOS.
// Reads copy from src/content.js and writes plain HTML into ./site
// Usage: node build.js   (then deploy the ./site folder as-is)

const fs = require('fs');
const path = require('path');
const c = require('./src/content.js');
const { site } = c;

const OUT = path.join(__dirname, 'site');
const written = [];

/* ---------- helpers ---------- */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const t = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>'); // *accent* -> <em>
// Shorter titles for search results, by page slug. The headings on the pages themselves are unchanged.
const searchTitles = {
  'c-studio-interior': 'C Studio Interior: Interior Design Website',
  'cinematic': 'Curb Ritual: Interactive Product Study',
  'ellas-ethereal': 'Ella’s Ethereal: Makeup Artist Website',
  'oryqen-labs': 'Oryqen Labs: Brand Exhibition Website',
  'pineapple-crown': 'Pineapple Crown Pro: Product Launch Site',
  'how-long-to-build-a-business-website': 'How Long Does a Business Website Take?',
  'restaurant-website-features': 'Essential Restaurant Website Features',
  'website-design-cost-singapore': 'Website Design Cost in Singapore',
  'website-vs-social-media': 'Website vs Social Media for Businesses',
  'what-is-geo-ai-search': 'What Is GEO? A Guide for Businesses',
  'why-singapore-smes-need-a-professional-website': 'Why Singapore SMEs Need a Website',
};
const plain = (s) => String(s).replace(/\*/g, '');
const pad = (n) => String(n).padStart(2, '0');
const arrow = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const arrowUR = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.300-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.300-.4.700-1.300.1-.200 0-.300 0-.500l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.100-.7.300-.2.300-.9.900-.9 2.200s.9 2.500 1.100 2.700c.1.200 1.900 2.900 4.600 4 1.700.700 2.300.800 3.200.600.500-.100 1.500-.600 1.700-1.200.2-.600.200-1.100.2-1.200-.1-.100-.3-.200-.5-.300Z"/></svg>';

// The dot-ring mark, drawn from the logo: twelve dots shrinking anticlockwise, the largest set slightly outside the ring.
const logoMark = (() => {
  const dots = [];
  for (let i = 0; i < 12; i++) {
    const a = ((57 + i * 30.3) * Math.PI) / 180, R = i === 0 ? 40 : 32, r = 6.2 - i * 0.36;
    dots.push(`<circle cx="${(50 + Math.cos(a) * R).toFixed(1)}" cy="${(52 - Math.sin(a) * R).toFixed(1)}" r="${r.toFixed(2)}"/>`);
  }
  return `<svg class="logo" viewBox="0 0 100 100" aria-hidden="true" fill="currentColor">${dots.join('')}</svg>`;
})();
const brand = `${logoMark}<span class="brand__text"><span class="brand__name">ORYQEN</span><span class="brand__sub">STUDIOS</span></span>`;

const socialIcons = {
  Instagram: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.200" cy="6.800" r="1" fill="currentColor" stroke="none"/></svg>',
  TikTok: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.600 3c.300 2.100 1.500 3.500 3.400 3.800v3c-1.300 0-2.400-.400-3.400-1v6.200a5.800 5.800 0 1 1-5.800-5.800c.300 0 .600 0 .900.100v3.100a2.700 2.700 0 1 0 1.900 2.600V3h3Z"/></svg>',
};
const socials = (cls = '') => `<div class="socials ${cls}">${site.socials.map(([name, handle, href]) => `<a href="${href}" target="_blank" rel="noopener" aria-label="ORYQEN STUDIOS on ${name} (${handle})" data-cursor="${name}">${socialIcons[name]}</a>`).join('')}</div>`;

const btn = (label, href, kind = 'solid', icon = arrow, attrs = '') =>
  `<a class="btn btn--${kind}" href="${href}" ${attrs}><span class="btn__label">${esc(label)}</span>${icon}</a>`;
const linkArrow = (label, href, ext = false) =>
  `<a class="link-arrow" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}><span>${esc(label)}</span>${ext ? arrowUR : arrow}</a>`;

const sectionHead = (eyebrow, title, text = '', extra = '') => `
  <header class="shead">
    <span class="ghost" aria-hidden="true"><span data-drift>${esc(eyebrow.replace(/^\d+\s*·\s*/, ''))}</span></span>
    <p class="eyebrow" data-reveal>${esc(eyebrow)}</p>
    <h2 class="h2" data-split>${t(title)}</h2>
    ${text ? `<p class="shead__text" data-reveal>${esc(text)}</p>` : ''}
    ${extra}
  </header>`;

const faqList = (items) => `
  <div class="faq" data-stagger>
    ${items.map((f) => `
    <details class="faq__item">
      <summary><span>${esc(f.q)}</span><i aria-hidden="true"></i></summary>
      <div class="faq__body"><p>${esc(f.a)}</p></div>
    </details>`).join('')}
  </div>`;

const faqLd = (items) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const projectBy = (slug) => c.projects.find((p) => p.slug === slug);

const pcard = (p, variant = 'grid') => `
  <article class="pcard pcard--${variant}" data-cats="${p.cats.join(' ')}">
    <a class="pcard__link" href="/projects/${p.slug}/" data-cursor="${variant === 'slide' ? 'Drag · View' : 'View'}" aria-label="${esc(p.name)} — view project">
      <div class="pcard__media" data-tilt>
        <img src="/assets/img/${p.img}" alt="${esc(p.alt)}" loading="lazy" decoding="async" width="1600" height="1100">
        <span class="pcard__badge">${esc(p.badge)}</span>
        <span class="pcard__view" aria-hidden="true">View ${arrowUR}</span>
      </div>
      <div class="pcard__body">
        <p class="pcard__meta">${esc(p.industry)} · ${esc(p.type)}</p>
        <h3 class="pcard__title">${esc(p.name)}</h3>
        <p class="pcard__text">${esc(p.summary)}</p>
        <ul class="chips">${p.theme.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
    </a>
  </article>`;

// The portfolio book. Each spread shows one project: its details on the far page, its image on the near page.
// A sheet's front carries a project's image; its back carries the next project's details, so turning it
// reveals the next spread. Source order is details, image, details, image… so it reads correctly as a plain list.
const bookText = (p, i) => `<a class="bpage bpage--text" href="/projects/${p.slug}/">
  <span class="bpage__top"><span class="badge">${esc(p.badge)}</span><span class="bpage__no">${pad(i + 1)}</span></span>
  <span class="bpage__body">
    <span class="pcard__meta">${esc(p.industry)} · ${esc(p.type)}</span>
    <strong class="bpage__title">${esc(p.name)}</strong>
    <span class="bpage__sum">${esc(p.summary)}</span>
    <span class="chips">${p.theme.map((x) => `<i>${esc(x)}</i>`).join('')}</span>
  </span>
  <span class="link-arrow"><span>View project</span>${arrow}</span>
</a>`;
const bookImage = (p) => `<a class="bpage bpage--img" href="/projects/${p.slug}/" data-cursor="View" aria-label="${esc(p.name)} — view project"><img src="/assets/img/${p.img}" alt="${esc(p.alt)}" loading="lazy" decoding="async" width="1600" height="1100"></a>`;
const book = (list) => `<div class="desk" data-desk>
  <div class="desk__light" aria-hidden="true"></div>
  <div class="prop prop--cup" aria-hidden="true"><i></i></div>
  <div class="prop prop--pen" aria-hidden="true"></div>
  <div class="book" data-book-el>
    <div class="book__shadow" aria-hidden="true"></div>
    <div class="sheet sheet--cover">
      <div class="face face--front cover" aria-hidden="true">${logoMark}<strong>ORYQEN</strong><em>STUDIOS</em><span>Selected projects</span></div>
      <div class="face face--back">${bookText(list[0], 0)}<i class="shade"></i></div>
    </div>
    ${list.slice(0, -1).map((p, i) => `<div class="sheet">
      <div class="face face--front">${bookImage(p)}<i class="shade"></i></div>
      <div class="face face--back">${bookText(list[i + 1], i + 1)}<i class="shade"></i></div>
    </div>`).join('')}
    <div class="page page--near">${bookImage(list[list.length - 1])}<i class="shade"></i></div>
  </div>
</div>`;

const cta = (title = 'Ready for a *clearer* digital presence?', text = 'Share your business, your goals and your requirements. We will recommend the right direction for your project.') => `
  <section class="cta" data-scene="mark">
    <div class="cta__glow" aria-hidden="true"></div>
    <div class="wrap">
      <p class="eyebrow" data-reveal>Start a project</p>
      <h2 class="cta__title" data-split>${t(title)}</h2>
      <p class="cta__text" data-reveal>${esc(text)}</p>
      <div class="btns" data-reveal>
        ${btn('Start a Project', '/contact/')}
        ${btn('View Our Work', '/portfolio/', 'ghost')}
      </div>
    </div>
  </section>`;

const pageFig = (pairs) => `<div class="about-fig" aria-hidden="true"><canvas data-fig="${pairs.map((p) => p[0]).join(',')}" data-caps="${esc(pairs.map((p) => p[1]).join('|'))}" data-dot="1.7" data-turn="0.3"></canvas><p class="about-fig__cap"><b data-fig-cap>${esc(pairs[0][1])}</b><span>${pairs.map((p, i) => `<i${i ? '' : ' class="is-on"'}></i>`).join('')}</span></p></div>`;

// A still of the sphere: shown first, replaced by the live scene when it arrives, and kept where 3D is not used.
const poster = '<img class="poster" src="/assets/img/sphere-poster.webp" alt="" aria-hidden="true" width="640" height="640" decoding="async">';

const phead = ({ eyebrow, title, lead, crumbs, actions = '', cls = '', art = '' }) => `
  <section class="phead ${cls}">
    <div class="beam" aria-hidden="true"></div>
    <div class="phead__shade" aria-hidden="true"></div>
    <div class="ghostword" aria-hidden="true"><span data-drift data-fit>ORYQEN<br class="gbr"> STUDIOS</span></div>
    ${art || poster + '<canvas class="gl" data-gl="ring" aria-hidden="true"></canvas>'}
    <div class="wrap">
      ${crumbs ? `<nav class="crumbs" aria-label="Breadcrumb" data-reveal>${crumbs.map(([l, h]) => (h ? `<a href="${h}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`)).join('<i>/</i>')}</nav>` : ''}
      ${eyebrow ? `<p class="eyebrow" data-reveal>${esc(eyebrow)}</p>` : ''}
      <h1 class="h1" data-split>${t(title)}</h1>
      ${lead ? `<p class="phead__lead" data-reveal>${esc(lead)}</p>` : ''}
      ${actions ? `<div class="btns" data-reveal>${actions}</div>` : ''}
    </div>
  </section>`;

/* ---------- layout ---------- */
const listed = c.services.filter((s) => !s.unlisted); // services that appear in menus
// Projects shown in the home page book, in order. The portfolio page lists all of them.
const featured = ['oryqen-labs', 'c-studio-interior', 'ellas-ethereal', 'pineapple-crown'].map((slug) => c.projects.find((p) => p.slug === slug));
const navItems = [
  ['Work', '/portfolio/'], ['Process', '/our-process/'], ['About', '/about/'], ['Pricing', '/pricing/'], ['Contact', '/contact/'],
];

const header = (active) => `
<header class="nav" data-nav>
  <div class="nav__inner">
    <a class="brand" href="/" aria-label="ORYQEN STUDIOS — home">
      ${brand}
    </a>
    <nav class="nav__links" aria-label="Primary">
      <div class="nav__drop">
        <button class="nav__link${c.services.some((s) => '/' + s.slug + '/' === active) ? ' is-active' : ''}" aria-expanded="false" aria-controls="svc-menu">Services <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2.500 4.500 3.500 3.500 3.500-3.500" fill="none" stroke="currentColor" stroke-width="1.400"/></svg></button>
        <div class="nav__panel" id="svc-menu">
          ${c.offerings.map((o, i) => `<a href="${o.href}"><small>${pad(i + 1)}</small>${esc(o.title)}</a>`).join('')}
          <a class="nav__more" href="/#services">Learn more ${arrow}</a>
        </div>
      </div>
      ${navItems.map(([l, h]) => `<a class="nav__link${h === active ? ' is-active' : ''}" href="${h}">${l}</a>`).join('')}
    </nav>
    <a class="btn btn--pill btn--sm nav__cta" href="/contact/"><span class="btn__label">Start a Project</span>${arrowUR}</a>
    <button class="nav__toggle" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
  </div>
</header>
<div class="menu" id="menu" aria-hidden="true">
  <div class="menu__inner">
    <nav class="menu__links" aria-label="Mobile">
      <a href="/"><small>01</small>Home</a>
      <a href="/portfolio/"><small>02</small>Work</a>
      <a href="/our-process/"><small>03</small>Process</a>
      <a href="/about/"><small>04</small>About</a>
      <a href="/pricing/"><small>05</small>Pricing</a>
      <a href="/contact/"><small>06</small>Contact</a>
    </nav>
    <div class="menu__side">
      <p class="eyebrow">Services</p>
      ${c.offerings.map((o) => `<a href="${o.href}">${esc(o.title)}</a>`).join('')}
      <a href="/#services">Learn more</a>
      <p class="eyebrow">Get in touch</p>
      <a href="mailto:${site.email}">${site.email}</a>
      <a href="${site.whatsapp}" target="_blank" rel="noopener">WhatsApp ${site.phoneDisplay}</a>
      ${socials()}
    </div>
  </div>
</div>`;

const footer = () => `
<footer class="footer">
  <div class="wrap">
    <div class="footer__top">
      <div class="footer__brand">
        <a class="brand" href="/" aria-label="ORYQEN STUDIOS — home">${brand}</a>
        <p>${esc(site.footerLine)}</p>
        <a class="footer__mail" href="mailto:${site.email}">${site.email}</a>
        ${socials()}
      </div>
      <nav class="footer__cols" aria-label="Footer">
        <div><h3>Company</h3><a href="/about/">About Us</a><a href="/our-process/">Our Process</a><a href="/contact/">Contact Us</a></div>
        <div><h3>Services</h3>${c.offerings.map((o) => `<a href="${o.href === '/contact/' ? '/#services' : o.href}">${esc(o.title)}</a>`).join('')}</div>
        <div><h3>Resources</h3><a href="/portfolio/">Portfolio</a><a href="/insights/">Insights</a><a href="/faq/">FAQs</a><a href="/pricing/">Pricing</a></div>
        <div><h3>Legal</h3><a href="/privacy-policy/">Privacy Policy</a><a href="/terms-of-service/">Terms of Service</a></div>
      </nav>
    </div>
    <div class="footer__mark" aria-hidden="true"><span data-footer-mark>ORYQEN</span></div>
    <div class="footer__bottom">
      <p>© ${new Date().getFullYear()} ORYQEN STUDIOS. ${esc(site.tagline)}. All rights reserved.</p>
      <p>Singapore · <span data-clock>SGT</span></p>
      <a href="#top" class="footer__up">Back to top ↑</a>
    </div>
  </div>
</footer>
<div class="float">${site.socials.map(([name, handle, href]) => `<a class="float__s" href="${href}" target="_blank" rel="noopener" aria-label="ORYQEN STUDIOS on ${name} (${handle})">${socialIcons[name]}</a>`).join('')}<a class="wa" href="${site.whatsapp}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${waIcon}</a></div>
<div class="progress" aria-hidden="true"><i data-progress></i></div>
<div class="cursor" aria-hidden="true"><span class="cursor__label"></span></div>
<div class="curtain" aria-hidden="true"><div class="curtain__panel"></div><div class="curtain__ghost"><span data-fit="0.86">ORYQEN<br class="gbr"> STUDIOS</span></div><div class="curtain__card"><b data-count>0%</b><span>Loading…</span></div></div>`;

function page({ url, title, desc = site.description, body, cls = '', ld = [], noindex = false, file }) {
  const canonical = site.url + url;
  const lds = [].concat(ld).map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n');
  const html = `<!DOCTYPE html>
<html lang="en-SG">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="ORYQEN STUDIOS">
<meta name="theme-color" content="#050506">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ORYQEN STUDIOS">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/assets/img/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="ORYQEN STUDIOS: Design with Clarity. Build with Purpose.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="alternate icon" href="/favicon.ico" type="image/x-icon">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Michroma&display=swap">
<link rel="stylesheet" href="/assets/css/main.css">
<script>document.documentElement.classList.add('js');window.__oqFailsafe=setTimeout(function(){document.documentElement.classList.remove('js')},6000);</script>
${lds}
</head>
<body class="${cls}" id="top">
<a class="skip" href="#main">Skip to content</a>
${cls.includes('home') ? '<canvas class="gl gl--fixed" data-gl="ring" aria-hidden="true"></canvas>' : ''}
${header(url)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/vendor/gsap.min.js" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="/assets/vendor/lenis.min.js" defer></script>
<script src="/assets/js/main.js" defer></script>
</body>
</html>
`;
  const rel = file || path.join(url, 'index.html');
  const dest = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  if (!noindex) written.push(url);
}

/* ---------- shared blocks ---------- */
const stepsCompact = () => `
  <ol class="steps-grid" data-stagger>
    ${c.processSteps.map((s, i) => `<li><span class="num">Stage ${i + 1}</span><h3>${esc(s.name)}</h3><p>${esc(s.what)}</p></li>`).join('')}
  </ol>`;

const marquee = (items) => {
  const run = items.map((x) => `<span>${esc(x)}</span><i aria-hidden="true">✦</i>`).join('');
  return `<div class="marquee" aria-hidden="true"><div class="marquee__track" data-marquee>${run}${run}</div></div>`;
};

/* ---------- HOME ---------- */
function buildHome() {
  const body = `
  <section class="hero" data-scene="hero">
    <div class="beam" aria-hidden="true"></div>
    <div class="hero__shade" aria-hidden="true"></div>
    ${poster}
    <div class="ghostword" aria-hidden="true"><span data-drift data-fit>ORYQEN<br class="gbr"> STUDIOS</span></div>
    <div class="wrap hero__inner">
      <h1 class="hero__title" data-chars aria-label="Design with clarity. Build with purpose."><span class="l1">Design with <b>Clarity.</b></span><span class="l2"><b>Build</b> with Purpose.</span></h1>
      <p class="hero__tag" data-reveal>Web design · Singapore</p>
    </div>
    <div class="wrap hero__base">
      <div class="hero__pitch" data-reveal>
        <p>${esc(site.footerLine)}</p>
        ${btn('Start a Project', '/contact/')}
      </div>
      <ul class="hero__stats" data-reveal>
        <li><b><span data-count-to="${c.offerings.length}">${c.offerings.length}</span></b><span>Services<br>offered</span></li>
        <li><b><span data-count-to="${c.processSteps.length}">${c.processSteps.length}</span></b><span>Stage<br>process</span></li>
        <li><b><span data-count-to="100">100</span>%</b><span>Custom<br>design</span></li>
      </ul>
    </div>
  </section>

  ${marquee(c.offerings.map((o) => o.title))}

  <section class="section statement" data-scene="tunnel">
    <div class="wrap statement__grid">
      <div>
        <p class="eyebrow" data-reveal>01 · The studio</p>
        <p class="statement__text" data-scrub>The website and digital-experience division of Oryqen Labs. Every project moves through considered planning, precise design, responsive development and rigorous testing, in service of a clear business objective.</p>
        <div data-reveal>${linkArrow('More about us', '/about/')}</div>
      </div>
      <figure class="statement__media" data-clip>
        <img src="/assets/img/studio.jpg" alt="An independent studio interface study shown on desktop and mobile" loading="lazy" decoding="async" width="1920" height="1024" data-parallax="12">
      </figure>
    </div>
  </section>

  <section class="section" id="services" data-scene="orbit">
    <div class="wrap">
      ${sectionHead('02 · Services', 'What we *do*', 'Website design and development for Singapore businesses, from a single page to a full online shop, with care after launch.')}
      <div class="svc-list" data-stagger>
        ${c.offerings.map((o, i) => `
        <a class="svc" href="${o.href}">
          <span class="num">${pad(i + 1)}</span>
          <h3 class="svc__title">${esc(o.title)}${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</h3>
          <p class="svc__text">${esc(o.text)}</p>
          <span class="svc__go">${o.label} ${arrow}</span>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <section class="hwork book-sec" id="work" data-book data-scene="backdrop">
    <div class="hwork__pin">
      <div class="wrap hwork__head">
        <div>
          <p class="eyebrow" data-reveal>03 · Selected work</p>
          <h2 class="h2" data-split>Selected <em>projects</em></h2>
        </div>
        <div class="hwork__side" data-reveal>
          <p>Internal work and independent website concepts, across industries.</p>
          ${linkArrow('View all projects', '/portfolio/')}
        </div>
      </div>
      <div class="book-stage">
        ${book(featured)}
      </div>
      <div class="wrap book__foot" aria-hidden="true">
        <span class="book__count"><b data-book-count>01</b> / ${pad(featured.length)}</span>
        <span class="hwork__bar"><i data-book-bar></i></span>
        <span class="book__hint">Scroll to open the book</span>
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      ${sectionHead('04 · AI-assisted', 'Human judgement, *AI-assisted*', 'AI is becoming part of how good work gets done, and web design is no exception. We use it where it makes the work faster and more thorough, and keep every decision in human hands.')}
      <ul class="rows" data-stagger>
        ${c.home.ai.map(([h, p], i) => `<li class="row"><span class="num">${pad(i + 1)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}
      </ul>
    </div>
  </section>

  <section class="section process" id="process" data-scene="helix">
    <div class="wrap process__grid">
      <div class="process__sticky">
        <p class="eyebrow" data-reveal>05 · Method</p>
        <h2 class="h2" data-split>A defined process, <em>start to finish</em></h2>
        <div class="process__count" aria-hidden="true"><b data-step-num>01</b><span>/ ${pad(c.processSteps.length)}</span></div>
        <div data-reveal>${linkArrow('Read the full process', '/our-process/')}</div>
      </div>
      <ol class="process__steps" data-steps>
        <span class="process__line" aria-hidden="true"><i data-steps-line></i></span>
        ${c.processSteps.map((s, i) => `<li class="pstep" data-step="${pad(i + 1)}" data-cursor="Focus"><span class="num">${pad(i + 1)}</span><h3>${esc(s.name)}</h3><p>${esc(s.what)}</p></li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="section" data-scene="side">
    <div class="wrap">
      ${sectionHead('06 · Assurance', 'Why *ORYQEN STUDIOS*')}
      <div class="tiles tiles--3" data-stagger>
        ${c.home.whyChoose.map(([h, p], i) => `<article class="tile"><span class="num">${pad(i + 1)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap split">
      ${sectionHead('07 · Questions', 'Frequently asked *questions*', '', `<div data-reveal>${linkArrow('All FAQs', '/faq/')}</div>`)}
      ${faqList(c.home.faqs)}
    </div>
  </section>

  ${cta()}`;

  page({
    url: '/', title: 'ORYQEN STUDIOS | Web Design and Development in Singapore', body, cls: 'home',
    ld: [
      { '@context': 'https://schema.org', '@graph': [
        { '@type': 'ProfessionalService', '@id': site.url + '/#studio', name: 'ORYQEN STUDIOS', description: 'Web design and development studio in Singapore, a division of Oryqen Labs.', areaServed: { '@type': 'Country', name: 'Singapore' }, address: { '@type': 'PostalAddress', addressCountry: 'SG' }, parentOrganization: { '@type': 'Organization', name: 'Oryqen Labs', url: 'https://oryqenlabs.dev/' }, url: site.url, email: site.email, telephone: '+6586839176', logo: site.url + '/favicon.svg', image: site.url + '/assets/img/studio.jpg', sameAs: site.socials.map((s) => s[2]), knowsAbout: c.services.map((s) => plain(s.name || s.title)) },
        { '@type': 'WebSite', name: 'ORYQEN STUDIOS', url: site.url, publisher: { '@id': site.url + '/#studio' } },
      ] },
      faqLd(c.home.faqs),
    ],
  });
}

/* ---------- PORTFOLIO ---------- */
function buildPortfolio() {
  const body = `
  ${phead({ art: pageFig([['frames', 'Selected projects'], ['window', 'Built for desktop'], ['phone', 'And for mobile']]), cls: 'phead--about', eyebrow: 'Our work', title: 'Thoughtful design, *in practice.*', lead: 'Internal work and independent website concepts, across industries.' })}
  <section class="section section--flush">
    <div class="wrap">
      <div class="filters" role="group" aria-label="Filter projects" data-filters>
        ${c.filters.map((f, i) => `<button class="filter${i === 0 ? ' is-active' : ''}" data-filter="${f.key}" aria-pressed="${i === 0}">${esc(f.label)}<sup>${f.key === 'all' ? c.projects.length : c.projects.filter((p) => p.cats.includes(f.key)).length}</sup></button>`).join('')}
      </div>
      <div class="pgrid" data-grid data-stagger>
        ${c.projects.map((p) => pcard(p, 'grid')).join('')}
      </div>
      <p class="note" data-reveal>Client case studies will be added here as projects are completed and approved for publication.</p>
    </div>
  </section>
  ${cta()}`;
  page({ url: '/portfolio/', title: 'Portfolio | ORYQEN STUDIOS', desc: 'A selection of internal work and independent website concepts across different industries by ORYQEN STUDIOS, Singapore.', body });
}

/* ---------- PROJECT ---------- */
function buildProjects() {
  c.projects.forEach((p, i) => {
    const next = c.projects[(i + 1) % c.projects.length];
    const others = c.projects.filter((x) => x.slug !== p.slug).slice(0, 2);
    const group = p.cats.includes('internal') ? ['Internal Projects', '/portfolio/?filter=internal'] : ['Concept Designs', '/portfolio/?filter=concept'];
    const name = p.fullName || p.name;
    const body = `
    ${phead({
      crumbs: [['All Projects', '/portfolio/'], group, [p.name]],
      eyebrow: `${p.industry} · ${p.type}`,
      title: name, lead: p.intro, cls: 'phead--project',
      actions: btn(p.liveLabel, p.live, 'solid', arrowUR, 'target="_blank" rel="noopener"') + `<span class="badge">${esc(p.badge)}</span>`,
    })}
    <section class="cover">
      <div class="wrap">
        <figure class="cover__frame" data-clip data-tilt>
          <img src="/assets/img/${p.img}" alt="${esc(p.alt)}" width="1600" height="1100" data-parallax="10">
        </figure>
      </div>
    </section>
    <section class="section section--flush">
      <div class="wrap case">
        <aside class="case__aside">
          <dl class="meta" data-stagger>
            <div><dt>Classification</dt><dd>${esc(p.cats.includes('internal') ? 'Internal Project' : 'Independent Concept')}</dd></div>
            <div><dt>Industry</dt><dd>${esc(p.industry)}</dd></div>
            <div><dt>Website type</dt><dd>${esc(p.type)}</dd></div>
            <div><dt>Design direction</dt><dd><ul>${p.direction.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></dd></div>
            <div><dt>${esc(p.featuresLabel)}</dt><dd><ul>${p.features.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></dd></div>
          </dl>
        </aside>
        <div class="case__main">
          <article class="case__block"><span class="num">01</span><h2 data-split>Business objective</h2><p data-reveal>${esc(p.objective)}</p></article>
          <article class="case__block"><span class="num">02</span><h2 data-split>Design challenges</h2><ul class="ticks" data-stagger>${p.challenges.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></article>
          <article class="case__block"><span class="num">03</span><h2 data-split>Proposed solution</h2><p data-reveal>${esc(p.solution)}</p></article>
          <article class="case__block"><span class="num">04</span><h2 data-split>${esc(p.whyTitle)}</h2><p data-reveal>${esc(p.why)}</p></article>
          <article class="case__block"><span class="num">05</span><h2 data-split>Development approach</h2><p data-reveal>${esc(p.approach)}</p></article>
          <aside class="callout" data-reveal><h3>${esc(p.statusTitle)}</h3><p>${esc(p.status)}</p></aside>
          <div class="btns" data-reveal>
            ${btn(p.liveLabel, p.live, 'solid', arrowUR, 'target="_blank" rel="noopener"')}
            ${btn('Start a Project', '/contact/', 'ghost')}
          </div>
          <div data-reveal>${linkArrow('Back to ' + group[0], group[1])}</div>
        </div>
      </div>
    </section>
    <section class="section section--tight">
      <div class="wrap">
        ${sectionHead('Keep exploring', 'More *projects*')}
        <div class="pgrid" data-stagger>${others.map((o) => pcard(o, 'grid')).join('')}</div>
      </div>
    </section>
    <a class="nextp" href="/projects/${next.slug}/" data-cursor="Next">
      <img src="/assets/img/${next.img}" alt="" loading="lazy" decoding="async" aria-hidden="true">
      <div class="wrap"><p class="eyebrow">Next project</p><p class="nextp__title">${esc(next.name)} ${arrow}</p></div>
    </a>`;
    page({ url: `/projects/${p.slug}/`, title: `${searchTitles[p.slug] || `${p.name} — ${p.type}`} | ORYQEN STUDIOS`, desc: p.summary, body });
  });
}

/* ---------- SERVICES ---------- */
function buildServices() {
  c.services.forEach((s) => {
    const body = `
    ${phead({ eyebrow: s.eyebrow, title: s.title, lead: s.lead, actions: btn('Start a Project', '/contact/') + btn('See Our Work', '/portfolio/', 'ghost') })}
    <section class="section section--flush">
      <div class="wrap split">
        ${sectionHead(s.listEyebrow, s.listTitle)}
        <ul class="rows rows--plain" data-stagger>${s.list.map((x, i) => `<li class="row"><span class="num">${pad(i + 1)}</span><h3>${esc(x)}</h3></li>`).join('')}</ul>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        ${sectionHead('Features & deliverables', "What's *included*")}
        <div class="tiles tiles--4" data-stagger>
          ${s.features.map(([h, p], i) => `<article class="tile"><span class="num">${pad(i + 1)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}
        </div>
      </div>
    </section>
    <section class="section section--tight">
      <div class="wrap split">
        ${sectionHead('Benefits', 'What it means for *your business*')}
        <div>
          <ul class="ticks ticks--lg" data-stagger>${s.benefits.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          ${s.note ? `<aside class="callout" data-reveal><h3>${esc(s.note.title)}</h3><p>${esc(s.note.text)}</p></aside>` : ''}
        </div>
      </div>
    </section>
    ${s.noWorkflow ? '' : `
    <section class="section">
      <div class="wrap">
        ${sectionHead('Workflow', 'How the project *runs*', 'A structured six-stage process keeps scope, feedback and timelines clear at every point.')}
        ${stepsCompact()}
        <div class="after" data-reveal>${linkArrow('Read about our full process', '/our-process/')}</div>
      </div>
    </section>`}
    ${s.examples.length ? `
    <section class="section section--tight">
      <div class="wrap">
        ${sectionHead('Relevant work', 'Example *projects*')}
        <div class="pgrid" data-stagger>${s.examples.map((slug) => pcard(projectBy(slug), 'grid')).join('')}</div>
      </div>
    </section>` : ''}
    <section class="section section--tight">
      <div class="wrap split">
        ${sectionHead('FAQ', 'Common *questions*')}
        ${faqList(s.faqs)}
      </div>
    </section>
    ${cta(s.cta)}`;
    page({ url: `/${s.slug}/`, title: s.metaTitle, desc: s.lead, body, ld: [{ '@context': 'https://schema.org', '@type': 'Service', name: plain(s.name || s.title), description: s.lead, url: `${site.url}/${s.slug}/`, areaServed: { '@type': 'Country', name: 'Singapore' }, provider: { '@type': 'ProfessionalService', '@id': site.url + '/#studio', name: 'ORYQEN STUDIOS', url: site.url } }, faqLd(s.faqs)] });
  });
}

/* ---------- PROCESS ---------- */
function buildProcess() {
  const body = `
  ${phead({ art: pageFig([['steps', 'Six clear stages'], ['pencil', 'Designed with care'], ['check', 'Tested, then launched']]), cls: 'phead--about', eyebrow: 'Our process', title: 'A clear path from first call *to launch*', lead: 'Six stages, each with defined inputs and deliverables. You always know what happens next.' })}
  <section class="section section--flush">
    <div class="wrap">
      <nav class="stagenav" aria-label="Process stages" data-stagenav>
        ${c.processSteps.map((s, i) => `<a href="#stage-${i + 1}"><b>${pad(i + 1)}</b><span>${esc(s.name)}</span></a>`).join('')}
      </nav>
      <ol class="stages">
        ${c.processSteps.map((s, i) => `
        <li class="stage" id="stage-${i + 1}">
          <div class="stage__head"><span class="stage__num" data-reveal>${pad(i + 1)}</span><h2 data-split>${esc(s.name)}</h2></div>
          <dl class="stage__grid" data-stagger>
            <div><dt>What happens</dt><dd>${esc(s.what)}</dd></div>
            <div><dt>You provide</dt><dd>${esc(s.provide)}</dd></div>
            <div><dt>We deliver</dt><dd>${esc(s.deliver)}</dd></div>
            <div><dt>Next step</dt><dd>${esc(s.next)}</dd></div>
          </dl>
        </li>`).join('')}
      </ol>
    </div>
  </section>
  ${cta('Ready for *stage one?*', 'Book a discovery consultation and introduce your business.')}`;
  page({ url: '/our-process/', title: 'Our Website Development Process | ORYQEN STUDIOS', desc: 'Six stages, each with defined inputs and deliverables, so you always know what happens next.', body });
}

/* ---------- ABOUT ---------- */
function buildAbout() {
  const body = `
  ${phead({ art: pageFig([['mark', 'Who we are'], ['pin', 'Based in Singapore'], ['window', 'What we make']]), cls: 'phead--about', eyebrow: 'About us', title: 'Clear thinking. *Considered design.*', lead: 'The website and digital-experience division of Oryqen Labs.' })}
  <section class="section section--flush statement">
    <div class="wrap">
      <p class="eyebrow" data-reveal>Our mission</p>
      <p class="statement__text statement__text--wide" data-scrub>${esc(c.about.mission.join(' '))}</p>
    </div>
  </section>
  <section class="section section--tight">
    <div class="wrap">
      <figure class="wide-media" data-clip><img src="/assets/img/studio.jpg" alt="An independent studio interface study shown on desktop and mobile" loading="lazy" decoding="async" width="1920" height="1024" data-parallax="12"></figure>
      <div class="tiles tiles--3" data-stagger>
        ${c.about.blocks.map(([h, p], i) => `<article class="tile"><span class="num">${pad(i + 1)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}
      </div>
    </div>
  </section>
  <section class="section section--tight">
    <div class="wrap split">
      ${sectionHead('Focus', 'What we *focus on*')}
      <ul class="rows rows--plain" data-stagger>${c.about.focus.map(([h, p], i) => `<li class="row"><span class="num">${pad(i + 1)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ul>
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      ${sectionHead('Values', 'What guides *our work*')}
      <ul class="values" data-stagger>
        ${c.about.values.map(([h, p], i) => `<li><span class="num">${pad(i + 1)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}
      </ul>
    </div>
  </section>
  ${cta()}`;
  page({ url: '/about/', title: 'About | ORYQEN STUDIOS', desc: 'ORYQEN STUDIOS is the creative website and digital-experience division of Oryqen Labs.', body });
}

/* ---------- CONTACT ---------- */
function buildContact() {
  const f = c.contactForm;
  const opts = (arr, ph) => `<option value="">${ph}</option>` + arr.map((x) => `<option>${esc(x)}</option>`).join('');
  const chipField = (label, name, arr) => `<fieldset class="field field--full field--chips"><legend>${esc(label)}</legend><div class="chipset">${arr.map((x) => `<label class="chip"><input type="radio" name="${name}" value="${esc(x)}" required><span>${esc(x)}</span></label>`).join('')}</div></fieldset>`;
  const body = `
  ${phead({ art: pageFig([['envelope', 'Send an enquiry'], ['chat', 'Start a conversation'], ['phone', 'Or message us on WhatsApp']]), eyebrow: 'Contact', title: 'Tell us about *your project*', lead: 'Share a few details and we will reply with next steps. Optional fields can be left blank.', cls: 'phead--short phead--about' })}
  <section class="section section--flush">
    <div class="wrap contact">
      <aside class="contact__side" data-stagger>
        <div class="tile"><h3>What happens next</h3><p>We review your enquiry and reply to arrange a discovery consultation.</p></div>
        <div class="tile"><h3>Before you start</h3><p>It helps to have examples of websites you admire and a rough idea of the pages you need.</p></div>
        <div class="tile"><h3>WhatsApp</h3><p>Message us directly instead of using the form.</p><p><a class="link-arrow" href="${site.whatsapp}" target="_blank" rel="noopener"><span>${site.phoneDisplay}</span>${arrowUR}</a></p></div>
        <div class="tile"><h3>Email</h3><p><a class="link-arrow" href="mailto:${site.email}"><span>${site.email}</span>${arrowUR}</a></p></div>
      </aside>
      <form class="form" data-form novalidate>
        <input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
        <div class="form__grid">
          <label class="field"><span>Name</span><input name="name" autocomplete="name" required></label>
          <label class="field"><span>Company name</span><input name="company" autocomplete="organization" required></label>
          <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>
          <label class="field"><span>Mobile number</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required minlength="8" pattern="[+\\(]?[0-9][0-9 \\(\\)\\-]{6,}" title="Enter a mobile number, for example 8123 4567 or +65 8123 4567"></label>
          ${chipField('Industry', 'industry', f.industries)}
          ${chipField('Type of project', 'project_type', f.types)}
          <label class="field"><span>Estimated budget <em>optional</em></span><select name="budget">${opts(f.budgets, '—')}</select></label>
          <label class="field"><span>Preferred timeline <em>optional</em></span><select name="timeline">${opts(f.timelines, '—')}</select></label>
          <label class="field"><span>Existing website <em>optional</em></span><input name="website" inputmode="url" placeholder="https://"></label>
          <label class="field"><span>How did you discover ORYQEN STUDIOS? <em>optional</em></span><input name="source"></label>
          <label class="field field--full"><span>Project requirements</span><textarea name="requirements" rows="5" required></textarea></label>
        </div>
        <label class="check"><input type="checkbox" name="consent" required><span>I consent to ORYQEN STUDIOS collecting and using my details to respond to this enquiry, as described in the <a href="/privacy-policy/">Privacy Policy</a>.</span></label>
        <label class="check"><input type="checkbox" name="marketing" value="Yes"><span>I’d like to receive updates about Oryqen Labs’ AI tools by email or WhatsApp. <em>Optional</em></span></label>
        <div class="form__meter" aria-hidden="true"><span data-form-meter-text>0 of 8 required details complete</span><i><b data-form-meter></b></i></div>
        <p class="form__error" role="alert" hidden></p>
        <div class="btns">
          <button class="btn btn--solid" type="submit"><span class="btn__label">Send Enquiry</span>${arrow}</button>
          <button class="btn btn--ghost" type="button" data-form-wa><span class="btn__label">Send via WhatsApp</span>${arrowUR}</button>
        </div>
        <div class="form__done" hidden tabindex="-1"><h3>Thank you.</h3><p data-form-done></p></div>
      </form>
    </div>
  </section>
  <section class="section section--tight" id="social">
    <div class="wrap">
      ${sectionHead('Social', 'Follow the *studio*', 'Scan a code with your phone camera, or tap a card to open the profile.')}
      <div class="qrs" data-stagger>
        ${site.socials.concat([['WhatsApp', site.phoneDisplay, site.whatsapp, 'qr-whatsapp.svg']]).map(([name, handle, href, img]) => `
        <a class="qr" href="${href}" target="_blank" rel="noopener" data-cursor="Open">
          <span class="qr__img"><img src="/assets/img/${img}" alt="QR code for ORYQEN STUDIOS on ${name}, ${handle}" loading="lazy" decoding="async" ></span>
          <span class="qr__meta">${socialIcons[name] || waIcon.replace('<svg ', '<svg class="ico" ')}<span><b>${name}</b><i>${handle}</i></span>${arrowUR}</span>
        </a>`).join('')}
      </div>
    </div>
  </section>`;
  page({ url: '/contact/', title: 'Contact | ORYQEN STUDIOS', desc: 'Tell us about your project. Share a few details and we’ll reply with next steps.', body });
}

/* ---------- FAQ ---------- */
function buildFaq() {
  const all = c.faqGroups.flatMap((g) => g.items);
  const body = `
  ${phead({ eyebrow: 'FAQ', title: 'Frequently asked *questions*', lead: 'Direct answers on working with ORYQEN STUDIOS and building a business website in Singapore.', cls: 'phead--short' })}
  <section class="section section--flush">
    <div class="wrap">
      <label class="search" data-reveal><span class="eyebrow">Search the questions</span><input type="search" id="faq-search" placeholder="Try “cost”, “SEO” or “payment”" autocomplete="off" data-faq-search></label>
      <p class="note" data-faq-empty hidden>No questions match that search. <a class="link-arrow" href="/contact/"><span>Ask us directly</span>${arrow}</a></p>
    </div>
    <div class="wrap faq-groups">
      ${c.faqGroups.map((g, i) => `<div class="split"><header class="shead"><p class="eyebrow" data-reveal>${pad(i + 1)}</p><h2 class="h3" data-split>${esc(g.title)}</h2></header>${faqList(g.items)}</div>`).join('')}
    </div>
  </section>
  ${cta('Still have *a question?*', 'Send us a message and we will reply directly.')}`;
  page({ url: '/faq/', title: 'FAQ | ORYQEN STUDIOS', desc: 'Direct answers about working with ORYQEN STUDIOS and building a business website in Singapore.', body, ld: faqLd(all) });
}

/* ---------- PRICING ---------- */
function buildPricing() {
  const p = c.pricing;
  const mark = (v) => (v ? '<span class="yes" aria-label="Included">●</span>' : '<span class="no" aria-label="Not included">—</span>');
  const body = `
  ${phead({ art: pageFig([['tiers', 'Three starting points'], ['tag', 'Scoped to your needs'], ['doc', 'A clear quotation']]), eyebrow: 'Pricing & packages', title: 'Website packages for *every stage* of business', lead: 'Three starting points, each scoped to your requirements. Request a quotation and we will recommend the right fit.', cls: 'phead--short phead--about' })}
  <section class="section section--flush">
    <div class="wrap">
      <div class="plans" data-stagger>
        ${p.packages.map((k, i) => `
        <article class="plan${k.tag ? ' plan--featured' : ''}">
          <span class="num">${pad(i + 1)}${k.tag ? ` · ${esc(k.tag)}` : ''}</span>
          <h2>${esc(k.name)}</h2>
          <p class="plan__for">${esc(k.for)}</p>
          <ul class="ticks">${k.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          ${btn('Start a Project', '/contact/', k.tag ? 'solid' : 'ghost')}
        </article>`).join('')}
      </div>
    </div>
  </section>
  <section class="section section--tight">
    <div class="wrap split">
      ${sectionHead('Package finder', 'Find your *starting point*', 'Answer three quick questions and we’ll point you to the package that usually fits. Your quotation is still scoped to your actual requirements.')}
      <form class="finder" data-finder>
        <fieldset><legend>How many pages do you expect?</legend><div class="chipset">
          <label class="chip"><input type="radio" name="pages" value="0" checked><span>Up to 5</span></label>
          <label class="chip"><input type="radio" name="pages" value="1"><span>6 to 12</span></label>
          <label class="chip"><input type="radio" name="pages" value="2"><span>More than 12</span></label>
        </div></fieldset>
        <fieldset><legend>What should the site include?</legend><div class="chipset">
          <label class="chip"><input type="checkbox" value="1" data-why="portfolio or service pages"><span>Portfolio or service pages</span></label>
          <label class="chip"><input type="checkbox" value="1" data-why="customised page layouts"><span>Customised page layouts</span></label>
          <label class="chip"><input type="checkbox" value="2" data-why="custom functionality"><span>Booking, ordering or other custom functionality</span></label>
          <label class="chip"><input type="checkbox" value="2" data-why="advanced integrations"><span>Integrations with other systems</span></label>
        </div></fieldset>
        <fieldset><legend>Where is your business today?</legend><div class="chipset">
          <label class="chip"><input type="radio" name="stage" value="0" checked><span>Launching a first website</span></label>
          <label class="chip"><input type="radio" name="stage" value="1"><span>Growing, outgrowing the current site</span></label>
          <label class="chip"><input type="radio" name="stage" value="2"><span>Specialised requirements</span></label>
        </div></fieldset>
        <div class="finder__result" aria-live="polite">
          <p class="eyebrow">A good starting point</p>
          <p class="finder__name" data-finder-name>${esc(p.packages[0].name)}</p>
          <p data-finder-why>${esc(p.packages[0].for)}.</p>
          ${btn('Start a Project', '/contact/')}
        </div>
        <script type="application/json" data-finder-data>${JSON.stringify(p.packages.map((k) => ({ name: k.name, for: k.for })))}</script>
      </form>
    </div>
  </section>
  <section class="section section--tight">
    <div class="wrap">
      ${sectionHead('Compare', 'Package *comparison*')}
      <div class="table-wrap" data-reveal>
        <table class="compare">
          <thead><tr><th scope="col">Feature</th>${p.packages.map((k) => `<th scope="col">${esc(k.name)}</th>`).join('')}</tr></thead>
          <tbody>${p.compare.map(([f, a, b, d]) => `<tr><th scope="row">${esc(f)}</th><td>${mark(a)}</td><td>${mark(b)}</td><td>${mark(d)}</td></tr>`).join('')}</tbody>
        </table>
      </div>
    </div>
  </section>
  <section class="section section--tight">
    <div class="wrap split">
      ${sectionHead('Good to know', 'Potential *additional costs*')}
      <div>
        <ul class="ticks ticks--lg" data-stagger>${p.extras.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <aside class="callout" data-reveal><h3>Website maintenance</h3><p>${esc(p.maintenance)}</p></aside>
      </div>
    </div>
  </section>
  <section class="section section--tight">
    <div class="wrap split">
      ${sectionHead('FAQ', 'Pricing *questions*')}
      ${faqList(p.faqs)}
    </div>
  </section>
  ${cta('Get a *tailored* quotation')}`;
  page({ url: '/pricing/', title: 'Pricing & Packages | ORYQEN STUDIOS', desc: 'Three website packages, each scoped to your requirements. Request a quote and we’ll recommend the right fit.', body, ld: faqLd(p.faqs) });
}

/* ---------- INSIGHTS ---------- */
function buildInsights() {
  const cats = ['All', 'Website Design', 'Business Growth', 'Search Foundations', 'Digital Presence', 'Industry Insights'];
  const body = `
  ${phead({ eyebrow: 'Insights', title: 'Guides for building a *better online presence*', lead: 'Clear answers to the questions Singapore businesses ask about websites, search and digital presence.', cls: 'phead--short' })}
  <section class="section section--flush">
    <div class="wrap">
      <div class="filters" role="group" aria-label="Filter articles" data-filters>
        ${cats.map((x, i) => `<button class="filter${i === 0 ? ' is-active' : ''}" data-filter="${i === 0 ? 'all' : esc(x)}" aria-pressed="${i === 0}">${esc(x)}</button>`).join('')}
      </div>
      <div class="posts" data-grid data-stagger>
        ${c.articles.map((a) => `
        <article class="post" data-cats="${esc(a.cat)}">
          <a href="/insights/${a.slug}/">
            <p class="pcard__meta">${esc(a.cat)} · <time datetime="${a.iso}">${a.date}</time></p>
            <h2>${esc(a.title)}</h2>
            <p>${esc(a.excerpt)}</p>
            <span class="link-arrow"><span>Read article</span>${arrow}</span>
          </a>
        </article>`).join('')}
        ${c.comingSoon.map(([title, cat]) => `
        <article class="post post--soon" data-cats="${esc(cat)}">
          <div><p class="pcard__meta">${esc(cat)} · Coming soon</p><h2>${esc(title)}</h2></div>
        </article>`).join('')}
      </div>
    </div>
  </section>
  ${cta()}`;
  page({ url: '/insights/', title: 'Insights | ORYQEN STUDIOS', desc: 'Straightforward answers to the questions Singapore businesses ask about websites, search and digital presence.', body });

  c.articles.forEach((a) => {
    const other = c.articles.find((x) => x.slug !== a.slug);
    const prose = a.body.map(([tag, v]) => (tag === 'ul' ? `<ul>${v.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : `<${tag}>${esc(v)}</${tag}>`)).join('\n');
    const abody = `
    ${phead({ crumbs: [['Insights', '/insights/'], [a.cat]], eyebrow: `${a.cat} · ${a.date}`, title: a.title, lead: a.excerpt, cls: 'phead--short phead--article' })}
    <section class="section section--flush">
      <div class="wrap article">
        <div class="prose" data-reveal>
          ${prose}
          <h2>Related pages</h2>
          <ul>${a.related.map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul>
        </div>
        <aside class="article__side" data-reveal>
          <p class="eyebrow">Related article</p>
          <a class="post" href="/insights/${other.slug}/"><p class="pcard__meta">${esc(other.cat)}</p><h3>${esc(other.title)}</h3><span class="link-arrow"><span>Read article</span>${arrow}</span></a>
        </aside>
      </div>
    </section>
    ${cta()}`;
    page({
      url: `/insights/${a.slug}/`, title: `${searchTitles[a.slug] || a.title} | ORYQEN STUDIOS`, desc: a.excerpt, body: abody,
      ld: { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, datePublished: a.iso, author: { '@type': 'Organization', name: 'ORYQEN STUDIOS' }, publisher: { '@type': 'Organization', name: 'ORYQEN STUDIOS' } },
    });
  });
}

/* ---------- LEGAL + 404 ---------- */
function buildLegal() {
  // A section body is a string (one paragraph) or a list of blocks: strings are paragraphs, arrays are bulleted lists.
  const blocks = (v) => [].concat(v).map((x) => (Array.isArray(x) ? `<ul>${x.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : `<p>${esc(x).replace('[Privacy Policy]', '<a href="/privacy-policy/">Privacy Policy</a>')}</p>`)).join('\n');
  const make = (url, title, sections, { draft = false, effective = '', desc } = {}) => {
    const body = `
    ${phead({ eyebrow: 'Legal', title, cls: 'phead--short' })}
    <section class="section section--flush">
      <div class="wrap article">
        <div class="prose" data-reveal>
          ${draft ? `<p class="callout">${esc(c.legal.draftNote)}</p>` : ''}
          ${effective ? `<p class="prose__date">Effective date: ${esc(effective)}</p>` : ''}
          ${sections.map(([h, v]) => `<h2>${esc(h)}</h2>${blocks(v)}`).join('\n')}
        </div>
      </div>
    </section>`;
    page({ url, title: `${title} | ORYQEN STUDIOS`, desc, body });
  };
  make('/privacy-policy/', 'Privacy Policy', c.legal.privacy, { effective: c.legal.privacyEffective, desc: 'How ORYQEN STUDIOS collects, uses and protects the personal data you share through this website.' });
  make('/terms-of-service/', 'Terms of Service', c.legal.terms, { effective: c.legal.termsEffective, desc: 'The terms that apply to using the ORYQEN STUDIOS website and to enquiries and projects with the studio.' });

  page({
    url: '/404/', file: '404.html', noindex: true, title: 'Page not found | ORYQEN STUDIOS', desc: 'The page you are looking for does not exist or has been moved.',
    body: phead({ eyebrow: 'Error 404', title: 'This page has *moved on.*', lead: 'The page you are looking for does not exist or has been moved.', actions: btn('Back to Home', '/') + btn('View Our Work', '/portfolio/', 'ghost'), cls: 'phead--full' }),
  });
}

/* ---------- run ---------- */
buildHome(); buildPortfolio(); buildProjects(); buildServices(); buildProcess(); buildAbout();
buildContact(); buildFaq(); buildPricing(); buildInsights(); buildLegal();

fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${written.map((u) => `  <url><loc>${site.url}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'favicon.svg'), logoMark.replace('<svg class="logo" viewBox="0 0 100 100" aria-hidden="true" fill="currentColor">', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#0b0b0b"/><g fill="#f4f4f2">').replace('</svg>', '</g></svg>'));
// A plain-text summary for AI assistants and answer engines.
fs.writeFileSync(path.join(OUT, 'llms.txt'), [
  '# ORYQEN STUDIOS', '',
  '> ' + site.description, '',
  'ORYQEN STUDIOS is a web design and development studio in Singapore, and a division of Oryqen Labs. It works with businesses in any industry. Quotations are prepared case by case, so no prices are published. Payment is 50% deposit and 50% before launch.', '',
  '## Services', ...c.services.map((s) => `- [${plain(s.name || s.title)}](${site.url}/${s.slug}/): ${s.lead}`), '',
  '## Work', ...c.projects.map((p) => `- [${p.title || p.name}](${site.url}/projects/${p.slug}/)`), '',
  '## About', `- [About the studio](${site.url}/about/)`, `- [Process](${site.url}/our-process/)`, `- [Pricing and packages](${site.url}/pricing/)`, `- [Frequently asked questions](${site.url}/faq/)`, `- [Insights](${site.url}/insights/)`, '',
  '## Contact', `- Enquiry form: ${site.url}/contact/`, `- Email: ${site.email}`, `- WhatsApp: ${site.phoneDisplay}`, '',
].join('\n'));
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`Built ${written.length + 1} pages into ./site`);
