/**
 * Bidiex Studio — Main JavaScript
 * Modular, dependency-free. Bundled by Astro as an ES module, so each
 * module below stays a private IIFE exposing only `init()`.
 */
import { I18n, getLang, t } from './i18n.js';
import { MotionLibrary } from './motion.js';
import { projectsById, localizeProject } from '../data/projects.js';
import { withBase } from '../utils/url.js';
import { techLogos, techLogo, platformIcon } from '../data/tech.js';

/**
 * Freezes the page behind a dialog or the mobile menu. `overflow: hidden` on
 * the body alone does not stop it: the root still scrolls on desktop, and
 * mobile browsers scroll the page under a fixed layer anyway. So the body is
 * pinned in place at its current offset (and the scrollbar's width kept, so
 * nothing shifts sideways), then put back exactly where it was. Counted, so a
 * menu and a dialog can overlap without one releasing the other's lock.
 */
const ScrollLock = (() => {
    let count = 0;
    let y = 0;
    const root = document.documentElement;
    const lock = () => {
        if (count++ > 0) return;
        y = window.scrollY;
        const gap = window.innerWidth - root.clientWidth;
        root.style.overflow = 'hidden';
        Object.assign(document.body.style, {
            position: 'fixed', top: `-${y}px`, left: '0', right: '0', width: '100%',
            paddingRight: gap > 0 ? `${gap}px` : '',
        });
    };
    const unlock = () => {
        if (count === 0 || --count > 0) return;
        root.style.overflow = '';
        Object.assign(document.body.style, { position: '', top: '', left: '', right: '', width: '', paddingRight: '' });
        // Back to the same spot at once, not with the page's smooth scrolling.
        root.style.scrollBehavior = 'auto';
        window.scrollTo(0, y);
        root.style.scrollBehavior = '';
    };
    return { lock, unlock };
})();

// 2. Navbar — scroll behavior, active section, mobile menu
const Navbar = (function() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const navLinksContainer = document.getElementById('navLinks');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Scroll distance that counts as a change of direction, so the jitter of
    // a trackpad or a momentum scroll does not flicker the bar.
    const DIRECTION_THRESHOLD = 8;
    let lastY = window.scrollY;

    const updateVisibility = () => {
        const y = window.scrollY;
        const menuOpen = navLinksContainer?.classList.contains('active');

        // Always shown near the top and while the mobile menu is open.
        if (y <= navbar.offsetHeight || menuOpen) {
            navbar.classList.remove('is-hidden');
            lastY = y;
            return;
        }

        const delta = y - lastY;
        if (Math.abs(delta) < DIRECTION_THRESHOLD) return;

        navbar.classList.toggle('is-hidden', delta > 0);
        lastY = y;
    };

    const init = () => {
        if (!navbar) return;
        // Scroll behavior
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
            updateVisibility();
            updateActiveSection();
        }, { passive: true });

        // A keyboard user tabbing into the bar must be able to see it.
        navbar.addEventListener('focusin', () => navbar.classList.remove('is-hidden'));

        // Mobile menu
        if (mobileToggle) {
            mobileToggle.addEventListener('click', () => {
                const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
                mobileToggle.setAttribute('aria-expanded', !isExpanded);
                navLinksContainer.classList.toggle('active');
                
                const spans = mobileToggle.querySelectorAll('span');
                if (!isExpanded) {
                    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
                    spans[1].style.opacity = '0';
                    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
                    ScrollLock.lock();
                } else {
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                    ScrollLock.unlock();
                }
            });
        }

        // Close mobile menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navLinksContainer.classList.contains('active')) {
                    mobileToggle.click();
                }
            });
        });
    };

    const updateActiveSection = () => {
        let current = '';
        const scrollY = window.scrollY;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        // The links carry the home path in front of the hash (so they work
        // from a capability page too), hence comparing the parts.
        navLinks.forEach(link => {
            const here = link.pathname === location.pathname && link.hash === `#${current}`;
            link.classList.toggle('active', here);
        });
    };

    return { init };
})();

