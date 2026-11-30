/* BRUNO DEV.AI V3 · Home (01_MASTER/V3Page.dc.html + 10_SECTIONS). Ordem canonica: 01 Hero · 02 Client strip ·
   03 Selected work · 04 VI CICO · 05 Capabilities · 06 Engineering · 07 Lab · 08 About · 09 Contact (00/10 no shell).
   Regras: copy so de data/copy.json; framing so via data-adm (MEDIA_FRAMING_MANIFEST -> src/media.css);
   slides 2-5 do hero sem src (carregados sob demanda; SAVE DATA nunca baixa); Engineering so com fatos de src/proof.json. */
import { h, raw } from '../lib/html.mjs';
import { ext, live, adm, eyebrow } from './common.mjs';
import { mp4Duration } from '../lib/mp4.mjs';

const P = (c, id) => c.site.projects.find(p => p.id === id);
const shotSet = p => `${p.img['640']} 640w, ${p.img['960']} 960w`;

/* HeroPhoto + HeroVideoPlaylist (Owner 2026-10-04). Fundo do hero = FOTO 01 aprovada do Bruno (03_BRUNO/approved/Retrato 1):
   imagem estatica, sem tratamento, candidato LCP (preload em build-pages). O frame da direita toca 7 filmes em ordem:
   01 Presence (o antigo video atmosferico do fundo, agora filme de marca) + os 6 estudos do Lab (site.lab), reaproveitando
   os arquivos ja implantados. Cada slide: poster do proprio filme (mesmo frame/proporcao) + <video> sem src (o src entra so
   no slide ativo, via src/home.js). Proporcoes mistas (1280x720 / 768x960 / 960x540) no frame 16:10: video e poster em
   object-fit CONTAIN (quadro inteiro, nunca corte nem distorcao) sobre um preenchimento decorativo = o mesmo poster
   desfocado/escurecido. Os 5 projetos seguem no Selected Work e nos cases. */
const LAB_FILM_PX = film => /-tablet-portrait\.mp4$/.test(film) ? [768, 960] : [960, 540];
function slides(c) {
  const p = c.site.media.hero.film, pt = c.T('v3.hero.film.presence.type');
  const brand = { id: p.slug, film: p.film, poster: p.poster, posterAvif: p.posterAvif, w: p.w, h: p.h, name: p.title, type: pt, alt: `${p.title} · ${pt}`, href: null };
  return [brand, ...c.site.lab.map(s => { const [w, h] = LAB_FILM_PX(s.film); return { id: s.slug, film: s.film, poster: s.poster, w, h, name: s.title, type: c.T('v3.lab.card'), alt: `${s.title} · ${c.T('v3.lab.card')}`, href: c.url('lab-' + s.slug) }; })];
}
/* poster AVIF quando existe (so o slide 01, sempre eager): fill e poster pedem a MESMA URL (um download). O poster do slide 01
   vai com fetchpriority low: a banda inicial e da FOTO 01 (LCP) e dos scripts; o filme cobre o poster logo em seguida. */
const pic = (x, img) => x.posterAvif ? h`<picture><source type="image/avif" srcset="${x.posterAvif}">${img}</picture>` : img;
/* foto do hero (panoramica 2.33:1, cover presa pela altura): o sizes declara a largura RENDERIZADA, nao a do container.
   >=1200 placa de 720-1000 px de altura -> 1676-2328 px; 1024 faixa 58vw -> 135vw; 768 faixa min(72vw, 620) -> ~168vw;
   <768 faixa quadrada 100vw -> 233vw */
export const HERO_PHOTO_SIZES = '(min-width: 1200px) 1914px, (min-width: 1024px) 135vw, (min-width: 768px) 168vw, 233vw';

