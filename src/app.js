import {
  announcement,
  benefits,
  company,
  contact,
  services,
  stats,
  wines,
} from './data.js';
import { validateContact } from './validation.js';
import { applyVersion } from './version.js';

const ICONS = {
  bottle: `
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M20 5h8v6l3 6v25a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2V17l3-6V5Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M18 23h12M18 27h12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
  club: `
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M16 15h16v7a8 8 0 0 1-16 0v-7Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M16 18h-4v3a5 5 0 0 0 5 5M32 18h4v3a5 5 0 0 1-5 5M24 30v6M18 41h12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
  gift: `
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M8 21h32v20H8V21ZM6 15h36v6H6v-6ZM24 15v26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M24 15c-5 0-9-2.5-9-5.5S17 5 19 6s5 5 5 9Zm0 0c5 0 9-2.5 9-5.5S31 5 29 6s-5 5-5 9Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
    </svg>`,
  glass: `
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M14 7h20l-2 13a8 8 0 0 1-16 0L14 7Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M24 28v11M17 41h14M17 20h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
};

function serviceCard(service) {
  return `
    <article class="service-card" data-service="${service.id}">
      <span class="service-card__icon">${ICONS[service.icon] ?? ICONS.bottle}</span>
      <h3>${service.title}</h3>
      <p>${service.text}</p>
    </article>`;
}

function wineCard(wine) {
  return `
    <article class="wine-card">
      <div class="wine-card__art wine-card__art--${wine.tone}" aria-hidden="true">
        <span class="wine-card__halo"></span>
        <span class="wine-card__bottle"></span>
        <span class="wine-card__label">Cepa<br>Andina</span>
      </div>
      <div class="wine-card__body">
        <p class="eyebrow">${wine.valley}</p>
        <h3>${wine.name}</h3>
        <p class="wine-card__grape">${wine.grape}</p>
        <p class="wine-card__notes">${wine.notes}</p>
        <div class="wine-card__footer">
          <strong>${wine.price}</strong>
          <span>Botella 750 ml</span>
        </div>
      </div>
    </article>`;
}

export function renderApp(root) {
  if (!root) {
    throw new Error('No se encontró el contenedor #app para renderizar la landing.');
  }

  root.innerHTML = `
    <a class="skip-link" href="#contenido">Saltar al contenido</a>

    <div class="announcement" role="region" aria-label="Aviso importante">
      <p>${announcement}</p>
    </div>

    <header class="site-header" data-header>
      <div class="container site-header__inner">
        <a class="brand" href="#inicio">
          <span class="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" focusable="false">
              <path d="M20 4c6 3 11 7 11 13 0 5-4 9-9 9s-9-4-9-9c0-6 3-10 7-13Z" fill="currentColor" opacity=".9"/>
              <path d="M20 4c0 5-1 9-3 13M20 4c0 5 1 9 3 13" fill="none" stroke="#f8efe3" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
              <path d="M15 30c3 2 7 2 10 0M13 35c4 2 10 2 14 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="brand__text">
            <strong>${company.name}</strong>
            <small>Vinos de altura</small>
          </span>
        </a>

        <button class="nav-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="menu-principal">
          <span class="nav-toggle__bars" aria-hidden="true"></span>
          <span class="sr-only">Abrir menú</span>
        </button>

        <nav class="site-nav" id="menu-principal" data-menu aria-label="Navegación principal">
          <a href="#vinos">Vinos</a>
          <a href="#servicios">Servicios</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
          <a class="button button--small" href="#contacto">Comprar ahora</a>
        </nav>
      </div>
    </header>

    <main id="contenido">
      <section class="hero" id="inicio">
        <div class="container hero__grid">
          <div class="hero__copy">
            <p class="eyebrow">Vinos chilenos de pequeños productores</p>
            <h1>${company.tagline}</h1>
            <p class="hero__lead">${company.description}</p>
            <div class="hero__actions">
              <a class="button" href="#vinos">Explorar la colección</a>
              <a class="button button--ghost" href="#club">Unirme al club</a>
            </div>
            <dl class="hero__stats">
              ${stats
                .map(
                  (stat) => `
                <div>
                  <dt>${stat.label}</dt>
                  <dd>${stat.value}</dd>
                </div>`,
                )
                .join('')}
            </dl>
          </div>

          <div class="hero__visual" aria-hidden="true">
            <div class="hero__ring hero__ring--one"></div>
            <div class="hero__ring hero__ring--two"></div>
            <div class="bottle-scene">
              <span class="bottle-scene__shadow"></span>
              <span class="bottle-scene__bottle"></span>
              <span class="bottle-scene__label">
                <small>Cepa Andina</small>
                <strong>Altura</strong>
                <em>Reserva 2024</em>
              </span>
            </div>
            <div class="hero__note">
              <span>Notas de cata</span>
              <strong>Montaña · Cassis · Cacao</strong>
            </div>
          </div>
        </div>
      </section>

      <section class="benefits" aria-label="Beneficios de comprar en Cepa Andina">
        <div class="container benefits__grid">
          ${benefits
            .map(
              (benefit, index) => `
            <article class="benefit">
              <span class="benefit__index">0${index + 1}</span>
              <h2>${benefit.title}</h2>
              <p>${benefit.text}</p>
            </article>`,
            )
            .join('')}
        </div>
      </section>

      <section class="section" id="vinos">
        <div class="container">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Selección de la semana</p>
              <h2>Botellas con historia</h2>
            </div>
            <p>Tres terroirs, tres formas de entender el vino chileno. Disponibles mientras dure el stock.</p>
          </div>
          <div class="wine-grid">
            ${wines.map(wineCard).join('')}
          </div>
        </div>
      </section>

      <section class="section section--tinted" id="servicios">
        <div class="container">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Más que una tienda</p>
              <h2>Servicios Cepa Andina</h2>
            </div>
            <p>Desde la botella hasta la experiencia: te acompañamos en cada paso del camino.</p>
          </div>
          <div class="service-grid">
            ${services.map(serviceCard).join('')}
          </div>
        </div>
      </section>

      <section class="section club" id="club">
        <div class="container club__grid">
          <div class="club__art" aria-hidden="true">
            <span class="club__sun"></span>
            <span class="club__hill club__hill--back"></span>
            <span class="club__hill club__hill--front"></span>
            <span class="club__vine"></span>
          </div>
          <div class="club__copy">
            <p class="eyebrow">Club Cepa Andina</p>
            <h2>Un viaje mensual por los viñedos de altura</h2>
            <p>
              Recibe dos botellas seleccionadas por nuestro sommelier, fichas de cata y acceso
              anticipado a las cosechas más pequeñas. Sin permanencia mínima y con envío incluido
              en todo Chile.
            </p>
            <ul class="check-list">
              <li>Dos botellas sorpresa cada mes</li>
              <li>Notas de cata y sugerencias de maridaje</li>
              <li>10% de descuento en la tienda online</li>
            </ul>
            <a class="button" href="#contacto">Quiero sumarme</a>
          </div>
        </div>
      </section>

      <section class="section" id="nosotros">
        <div class="container about">
          <div class="about__copy">
            <p class="eyebrow">Nuestra historia</p>
            <h2>Nacimos entre viñas que miran a la cordillera</h2>
            <p>
              Cepa Andina nació en 2021 con una idea simple: acercar los vinos de pequeños
              productores chilenos a quienes disfrutan descubrir algo nuevo. Trabajamos con viñas
              familiares de los valles de Maipo, Colchagua y Casablanca, y cuidamos cada detalle
              desde la selección hasta la entrega.
            </p>
            <p>
              Somos un equipo pequeño, fanático del terroir y de las conversaciones que empiezan
              con una buena botella. Por eso cada compra incluye una nota de cata escrita por
              nuestro sommelier.
            </p>
            <blockquote>
              «El mejor vino es el que se comparte, no el más caro de la carta.»
              <cite>— Equipo Cepa Andina</cite>
            </blockquote>
          </div>
          <div class="about__facts">
            <article>
              <strong>2021</strong>
              <span>Año de fundación</span>
            </article>
            <article>
              <strong>120+</strong>
              <span>Viñas familiares aliadas</span>
            </article>
            <article>
              <strong>16</strong>
              <span>Regiones con despacho</span>
            </article>
            <article>
              <strong>100%</strong>
              <span>Packaging reciclable</span>
            </article>
          </div>
        </div>
      </section>

      <section class="section contact" id="contacto">
        <div class="container contact__grid">
          <div class="contact__copy">
            <p class="eyebrow">Hablemos</p>
            <h2>¿Buscas una botella especial?</h2>
            <p>
              Escríbenos y te ayudamos a elegir el vino perfecto para tu próxima ocasión. También
              coordinamos catas, regalos corporativos y pedidos por volumen.
            </p>
            <ul class="contact__list">
              <li>
                <span>Correo</span>
                <a href="mailto:${contact.email}">${contact.email}</a>
              </li>
              <li>
                <span>Teléfono</span>
                <a href="tel:${contact.phoneHref}">${contact.phone}</a>
              </li>
              <li>
                <span>Tienda</span>
                <address>${contact.address}</address>
              </li>
              <li>
                <span>Horario</span>
                <p>${contact.hours}</p>
              </li>
            </ul>
          </div>

          <form class="contact-form" data-contact-form novalidate>
            <h3>Cuéntanos qué necesitas</h3>
            <p class="contact-form__hint">Respondemos en menos de un día hábil.</p>

            <div class="field">
              <label for="name">Nombre</label>
              <input id="name" name="name" type="text" autocomplete="name" placeholder="Tu nombre" />
              <p class="field-error" data-error-for="name" aria-live="polite"></p>
            </div>

            <div class="field">
              <label for="email">Correo electrónico</label>
              <input id="email" name="email" type="email" autocomplete="email" placeholder="nombre@correo.cl" />
              <p class="field-error" data-error-for="email" aria-live="polite"></p>
            </div>

            <div class="field">
              <label for="message">Mensaje</label>
              <textarea id="message" name="message" rows="4" placeholder="Quiero organizar una cata para 12 personas…"></textarea>
              <p class="field-error" data-error-for="message" aria-live="polite"></p>
            </div>

            <button class="button button--full" type="submit">Enviar mensaje</button>
            <p class="form-status" data-form-status role="status" aria-live="polite"></p>
          </form>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container site-footer__grid">
        <div>
          <a class="brand brand--footer" href="#inicio">
            <span class="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 40 40" focusable="false">
                <path d="M20 4c6 3 11 7 11 13 0 5-4 9-9 9s-9-4-9-9c0-6 3-10 7-13Z" fill="currentColor" opacity=".9"/>
                <path d="M15 30c3 2 7 2 10 0M13 35c4 2 10 2 14 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </span>
            <span class="brand__text">
              <strong>${company.name}</strong>
              <small>${company.city}</small>
            </span>
          </a>
          <p class="site-footer__note">
            Vinos de pequeños productores chilenos, seleccionados con cuidado y enviados a todo el país.
          </p>
        </div>

        <nav aria-label="Enlaces del pie">
          <h2>Explorar</h2>
          <a href="#vinos">Vinos</a>
          <a href="#servicios">Servicios</a>
          <a href="#club">Club</a>
          <a href="#nosotros">Nosotros</a>
        </nav>

        <div>
          <h2>Contacto</h2>
          <a href="mailto:${contact.email}">${contact.email}</a>
          <a href="tel:${contact.phoneHref}">${contact.phone}</a>
          <p>${contact.address}</p>
        </div>

        <div>
          <h2>Legal</h2>
          <p>Venta exclusiva a mayores de 18 años.</p>
          <p>Consume con moderación.</p>
        </div>
      </div>

      <div class="container site-footer__bottom">
        <p>© <span data-year>2026</span> ${company.legalName}. Todos los derechos reservados.</p>
        <p class="version" data-version title="Versión desplegada">Versión dev</p>
      </div>
    </footer>
  `;

  const menuButton = root.querySelector('[data-menu-toggle]');
  const menu = root.querySelector('[data-menu]');
  const form = root.querySelector('[data-contact-form]');
  const status = root.querySelector('[data-form-status]');
  const year = root.querySelector('[data-year]');

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menu.classList.toggle('is-open', !isOpen);
      menuButton.querySelector('.sr-only').textContent = isOpen ? 'Abrir menú' : 'Cerrar menú';
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuButton.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
      });
    });
  }

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const { valid, errors } = validateContact(data);

      form.querySelectorAll('[data-error-for]').forEach((element) => {
        element.textContent = '';
      });
      form.querySelectorAll('input, textarea').forEach((element) => {
        element.removeAttribute('aria-invalid');
      });

      if (!valid) {
        Object.entries(errors).forEach(([field, message]) => {
          const errorElement = form.querySelector(`[data-error-for="${field}"]`);
          const input = form.elements.namedItem(field);
          if (errorElement) errorElement.textContent = message;
          if (input) input.setAttribute('aria-invalid', 'true');
        });
        status.textContent = 'Revisa los campos marcados para continuar.';
        status.dataset.state = 'error';
        return;
      }

      const firstName = String(data.name).trim().split(/\s+/)[0];
      form.reset();
      status.textContent = `¡Gracias, ${firstName}! Recibimos tu mensaje y te contactaremos a ${data.email}.`;
      status.dataset.state = 'success';
    });
  }

  return {
    root,
    setVersion(raw) {
      applyVersion(root.querySelector('[data-version]'), raw);
    },
  };
}