// 3. ScrollReveal — IntersectionObserver for all sections
const ScrollReveal = (function() {
    const reveals = document.querySelectorAll('.reveal, .reveal-delay');

    const init = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    
                    if (entry.target.classList.contains('timeline-step')) {
                        const marker = entry.target.querySelector('.step-marker');
                        if(marker) marker.style.borderColor = 'var(--accent)';
                    }
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        });

        reveals.forEach(reveal => observer.observe(reveal));
    };

    return { init };
})();

// 5. Ripple — button click effect
const Ripple = (function() {
    const buttons = document.querySelectorAll('.ripple');

    const init = () => {
        buttons.forEach(button => {
            button.addEventListener('mousedown', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const circle = document.createElement('span');
                circle.classList.add('ripple-effect');
                circle.style.left = `${x}px`;
                circle.style.top = `${y}px`;

                this.appendChild(circle);

                setTimeout(() => {
                    circle.remove();
                }, 600);
            });
        });
    };

    return { init };
})();

// 6. ScrollProgress — top progress bar
const ScrollProgress = (function() {
    const progressBar = document.getElementById('scrollProgress');

    const init = () => {
        if (!progressBar) return;
        
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height);
            progressBar.style.transform = `scaleX(${scrolled})`;
        }, { passive: true });
    };

    return { init };
})();

// 7. BackToTop — button visibility + scroll
const BackToTop = (function() {
    const btn = document.getElementById('backToTop');

    const init = () => {
        if (!btn) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                btn.classList.add('is-visible');
            } else {
                btn.classList.remove('is-visible');
            }
        }, { passive: true });

        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    };

    return { init };
})();