function hero(c) {
  const ph = c.site.media.hero.photo;
  const S = slides(c);
  return h`<section class="hero" id="top" aria-labelledby="hero-title">
  <div class="hero-bd" data-hero-bd>
    <div class="adm" data-adm="hero.photo">
      <picture>
        <source type="image/avif" srcset="${ph.avifSet}" sizes="${HERO_PHOTO_SIZES}">
        <img class="adm-m" src="${ph.webp}" srcset="${ph.webpSet}" sizes="${HERO_PHOTO_SIZES}" width="${ph.w}" height="${ph.h}" alt="${c.T('v3.hero.photo.alt')}" decoding="async" fetchpriority="high" data-hero-photo>
      </picture>
    </div>
  </div>
  <div class="hero-grad" aria-hidden="true"></div>
  <div class="hero-grid grid">
    <div class="hero-text">
      <p class="eyebrow"><span class="eyebrow-rule" aria-hidden="true"></span><span><span class="hero-eb-name">${c.T('v3.hero.eyebrow.name')} · </span>${c.T('v3.hero.eyebrow.role')}</span></p>
      <h1 class="h1" id="hero-title">${c.T('v3.hero.h1.a')} <span class="it">${c.T('v3.hero.h1.b')}</span></h1>
      <p class="hero-lead">${c.T('v3.hero.sub')}</p>
      <p class="hero-ctas">
        <a class="btn btn--primary" href="mailto:${c.site.contact.email}" data-contact-flow>${c.T('v3.hero.cta.primary')} <span aria-hidden="true">→</span></a>
        <a class="link-u hero-cta2" href="#work">${c.T('v3.hero.cta.secondary')}</a>
      </p>
    </div>
    <div class="hero-media" data-hpf>
      <div class="hpf-frame" role="region" aria-roledescription="${c.T('v3.hero.frame.roledesc')}" aria-label="${c.T('v3.hero.frame.region')}">
        ${S.map((x, i) => h`<div class="hpf-slide hpf-vslide${i === 0 ? ' is-active' : ''}" data-slide="${i}" data-name="${x.name}" data-type="${x.type}" data-video="${x.film}" data-duration="${mp4Duration(x.film)}"${i ? raw(' aria-hidden="true"') : ''}>${pic(x, h`<img class="hpf-fill" ${raw(i === 0 ? 'src' : 'data-src')}="${x.poster}" width="${x.w}" height="${x.h}" alt="" aria-hidden="true" decoding="async"${i === 0 ? raw(' fetchpriority="low"') : ''}>`)}${pic(x, h`<img class="hpf-poster" ${raw(i === 0 ? 'src' : 'data-src')}="${x.poster}" width="${x.w}" height="${x.h}" alt="${x.alt}" decoding="async"${i === 0 ? raw(' fetchpriority="low"') : ''}>`)}<video class="hpf-video"${i === 0 ? raw(' autoplay') : ''} muted playsinline preload="metadata" disablepictureinpicture tabindex="-1" aria-hidden="true" width="${x.w}" height="${x.h}"></video></div>`)}
        <p class="hpf-count mono" aria-hidden="true"><span data-hpf-n>01</span> / ${String(S.length).padStart(2, '0')}</p>
        <button type="button" class="hpf-pause" data-hpf-pause data-label-pause="${c.T('v3.hero.frame.pause')}" data-label-play="${c.T('v3.hero.frame.play')}" aria-label="${c.T('v3.hero.frame.pause')}" hidden><span aria-hidden="true" data-hpf-icon>II</span></button>
      </div>
      <div class="hpf-cap">
        <div class="hpf-meta" data-hpf-live>
          <p class="label">${c.T('v3.hero.frame.label')}</p>
          <p class="hpf-name" data-hpf-name>${S[0].name}</p>
          <p class="hpf-type" data-hpf-type>${S[0].type}</p>
        </div>
        <div class="hpf-bars" data-hpf-bars hidden>${S.map((x, i) => h`<button type="button" class="hpf-bar" data-go="${i}" aria-label="${c.T('v3.hero.frame.show')}: ${x.name}"${i === 0 ? raw(' aria-current="true"') : ''}><span></span></button>`)}</div>
      </div>
      <ul class="hpf-nojs" aria-label="${c.T('v3.hero.frame.list')}">${S.map(x => x.href ? h`<li><a href="${x.href}">${x.name}</a></li>` : h`<li>${x.name}</li>`)}</ul>
    </div>
  </div>
</section>`;
}

function strip(c) {
  return h`<section class="strip" aria-label="${c.T('v3.strip.label')}">
  <p class="label">${c.T('v3.strip.label')}</p>
  <ul class="strip-list">${['vakon', 'cico', 'pires', 'paula', 'memore'].map(id => h`<li>${c.T(`v3.strip.${id}`)}</li>`)}</ul>
</section>`;
}

