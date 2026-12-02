/**
 * La versión llega desde el contenedor en tiempo de ejecución:
 * - APP_VERSION (definida manualmente), o
 * - RENDER_GIT_COMMIT (la inyecta Render en cada deploy), o
 * - "dev" en local.
 *
 * El entrypoint escribe public/version.json y la landing lo consulta para
 * mostrar en el pie la versión realmente desplegada.
 */
export function formatVersion(raw) {
  const value = String(raw ?? '').trim();
  if (!value || value === 'dev' || value === 'unknown') {
    return 'dev';
  }
  const short = value.length > 12 ? value.slice(0, 7) : value;
  return short.startsWith('v') ? short : `v${short}`;
}

export function applyVersion(element, raw) {
  if (!element) return;
  const value = String(raw ?? '').trim() || 'dev';
  element.textContent = `Versión ${formatVersion(value)}`;
  element.title = `Commit desplegado: ${value}`;
  element.dataset.version = value;
}

export async function loadVersion(root, fetchImpl = globalThis.fetch) {
  const element = root?.querySelector?.('[data-version]');
  if (!element) return;

  try {
    const response = await fetchImpl('version.json', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`version.json respondió ${response.status}`);
    }
    const data = await response.json();
    applyVersion(element, data.version);
  } catch {
    applyVersion(element, 'dev');
  }
}
