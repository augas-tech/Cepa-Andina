#!/usr/bin/env node
/**
 * Verifica que el deploy de Render quedó activo y que la versión publicada
 * corresponde al commit que disparó el pipeline.
 *
 * Uso:
 *   node scripts/verify-deploy.mjs https://mi-url.onrender.com <commit-sha>
 *
 * Variables opcionales:
 *   VERIFY_TIMEOUT_MS   (por defecto 600000 = 10 min)
 *   VERIFY_INTERVAL_MS  (por defecto 10000 = 10 s)
 */

const [rawUrl, expectedCommit] = process.argv.slice(2);

if (!rawUrl || !expectedCommit) {
  console.error('Uso: node scripts/verify-deploy.mjs <url> <commit-sha>');
  process.exit(1);
}

let baseUrl;
try {
  baseUrl = new URL(rawUrl).toString().replace(/\/+$/, '');
} catch {
  console.error(`URL inválida: ${rawUrl}`);
  process.exit(1);
}

const timeoutMs = Number(process.env.VERIFY_TIMEOUT_MS ?? 600_000);
const intervalMs = Number(process.env.VERIFY_INTERVAL_MS ?? 10_000);
const maxAttempts = Math.max(1, Math.ceil(timeoutMs / intervalMs));
const expectedShort = expectedCommit.slice(0, 7);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function matches(deployed) {
  if (!deployed) return false;
  return (
    deployed === expectedCommit ||
    deployed.startsWith(expectedShort) ||
    (deployed.length >= 7 && expectedCommit.startsWith(deployed))
  );
}

console.log(`Verificando ${baseUrl} contra el commit ${expectedShort}…`);

let lastResponse = 'sin respuesta';

for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
  try {
    const versionResponse = await fetch(`${baseUrl}/version.json?ts=${Date.now()}`, {
      headers: { 'cache-control': 'no-cache' },
      redirect: 'follow',
    });

    if (!versionResponse.ok) {
      throw new Error(`version.json respondió HTTP ${versionResponse.status}`);
    }

    const data = await versionResponse.json();
    const deployed = String(data.version ?? '').trim();
    lastResponse = JSON.stringify(data);

    if (!matches(deployed)) {
      console.log(`Intento ${attempt}/${maxAttempts}: versión ${deployed || 'vacía'}, esperando ${expectedShort}…`);
    } else {
      const pageResponse = await fetch(baseUrl, {
        headers: { 'cache-control': 'no-cache' },
        redirect: 'follow',
      });
      const html = await pageResponse.text();

      if (!pageResponse.ok) {
        throw new Error(`La landing respondió HTTP ${pageResponse.status}`);
      }
      if (!html.toLowerCase().includes('cepa andina')) {
        throw new Error('La landing no contiene el nombre de la empresa');
      }

      console.log(`OK: ${baseUrl} responde con la versión ${deployed} (commit ${expectedShort}).`);
      process.exit(0);
    }
  } catch (error) {
    lastResponse = error.message;
    console.log(`Intento ${attempt}/${maxAttempts}: ${error.message}`);
  }

  if (attempt < maxAttempts) {
    await sleep(intervalMs);
  }
}

console.error(`No se pudo verificar el deploy después de ${maxAttempts} intentos.`);
console.error(`Última respuesta: ${lastResponse}`);
process.exit(1);