function work(c) {
  const v = P(c, 'vakon');
  const cards = ['cico', 'pires', 'paula', 'memore'].map(id => {
    const p = P(c, id);
    const href = p.case ? c.url(p.case) : p.url;
    return h`<article>
      <a class="card" href="${href}"${p.case ? '' : raw(' target="_blank" rel="noopener noreferrer"')}>
        ${adm(c, { id: `shot.${id}`, src: p.img['960'], srcset: shotSet(p), sizes: '(min-width: 768px) 50vw, 100vw', w: p.img.w, h: p.img.h, alt: c.T(`v3.slide.${id}.alt`), reveal: true })}
        <div class="card-meta">
          <div class="card-id"><h3 class="card-name">${c.T(`v3.slide.${id}.name`)}${p.case ? '' : ext(c.T)}</h3><p class="card-type">${c.T(`v3.type.${id}`)}</p></div>
          ${live(c)}
        </div>
      </a>
    </article>`;
  });
  return h`<section class="sec" id="work" aria-labelledby="work-title">
  <div class="sec-head">
    <div class="sec-title">${eyebrow('01', c.T('v3.work.eyebrow'))}<h2 class="h2" id="work-title">${c.T('v3.work.h2')}</h2></div>
    <a class="link-u" href="${c.url('work')}">${c.T('v3.work.all')}</a>
  </div>
  <a class="feat" href="${c.url('vakon')}" aria-label="The Frozen Legacy · ${c.T('v3.work.cta').replace(' →', '')}">
    ${adm(c, { id: 'work.vakon.feature', src: v.img['960'], w: v.img.w, h: v.img.h, alt: c.T('v3.slide.vakon.alt'), mobile: v.img['640'], reveal: true })}
    <span class="feat-grad" aria-hidden="true"></span>
    <span class="feat-body">
      <span class="feat-txt"><span class="feat-eb">${c.T('v3.work.vakon.eyebrow')}</span><span class="feat-title">The Frozen Legacy</span><span class="feat-lede">${c.T('v3.work.vakon.lede')}</span></span>
      <span class="feat-act">${live(c)}<span class="link-u">${c.T('v3.work.cta')}</span></span>
    </span>
  </a>
  <div class="wgrid">${cards}</div>
</section>`;
}

function cico(c) {
  const p = P(c, 'cico');
  const nodes = [1, 2, 3, 4, 5, 6].map(i => h`<li${i === 3 ? raw(' class="is-key"') : ''}><span class="cico-n mono">0${i}</span><span class="cico-t">${c.T(`v3.cico.node.${i}.t`)}</span><span class="cico-d">${c.T(`v3.cico.node.${i}.d`)}</span></li>`);
  return h`<section class="cico grid" id="vi-cico" aria-labelledby="cico-title">
  <div class="cico-text">
    ${eyebrow('02', c.T('v3.cico.eyebrow'))}
    <h2 class="h2" id="cico-title">${c.T('v3.cico.h2.a')} <span class="it">${c.T('v3.cico.h2.b')}</span></h2>
    <p class="cico-lede">${c.T('v3.cico.lede')}</p>
    <dl class="cico-meta">
      <dt>${c.T('v3.cico.meta.type')}</dt><dd>${c.T('v3.type.cico')}</dd>
      <dt>${c.T('v3.cico.meta.year')}</dt><dd>${p.year}</dd>
      <dt>${c.T('v3.cico.meta.status')}</dt><dd><span class="dot" aria-hidden="true"></span>${c.T('v3.status.live')}</dd>
    </dl>
    <p class="cico-ctas"><a class="link-u" href="${c.url('cico')}">${c.T('v3.cico.cta.case')}</a><a class="link-plain" href="${p.url}" target="_blank" rel="noopener noreferrer">${c.T('v3.cico.cta.live')}${ext(c.T)}</a></p>
  </div>
  <div class="cico-media" data-cico>
    <div class="cico-bar">
      <div class="tabs" role="tablist" aria-label="${c.T('v3.cico.tabs')}" hidden data-tabs>
        <button type="button" class="tab" role="tab" id="cico-tab-ui" data-tab="ui" aria-selected="true" aria-controls="cico-ui">${c.T('v3.cico.tab.ui')}</button>
        <button type="button" class="tab" role="tab" id="cico-tab-sys" data-tab="sys" aria-selected="false" aria-controls="cico-sys" tabindex="-1">${c.T('v3.cico.tab.sys')}</button>
      </div>
      <p class="cico-sig">${c.T('v3.cico.signature')}</p>
    </div>
    <div class="browser">
      <div class="browser-bar" aria-hidden="true"><span></span><span></span><span></span><span class="browser-url mono">${p.host}</span></div>
      <div class="cico-panel" id="cico-ui" role="tabpanel" aria-labelledby="cico-tab-ui">${adm(c, { id: 'shot.cico', src: p.img['960'], srcset: shotSet(p), sizes: '(min-width: 1200px) 55vw, 100vw', w: p.img.w, h: p.img.h, alt: c.T('v3.cico.shot.alt') })}</div>
      <div class="cico-panel cico-sys" id="cico-sys" role="tabpanel" aria-labelledby="cico-tab-sys" data-sys-panel>
        <p class="cico-sys-label">${c.T('v3.cico.sys.label')}</p>
        <ol class="cico-nodes">${nodes}</ol>
        <p class="cico-note">${c.T('v3.cico.note')}</p>
      </div>
    </div>
  </div>
</section>`;
}

