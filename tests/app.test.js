import { beforeEach, describe, expect, it } from 'vitest';
import { renderApp } from '../src/app.js';
import { loadVersion } from '../src/version.js';

function mount() {
  document.body.innerHTML = '<div id="app"></div>';
  return renderApp(document.querySelector('#app'));
}

function fillForm(form, values) {
  Object.entries(values).forEach(([name, value]) => {
    form.elements.namedItem(name).value = value;
  });
}

describe('landing de Cepa Andina', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('renderiza la propuesta de valor, los servicios y el contacto', () => {
    const { root } = mount();

    expect(root.querySelector('h1').textContent).toContain('Vinos de altura');
    expect(root.querySelectorAll('[data-service]')).toHaveLength(4);
    expect(root.querySelector('a[href="mailto:hola@cepaandina.cl"]')).not.toBeNull();
    expect(root.textContent).toContain('Av. Italia 1234');
  });

  it('muestra la versión desplegada en el pie de página', () => {
    const { root, setVersion } = mount();
    const version = root.querySelector('[data-version]');

    expect(version.textContent).toBe('Versión dev');

    setVersion('0123456789abcdef0123456789abcdef01234567');
    expect(version.textContent).toBe('Versión v0123456');
    expect(version.dataset.version).toBe('0123456789abcdef0123456789abcdef01234567');

    setVersion('v2.1.0');
    expect(version.textContent).toBe('Versión v2.1.0');
  });

  it('bloquea el envío del formulario cuando faltan datos', () => {
    const { root } = mount();
    const form = root.querySelector('[data-contact-form]');
    const status = root.querySelector('[data-form-status]');

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(root.querySelector('[data-error-for="name"]').textContent).toContain('Ingresa tu nombre');
    expect(root.querySelector('[data-error-for="email"]').textContent).toContain('Ingresa tu correo');
    expect(root.querySelector('[data-error-for="message"]').textContent).toContain('Cuéntanos');
    expect(status.dataset.state).toBe('error');
  });

  it('confirma el envío y limpia el formulario con datos válidos', () => {
    const { root } = mount();
    const form = root.querySelector('[data-contact-form]');
    const status = root.querySelector('[data-form-status]');

    fillForm(form, {
      name: 'Ana Pérez',
      email: 'ana@correo.cl',
      message: 'Quiero organizar una cata para doce personas.',
    });
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(status.dataset.state).toBe('success');
    expect(status.textContent).toContain('Ana');
    expect(form.elements.namedItem('name').value).toBe('');
  });

  it('consulta version.json y actualiza el pie sin romperse si falla', async () => {
    const { root } = mount();
    const version = root.querySelector('[data-version]');

    const okFetch = async () => ({
      ok: true,
      json: async () => ({ version: 'abcdef1234567890' }),
    });
    await loadVersion(root, okFetch);
    expect(version.textContent).toBe('Versión vabcdef1');

    const failFetch = async () => {
      throw new Error('sin red');
    };
    await loadVersion(root, failFetch);
    expect(version.textContent).toBe('Versión dev');
  });

  it('abre y cierra el menú móvil', () => {
    const { root } = mount();
    const button = root.querySelector('[data-menu-toggle]');
    const menu = root.querySelector('[data-menu]');

    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.dispatchEvent(new Event('click', { bubbles: true }));
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(menu.classList.contains('is-open')).toBe(true);

    button.dispatchEvent(new Event('click', { bubbles: true }));
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(menu.classList.contains('is-open')).toBe(false);
  });
});
