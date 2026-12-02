import { describe, expect, it } from 'vitest';
import { validateContact } from '../src/validation.js';

describe('validateContact', () => {
  it('acepta un contacto completo y válido', () => {
    const result = validateContact({
      name: 'Ana Pérez',
      email: 'ana@correo.cl',
      message: 'Quiero información sobre el club de vinos.',
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('rechaza correos con formato inválido', () => {
    const result = validateContact({
      name: 'Ana',
      email: 'ana@correo',
      message: 'Quiero información sobre el club de vinos.',
    });

    expect(result.valid).toBe(false);
    expect(result.errors.email).toContain('correo válido');
  });

  it('exige un mensaje de al menos 10 caracteres', () => {
    const result = validateContact({
      name: 'Ana',
      email: 'ana@correo.cl',
      message: 'Hola',
    });

    expect(result.valid).toBe(false);
    expect(result.errors.message).toContain('al menos 10');
  });

  it('limpia espacios antes de validar', () => {
    const result = validateContact({
      name: '  Ana  ',
      email: '  ana@correo.cl  ',
      message: '  Quiero una cata para mi equipo.  ',
    });

    expect(result.valid).toBe(true);
  });
});