function capabilities(c) {
  return h`<section class="sec" id="capabilities" aria-labelledby="caps-title">
  <div class="sec-head">
    <div class="sec-title sec-title--s">${eyebrow('03', c.T('v3.caps.eyebrow'))}<h2 class="h2" id="caps-title">${c.T('v3.caps.h2')}</h2></div>
    <p class="sec-lede">${c.T('v3.caps.lede')}</p>
  </div>
  <ul class="caps">${[1, 2, 3, 4].map(i => h`<li class="cap"><span class="cap-n mono">0${i}</span><h3 class="cap-t">${c.T(`v3.caps.${i}.t`)}</h3><p class="cap-d">${c.T(`v3.caps.${i}.d`)}</p></li>`)}</ul>
</section>`;
}

/* Engineering: linhas so com evidencia (src/proof.json + build). Linha sem evidencia = omitida. */
function engRows(c) {
  const p = c.proof, q = p.qa;
  const rows = [];
  if (p.security.csp_self && p.security.xfo === 'DENY') rows.push(['security', c.T('v3.eng.v.security')]);
  if (q && q.overflow_max === 0) rows.push(['responsive', c.T('v3.eng.v.responsive').replace('{n}', String(q.viewports.length))]);
  if (!q || q.video_requests.full <= 1) rows.push(['performance', c.T('v3.eng.v.performance')]);
  rows.push(['a11y', c.T('v3.eng.v.a11y')]);
  if (p.media.pass) rows.push(['media', c.T('v3.eng.v.media')]);
  rows.push(['delivery', c.T('v3.eng.v.delivery')]);
  return rows;
}

function engineering(c) {
  return h`<section class="eng-sec" aria-labelledby="eng-title">
  <div class="eng grid">
    <div class="eng-text">
      ${eyebrow('04', c.T('v3.eng.eyebrow'))}
      <h2 class="h3" id="eng-title">${c.T('v3.eng.h.a')} <span class="it">${c.T('v3.eng.h.b')}</span></h2>
      <p class="eng-note">${c.T('v3.eng.note')}</p>
    </div>
    <dl class="eng-list">${engRows(c).map(([k, v]) => h`<div><dt>${c.T(`v3.eng.k.${k}`)}</dt><dd>${v}</dd></div>`)}</dl>
  </div>
</section>`;
}

/* Lab: poster 4:5 (tablet-portrait) por estudo; NATURAL_RATIO (nunca paisagem forcada em retrato).
   Filme no hover/foco (desktop, src/hover-video.js) em TODOS os 6 estudos (Owner P0 2026-10-05), reaproveitando os
   arquivos ja implantados: retrato 4:5 nativo (tablet-portrait 768x960) ocupa o card; PAISAGEM (960x540) entra inteiro
   em object-fit contain sobre o poster desfocado (data-hover-landscape) -> zero corte, zero distorcao, zero midia nova. */
const PORTRAIT_FILM = /-tablet-portrait\.mp4$/;
export function labCard(c, s) {
  return h`<a class="lab-card" href="${c.url('lab-' + s.slug)}" data-hover-video="${s.film}"${PORTRAIT_FILM.test(s.film) ? '' : raw(' data-hover-landscape')}>
      ${adm(c, { id: `lab.${s.slug}`, src: s.poster4x5, w: 768, h: 960, alt: s.title, reveal: true })}
      <span class="lab-card-t"><span class="lab-card-name">${s.title}</span><span class="lab-card-type">${c.T('v3.lab.card')}</span></span>
    </a>`;
}

function lab(c) {
  return h`<section class="lab" id="lab" aria-labelledby="lab-title">
  <div class="lab-head">
    <div class="sec-title">${eyebrow('05', c.T('v3.lab.eyebrow'))}<h2 class="h3" id="lab-title">${c.T('v3.lab.h')}</h2></div>
    <a class="link-u" href="${c.url('lab')}">${c.T('v3.lab.cta')}</a>
  </div>
  <div class="lab-scroll" tabindex="0" role="region" aria-labelledby="lab-title"><ul class="lab-grid">${c.site.lab.map(s => h`<li>${labCard(c, s)}</li>`)}</ul></div>
</section>`;
}

