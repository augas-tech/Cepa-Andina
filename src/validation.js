const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Valida los datos del formulario de contacto de la landing.
 * Se mantiene como función pura para poder probarla sin DOM.
 */
export function validateContact({ name = '', email = '', message = '' } = {}) {
  const errors = {};
  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanMessage = String(message).trim();

  if (!cleanName) {
    errors.name = 'Ingresa tu nombre.';
  } else if (cleanName.length < 2) {
    errors.name = 'El nombre debe tener al menos 2 caracteres.';
  }

  if (!cleanEmail) {
    errors.email = 'Ingresa tu correo.';
  } else if (!EMAIL_PATTERN.test(cleanEmail)) {
    errors.email = 'Ingresa un correo válido, por ejemplo nombre@correo.cl.';
  }

  if (!cleanMessage) {
    errors.message = 'Cuéntanos qué necesitas.';
  } else if (cleanMessage.length < 10) {
    errors.message = 'El mensaje debe tener al menos 10 caracteres.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
