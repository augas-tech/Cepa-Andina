import { describe, expect, it } from 'vitest';
import { applyVersion, formatVersion } from '../src/version.js';

describe('version desplegada', () => {
  it('abrevia commits largos para mostrarlos en el pie', () => {
    expect(formatVersion('0123456789abcdef0123456789abcdef01234567')).toBe('v0123456');
  });

  it('mantiene tags semánticos y agrega la v cuando falta', () => {
    expect(formatVersion('v1.2.3')).toBe('v1.2.3');
    expect(formatVersion('1.2.3')).toBe('v1.2.3');
  });

  it('usa dev cuando no hay información de versión', () => {
    expect(formatVersion(undefined)).toBe('dev');
    expect(formatVersion('')).toBe('dev');
    expect(formatVersion('dev')).toBe('dev');
  });

  it('escribe la versión y el commit completo en el elemento del pie', () => {
    const element = document.createElement('span');
    const commit = 'abcdef0123456789abcdef0123456789abcdef01';

    applyVersion(element, commit);

    expect(element.textContent).toBe('Versión vabcdef0');
    expect(element.title).toBe(`Commit desplegado: ${commit}`);
    expect(element.dataset.version).toBe(commit);
  });
});