export function aboutFacts(c) {
  return h`<dl class="facts">${['base', 'focus', 'craft'].map(k => h`<div><dt>${c.T(`v3.about.k.${k}`)}</dt><dd>${c.T(`v3.about.v.${k}`)}</dd></div>`)}</dl>`;
}

/* Foto real do Bruno (03_BRUNO/approved): AVIF + WebP, proporcao nativa (NATURAL_RATIO via data-adm), sem corte. */
const photo = (c, id, p, alt, sizes) => h`<div class="adm" data-adm="${id}"><picture>${p.avifSet
  ? h`<source type="image/avif" srcset="${p.avifSet}" sizes="${sizes}">`
  : h`<source type="image/avif" srcset="${p.avif}">`}<img class="adm-m" src="${p.webp}"${p.webpSet ? raw(` srcset="${p.webpSet}" sizes="${sizes}"`) : ''} width="${p.w}" height="${p.h}" alt="${alt}" loading="lazy" decoding="async"></picture></div>`;

/* Sobre com presenca humana real (Owner 2026-10-04): FOTO 03 dominante (4:5) + FOTO 02 complementar (1:1) sobreposta. */
export function aboutPhotos(c) {
  const a = c.site.media.about;
  return h`<div class="about-media">
    <figure class="about-main">${photo(c, 'about.main', a.main, c.T('v3.about.photo.main.alt'), '(min-width: 1024px) 40vw, 86vw')}</figure>
    <figure class="about-second">${photo(c, 'about.second', a.second, c.T('v3.about.photo.second.alt'))}</figure>
  </div>`;
}

function about(c) {
  return h`<section class="about grid" id="about" aria-labelledby="about-title">
  ${aboutPhotos(c)}
  <div class="about-text">
    <div class="about-id">
      ${eyebrow('06', c.T('v3.about.eyebrow'))}
      <h2 class="about-name" id="about-title">${c.T('v3.about.first')}<br><span class="it">${c.T('v3.about.last')}</span></h2>
      <p class="about-role">${c.T('v3.about.role')}</p>
    </div>
    <p class="about-st">${c.T('v3.about.statement')}</p>
    <p class="about-body">${c.T('v3.about.body')}</p>
    ${aboutFacts(c)}
    <p class="about-ctas">
      <a class="link-u" href="${c.url('about')}">${c.T('v3.about.cta')}</a>
      <a class="link-plain" href="mailto:${c.site.contact.email}" data-contact-flow>${c.T('v3.hero.cta.primary')} <span aria-hidden="true">→</span></a>
    </p>
  </div>
</section>`;
}

export function contact(c) {
  return h`<section class="contact-sec" id="contact" aria-labelledby="contact-title">
  <div class="contact">
    <img class="contact-wm" src="/assets/brand/emblem-official-720.webp" width="720" height="1080" alt="" aria-hidden="true" loading="lazy" decoding="async">
    <p class="eyebrow">${c.T('v3.contact.eyebrow')}</p>
    <h2 class="contact-h" id="contact-title">${c.T('v3.contact.h2')}</h2>
    <p class="contact-p">${c.T('v3.contact.text')}</p>
    <p class="contact-btns">
      <a class="btn btn--primary" href="mailto:${c.site.contact.email}" data-contact-flow>${c.T('v3.nav.cta')} <span aria-hidden="true">→</span></a>
      <a class="btn btn--secondary" href="${c.site.contact.whatsapp}" target="_blank" rel="noopener noreferrer" data-cf-wa>${c.T('v3.contact.whatsapp')}<span class="contact-wa-num">&nbsp;· ${c.T('v3.contact.phone')}</span>${ext(c.T)}</a>
    </p>
    <p class="contact-wa-line">${c.T('v3.contact.whatsapp')} ${c.T('v3.contact.phone')}</p>
    <p class="contact-mail">${c.T('v3.contact.email.lead')} <a href="mailto:${c.site.contact.email}" data-cf-mail>${c.site.contact.email}</a></p>
  </div>
</section>`;
}

export function homeBody(c) {
  return h`${hero(c)}
${strip(c)}
${work(c)}
${cico(c)}
${capabilities(c)}
${engineering(c)}
${lab(c)}
${about(c)}
${contact(c)}`;
}