// 8. Contact — posts the brief to Web3Forms, which emails it to the Bidiex inbox
const Contact = (function() {
    const form = document.getElementById('contactForm');
    // Web3Forms access keys are public by design: they only let someone send
    // to the inbox they were created for. Create one at https://web3forms.com.
    const WEB3FORMS_ACCESS_KEY = 'bfff818e-90dd-416b-b407-bb3deaff3aab';
    let resetDrops = () => {};

    // The service and budget dropdowns on phones: the trigger mirrors the
    // picked tile (its i18n key, so a language change relabels it, and its
    // icon when it has one) and toggles the panel. On desktop the trigger is
    // hidden and none of this shows.
    const initDrop = (drop) => {
        const trigger = drop.querySelector('.choice-drop__trigger');
        const value = drop.querySelector('[data-choice-drop-value]');
        const icon = drop.querySelector('[data-choice-drop-icon]');

        // form.reset() clears the radios but not this mirror, so a sent brief
        // puts the trigger back to its placeholder by hand.
        const blank = { key: value.getAttribute('data-i18n'), icon: icon?.innerHTML };
        const reset = () => {
            drop.classList.remove('has-value');
            value.setAttribute('data-i18n', blank.key);
            value.textContent = t(blank.key, value.textContent);
            if (icon) icon.innerHTML = blank.icon;
        };

        const setOpen = (open) => {
            drop.classList.toggle('is-open', open);
            trigger.setAttribute('aria-expanded', String(open));
        };

        trigger.addEventListener('click', () => setOpen(!drop.classList.contains('is-open')));

        drop.querySelectorAll('input[type="radio"]').forEach((input) => {
            input.addEventListener('change', () => {
                const chip = input.closest('.radio-chip');
                const label = chip.querySelector('[data-i18n]');
                value.setAttribute('data-i18n', label.getAttribute('data-i18n'));
                value.textContent = label.textContent;
                const chipIcon = chip.querySelector('.radio-chip__icon');
                if (icon && chipIcon) icon.innerHTML = chipIcon.innerHTML;
                drop.classList.add('has-value');
                // Close only when the panel was opened as a dropdown, so a
                // desktop pick does not leave the class behind for later.
                if (drop.classList.contains('is-open')) {
                    setOpen(false);
                    trigger.focus();
                }
            });
            // A required radio hidden in a closed panel cannot show the
            // browser hint: open the panel so the hint has somewhere to point.
            input.addEventListener('invalid', () => setOpen(true));
        });
        return reset;
    };

    const initDrops = () => {
        const resets = [...form.querySelectorAll('[data-choice-drop]')].map(initDrop);
        resetDrops = () => resets.forEach((r) => r());
    };

    const init = () => {
        if (!form) return;
        initDrops();

        const submitBtn = form.querySelector('.form-submit');
        const submitLabel = submitBtn.querySelector('[data-i18n]');
        const note = form.querySelector('.brief-submit__note');
        const status = form.querySelector('.brief-submit__status');

        // Status messages keep their i18n key, so switching language while
        // one is on screen relabels it like the rest of the page.
        const showStatus = (key, fallback, kind) => {
            status.setAttribute('data-i18n', key);
            status.textContent = t(key, fallback);
            status.dataset.kind = kind;
            status.hidden = false;
            note.hidden = true;
        };

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (submitBtn.disabled) return;

            const name = document.getElementById('name').value.trim();
            const company = document.getElementById('company').value.trim();
            const email = document.getElementById('email').value.trim();
            const userPhone = document.getElementById('phone').value.trim();
            const project = document.getElementById('project').value.trim();
            // Get selected radios
            const serviceElement = document.querySelector('input[name="service"]:checked');
            const budgetElement = document.querySelector('input[name="budget"]:checked');
            const sourceElement = document.querySelector('input[name="source"]:checked');

            // The email is read by the Bidiex team, so its field names stay in
            // Spanish whatever language the visitor browsed in. Service and
            // source use their radio value, which is the Spanish name.
            const unspecified = 'No especificado';
            const service = serviceElement?.value ?? unspecified;
            // Label rather than value, so the email quotes the range in the
            // currency the visitor saw: COP in Spanish, USD in English.
            const budgetLabel = budgetElement?.closest('.radio-chip')?.querySelector('[data-i18n]');
            const budget = budgetLabel ? budgetLabel.textContent.trim() : unspecified;

            // Sent as JSON, not FormData: Web3Forms decodes multipart field
            // names as Latin-1, so "Compañía" arrived as "CompaÃ±Ã­a".
            const data = {
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: `Nuevo brief de ${name} — ${service}`,
                from_name: 'Bidiex — Web',
                // Replying to the notification email goes straight to the visitor.
                replyto: email,
                'Nombre': name,
                'Compañía': company || unspecified,
                'Correo': email,
                'Teléfono': `+57 ${userPhone}`,
                'Servicio': service,
                'Presupuesto mensual': budget,
                'Proyecto': project || unspecified,
                'Nos encontró por': sourceElement?.value ?? unspecified,
                'Idioma': getLang() === 'es' ? 'Español' : 'Inglés',
            };
            // Only a bot ticks the hidden honeypot; Web3Forms drops those.
            if (form.elements.botcheck.checked) data.botcheck = true;

            submitBtn.disabled = true;
            submitLabel.setAttribute('data-i18n', 'contact.sending');
            submitLabel.textContent = t('contact.sending', 'Enviando...');
            status.hidden = true;

            try {
                const res = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify(data),
                });
                const json = await res.json();
                if (!json.success) throw new Error(json.message);
                form.reset();
                resetDrops();
                showStatus('contact.success', '¡Gracias! Recibimos tu mensaje.', 'success');
            } catch (err) {
                console.error('[Contact] Web3Forms:', err);
                showStatus('contact.error', 'No pudimos enviar tu mensaje.', 'error');
            } finally {
                submitBtn.disabled = false;
                submitLabel.setAttribute('data-i18n', 'contact.submit');
                submitLabel.textContent = t('contact.submit', 'Enviar mensaje');
            }
        });
    };

    return { init };
})();

// 9. Projects Module — the detail dialog for the project cards.
const Projects = (() => {

  // ── Project data — single source in src/data/projects.js ──
  const data = projectsById;

  // ── DOM refs ──────────────────────────────────
  const modal    = document.getElementById('projectModal');
  const overlay  = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');

  // ── Modal ──────────────────────────────────────

  /**
   * An Android app gets a showcase instead of a browser frame: on the blue
   * stage, the icon, the facts and the download on one side and a rail of
   * phones with its real screens on the other. A screen opens full size on
   * click. Rebuilt in the active language whenever the dialog is refilled.
   */
  const ICON_ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6"/></svg>';
  const ICON_DOWNLOAD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>';

  const renderAppShow = (el, p) => {
    const en = getLang() === 'en';
    const shots = p.shots || [];
    const label = (s) => (en && s.en) || s.label;
    el.innerHTML = `
      <div class="app-show">
        <div class="app-show__info">
          <img class="app-show__icon" src="${withBase(p.preview.icon)}" alt="" width="88" height="88">
          <p class="app-show__name" aria-hidden="true">${p.name}</p>
          <p class="app-show__tagline">${p.tagline}</p>
          ${p.apk ? `
          <ul class="app-show__facts">
            <li><b>v${p.apk.version}</b><span>${en ? 'Version' : 'Versión'}</span></li>
            <li><b>${p.apk.size}</b><span>${en ? 'Size' : 'Peso'}</span></li>
            <li><b>${p.apk.android}+</b><span>Android</span></li>
          </ul>
          <a class="pill-btn pill-btn--light app-show__get" href="#descargar-${p.id}" data-apk="${p.id}">
            <span>${t('project.download', 'Descargar APK')}</span>
            <span class="pill-btn__arrow">${ICON_DOWNLOAD}</span>
          </a>
          <p class="app-show__note">${en ? 'Free · no accounts, no cloud' : 'Gratis · sin cuentas ni nube'}</p>` : ''}
        </div>
        ${shots.length ? `
        <div class="app-show__gallery">
          <div class="app-show__rail" tabindex="0" aria-label="${en ? 'Screens' : 'Pantallas'}">
            ${shots.map((s, i) => `
              <figure class="phone" style="--i:${i}">
                <button type="button" class="phone__screen" data-zoom="${i}" aria-label="${en ? 'Enlarge' : 'Ampliar'}: ${label(s)}">
                  <img src="${withBase(s.src)}" alt="${p.name}: ${label(s)}" width="540" height="1200" loading="lazy">
                </button>
                <figcaption>${label(s)}</figcaption>
              </figure>`).join('')}
          </div>
          <div class="app-show__nav">
            <button type="button" class="app-show__btn app-show__btn--prev" aria-label="${en ? 'Previous' : 'Anterior'}">${ICON_ARROW}</button>
            <div class="app-show__dots" aria-hidden="true">${shots.map((_, i) => `<i${i === 0 ? ' class="is-on"' : ''}></i>`).join('')}</div>
            <button type="button" class="app-show__btn" aria-label="${en ? 'Next' : 'Siguiente'}">${ICON_ARROW}</button>
          </div>
        </div>
        <div class="app-zoom" hidden>
          <button type="button" class="app-zoom__close" aria-label="${en ? 'Close' : 'Cerrar'}">✕</button>
          <img alt="">
          <p class="app-zoom__label"></p>
        </div>` : ''}
      </div>`;

    const rail = el.querySelector('.app-show__rail');
    if (!rail) return;
    const phones = Array.from(rail.querySelectorAll('.phone'));
    const dots = Array.from(el.querySelectorAll('.app-show__dots i'));
    const step = () => (phones[1] ? phones[1].offsetLeft - phones[0].offsetLeft : rail.clientWidth);
    const current = () => Math.round(rail.scrollLeft / step());
    const sync = () => {
      const i = Math.min(dots.length - 1, current());
      dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    };
    rail.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    el.querySelector('.app-show__btn--prev').addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
    el.querySelector('.app-show__btn:not(.app-show__btn--prev)').addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));

    const zoom = el.querySelector('.app-zoom');
    const zoomImg = zoom.querySelector('img');
    const zoomLabel = zoom.querySelector('.app-zoom__label');
    rail.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-zoom]');
      if (!btn) return;
      const s = shots[+btn.dataset.zoom];
      zoomImg.src = withBase(s.src);
      zoomImg.alt = `${p.name}: ${label(s)}`;
      zoomLabel.textContent = label(s);
      zoom.hidden = false;
    });
    zoom.addEventListener('click', () => { zoom.hidden = true; });
  };

  /**
   * A web project with `screens` opens on a carousel of browser windows: the
   * site and its panel, one capture per slide, with arrows, dots and a click
   * to see it full size. Shares the dots, arrows and zoom of the app showcase.
   */
  const renderWebShow = (el, p) => {
    const en = getLang() === 'en';
    const screens = p.screens;
    const label = (s) => (en && s.en) || s.label;
    let host = '';
    try { host = p.url ? new URL(p.url).host : ''; } catch { host = ''; }
    el.innerHTML = `
      <div class="web-show">
        <div class="web-show__rail" tabindex="0" aria-label="${en ? 'Screens' : 'Pantallas'}">
          ${screens.map((s, i) => `
            <figure class="web-show__slide">
              <div class="browser-frame">
                <div class="browser-frame__bar">
                  <span class="browser-frame__dots" aria-hidden="true"><i></i><i></i><i></i></span>
                  ${host ? `<span class="browser-frame__url">${host}</span>` : ''}
                </div>
                <button type="button" class="browser-frame__viewport web-show__screen" data-zoom="${i}" aria-label="${en ? 'Enlarge' : 'Ampliar'}: ${label(s)}">
                  <img class="browser-frame__shot" src="${withBase(s.src)}" alt="${p.name}: ${label(s)}" width="1440" height="900"${i ? ' loading="lazy"' : ''}>
                </button>
              </div>
              <figcaption>${label(s)}</figcaption>
            </figure>`).join('')}
        </div>
        ${screens.length > 1 ? `
        <div class="app-show__nav web-show__nav">
          <button type="button" class="app-show__btn app-show__btn--prev" aria-label="${en ? 'Previous' : 'Anterior'}">${ICON_ARROW}</button>
          <div class="app-show__dots" aria-hidden="true">${screens.map((_, i) => `<i${i === 0 ? ' class="is-on"' : ''}></i>`).join('')}</div>
          <button type="button" class="app-show__btn" aria-label="${en ? 'Next' : 'Siguiente'}">${ICON_ARROW}</button>
        </div>` : ''}
        <div class="app-zoom app-zoom--web" hidden>
          <button type="button" class="app-zoom__close" aria-label="${en ? 'Close' : 'Cerrar'}">✕</button>
          <img alt="">
          <p class="app-zoom__label"></p>
        </div>
      </div>`;

    const rail = el.querySelector('.web-show__rail');
    const slides = Array.from(rail.children);
    const dots = Array.from(el.querySelectorAll('.app-show__dots i'));
    const current = () => Math.round(rail.scrollLeft / rail.clientWidth);
    // Wraps around: the last slide's arrow goes back to the first.
    const go = (i) => {
      const n = (i + slides.length) % slides.length;
      rail.scrollTo({ left: slides[n].offsetLeft - slides[0].offsetLeft, behavior: 'smooth' });
    };
    rail.addEventListener('scroll', () => requestAnimationFrame(() => {
      const i = Math.min(dots.length - 1, current());
      dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    }), { passive: true });
    rail.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
    });
    el.querySelector('.app-show__btn--prev')?.addEventListener('click', () => go(current() - 1));
    el.querySelector('.app-show__btn:not(.app-show__btn--prev)')?.addEventListener('click', () => go(current() + 1));

    // The panel clips what it holds, and a desktop capture is wider than a
    // phone: the enlarged view lives on the dialog's root so it can use the
    // whole window. renderPreview and closeModal remove it.
    const zoom = el.querySelector('.app-zoom');
    modal.append(zoom);
    const zoomImg = zoom.querySelector('img');
    const zoomLabel = zoom.querySelector('.app-zoom__label');
    rail.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-zoom]');
      if (!btn) return;
      const s = screens[+btn.dataset.zoom];
      zoomImg.src = withBase(s.src);
      zoomImg.alt = `${p.name}: ${label(s)}`;
      zoomLabel.textContent = label(s);
      zoom.hidden = false;
    });
    zoom.addEventListener('click', () => { zoom.hidden = true; });
  };

  /**
   * Rebuilds the preview on every open, and is cleared on close, so a live
   * embed only runs while its project is on screen instead of leaving several
   * third-party apps executing behind the page.
   */
  const renderPreview = (p) => {
    const el = document.getElementById('modalPreview');
    if (!el) return;
    modal.querySelector(':scope > .app-zoom--web')?.remove();

    if (!p.preview) {
      el.innerHTML = '';
      el.hidden = true;
      return;
    }
    el.hidden = false;

    if (p.preview.type === 'app') {
      renderAppShow(el, p);
      return;
    }

    if (p.screens?.length) {
      renderWebShow(el, p);
      return;
    }

    let host = '';
    try { host = p.url ? new URL(p.url).host : ''; } catch { host = ''; }

    const media = p.preview.type === 'embed'
      ? `<iframe class="browser-frame__embed" src="${p.preview.src}"
           title="${t(`project.${p.id}.preview`, p.name)}" loading="lazy" tabindex="-1"
           aria-hidden="true" scrolling="no" referrerpolicy="no-referrer"
           sandbox="allow-scripts allow-same-origin"></iframe>`
      : `<img class="browser-frame__shot" src="${withBase(p.preview.src)}" alt="${p.name}" loading="lazy">`;

    el.innerHTML = `
      <div class="browser-frame">
        <div class="browser-frame__bar">
          <span class="browser-frame__dots" aria-hidden="true"><i></i><i></i><i></i></span>
          ${host ? `<span class="browser-frame__url">${host}</span>` : ''}
        </div>
        <div class="browser-frame__viewport">${media}</div>
      </div>`;
  };

  /** Key of the project on screen, so a language switch can refill it. */
  let openKey = null;

  /** Fills every text slot of the dialog in the active language. */
  const fillText = (p) => {
    // Keeps the base class: overwriting className outright dropped the pill
    // styling, and `status-badge` was never a rule. The label is looked up
    // rather than taken from the data, which only carries Spanish, and the
    // attribute keeps it swapping with the language toggle afterwards.
    const statusEl = document.getElementById('modalStatus');
    statusEl.className = `project-modal__status status-${p.status}`;
    statusEl.setAttribute('data-i18n', `status.${p.status}`);
    statusEl.textContent = t(`status.${p.status}`, p.statusLabel);
    document.getElementById('modalProjectName').textContent = p.name;
    document.getElementById('modalTagline').textContent    = p.tagline;
    document.getElementById('modalProblem').textContent    = p.problem;
    document.getElementById('modalSolution').textContent   = p.solution;

    const tagsEl = document.getElementById('modalTags');
    tagsEl.innerHTML = p.tags
      .map(t => `<span class="project-modal__tag">${platformIcon(t)}${t}</span>`)
      .join('');

    const outcomeEl = document.getElementById('modalOutcome');
    outcomeEl.innerHTML = p.outcome
      .map(o => `<li>${o}</li>`)
      .join('');

    const featuresEl = document.getElementById('modalFeatures');
    featuresEl.innerHTML = p.features
      .map(f => `<li>${f}</li>`)
      .join('');

    const techEl = document.getElementById('modalTech');
    techEl.innerHTML = p.tech
      .map(name => {
        const logo = techLogo(name);
        return `<li class="tech-tile"${logo ? ` style="--brand:${techLogos[name].hex}"` : ''}><span class="tech-tile__mark">${logo || name.slice(0, 2)}</span><span class="tech-tile__name">${name}</span></li>`;
      })
      .join('');

    const ctaEl = document.getElementById('modalCta');
    const ctaTextEl = document.getElementById('modalCtaText');
    // An app opens the download form; a site is visited; anything
    // else is still on its way.
    const ctaKey = p.apk ? 'project.download' : p.hasUrl ? 'project.visit' : 'project.soon';
    if (ctaTextEl) {
      ctaTextEl.setAttribute('data-i18n', ctaKey);
      ctaTextEl.textContent = t(ctaKey);
    }
    ctaEl.removeAttribute('download');
    ctaEl.removeAttribute('data-apk');
    ctaEl.target = '_blank';
    if (p.apk) {
      // Opens the download form (DownloadForm.astro): the APK goes by email.
      ctaEl.href = `#descargar-${p.id}`;
      ctaEl.dataset.apk = p.id;
      ctaEl.removeAttribute('target');
      ctaEl.classList.remove('disabled');
    } else if (p.hasUrl) {
      ctaEl.href = p.url;
      ctaEl.classList.remove('disabled');
    } else {
      ctaEl.removeAttribute('href');
      ctaEl.classList.add('disabled');
    }
  };

  const openModal = (key) => {
    const p = data[key] && localizeProject(data[key], getLang());
    if (!p || !modal) return;
    openKey = key;

    // Apps get the showcase layout: the stage carries the name and facts.
    modal.classList.toggle('project-modal--app', p.preview?.type === 'app');
    renderPreview(p);
    fillText(p);

    modal.removeAttribute('hidden');
    // The panel scrolls, so a second project has to start from its own top.
    modal.querySelector('.project-modal__panel')?.scrollTo({ top: 0 });
    ScrollLock.lock();
    closeBtn?.focus();
  };

  const closeModal = () => {
    if (!modal || openKey === null) return;
    openKey = null;
    modal.setAttribute('hidden', '');
    // Drop the embed so the third-party app stops running in the background.
    const preview = document.getElementById('modalPreview');
    if (preview) preview.innerHTML = '';
    modal.querySelector(':scope > .app-zoom--web')?.remove();
    ScrollLock.unlock();
  };

  const initModal = () => {
    // One click handler per row covers both paths: a pointer anywhere on the
    // row, and the row's own button, whose native Enter and Space produce a
    // click that bubbles up to here. No keydown branch of its own — the row is
    // not focusable, so it would never have fired.
    document.querySelectorAll('[data-project]').forEach(row => {
      row.addEventListener('click', (e) => {
        // A link inside a card (the APK download) does its own thing.
        if (e.target.closest('a')) return;
        openModal(row.dataset.project);
      });
    });

    // "Quiero algo así" closes the dialog first so the anchor can reach #contact.
    document.getElementById('modalContactCta')
      ?.addEventListener('click', closeModal);

    // Close
    closeBtn?.addEventListener('click', closeModal);
    overlay?.addEventListener('click', closeModal);
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      // An enlarged screen closes first, then the dialog.
      const zoom = modal?.querySelector('.app-zoom:not([hidden])');
      if (zoom) zoom.hidden = true;
      else closeModal();
    });

    // The dialog is filled from data, not from [data-i18n] nodes, so a switch
    // while it is open has to refill it — the preview is left running.
    document.addEventListener('bidiex:langchange', (e) => {
      if (openKey === null) return;
      const p = localizeProject(data[openKey], e.detail.lang);
      fillText(p);
      // The showcases carry their own copy (labels); a single preview has none.
      if (p.preview?.type === 'app' || p.screens?.length) renderPreview(p);
    });
  };

  // ── Init ──────────────────────────────────────
  const init = () => {
    initModal();
  };

  return { init };
})();

// 10. Capability cards — the soft glow follows the pointer
const CardGlow = (function() {
  const init = () => {
    // Touch has no hover to follow; the CSS keeps the glow centred there.
    if (!window.matchMedia('(hover: hover)').matches) return;

    document.querySelectorAll('.bento-card').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--glow-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--glow-y', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });
  };

  return { init };
})();

// 11. Footer — dynamic year
const FooterYear = (function() {
    const yearSpan = document.getElementById('currentYear');
    
    const init = () => {
        if (yearSpan) {
            yearSpan.textContent = new Date().getFullYear();
        }
    };

    return { init };
})();

// 10b. Deep links — a link from another page (the bio page's "Cuéntame tu
// proyecto" goes to /#contact) has to land on its section. The browser's own
// jump on load gets lost here: the root scrolls smoothly and the page is still
// settling, so it ended at the hero. It is repeated once the page has loaded
// and once the scroll effects are in, unless the visitor has scrolled already.
// The #descargar-<app> links have no element of that id and are left to the
// download dialog.
const jumpToHash = () => {
    if (window.scrollY > 40 || location.hash.length < 2) return;
    let target = null;
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
    if (!target) return;
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    target.scrollIntoView();
    root.style.scrollBehavior = '';
};
if (document.readyState === 'complete') jumpToHash();
else window.addEventListener('load', jumpToHash, { once: true });

// 11. Init — what the first screen needs runs at once; the scroll effects wait
// until the page has painted. GSAP (only text-motion uses it) is its own chunk,
// fetched then: on a mid-range phone it used to delay the first paint by ~1 s.
document.addEventListener('DOMContentLoaded', () => {
    I18n.init();
    Navbar.init();
    Ripple.init();
    ScrollProgress.init();
    BackToTop.init();
    Projects.init();
    Contact.init();
    FooterYear.init();

    const later = () => {
        ScrollReveal.init();
        MotionLibrary.init();
        CardGlow.init();
        import('./text-motion.js').then(({ TextMotion }) => TextMotion.init()).finally(jumpToHash);
    };
    if ('requestIdleCallback' in window) requestIdleCallback(later, { timeout: 1200 });
    else setTimeout(later, 300);
});
