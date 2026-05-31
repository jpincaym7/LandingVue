export const isRequired = (value) => {
  const valid = value !== null && value !== undefined && String(value).trim().length > 0;
  return { valid, message: valid ? '' : 'Este campo es obligatorio' };
};

export const isEmail = (value) => {
  if (!value) return { valid: false, message: 'El correo es obligatorio' };
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const valid = regex.test(String(value).trim());
  return { valid, message: valid ? '' : 'Ingresa un correo electronico valido' };
};

export const minLength = (value, min) => {
  const length = String(value || '').trim().length;
  const valid = length >= min;
  const missing = min - length;
  return { valid, message: valid ? '' : `Faltan ${missing} caracteres` };
};

export const maxLength = (value, max) => {
  const length = String(value || '').trim().length;
  const valid = length <= max;
  const excess = length - max;
  return { valid, message: valid ? '' : `Te pasaste por ${excess} caracteres` };
};

export const isPhone = (value) => {
  if (!value) return { valid: false, message: 'El telefono es obligatorio' };
  const regex = /^[+]?[\d\s()-]{7,15}$/;
  const valid = regex.test(String(value).trim());
  return { valid, message: valid ? '' : 'Ingresa un numero de telefono valido' };
};

export const matchesPattern = (value, pattern, message) => {
  const valid = pattern.test(String(value).trim());
  return { valid, message: valid ? '' : message };
};

export const isPassword = (value) => {
  const val = String(value || '');
  if (val.length < 8) return { valid: false, message: 'Minimo 8 caracteres' };
  if (!/[A-Z]/.test(val)) return { valid: false, message: 'Debe incluir al menos una mayuscula' };
  if (!/[a-z]/.test(val)) return { valid: false, message: 'Debe incluir al menos una minuscula' };
  if (!/[0-9]/.test(val)) return { valid: false, message: 'Debe incluir al menos un numero' };
  return { valid: true, message: '' };
};

export const isName = (value) => {
  const val = String(value || '').trim();
  if (val.length > 0 && val.length < 2) return { valid: false, message: 'Debe tener al menos 2 caracteres' };
  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s\-]+$/;
  if (val.length > 0 && !regex.test(val)) {
    return { valid: false, message: 'Solo se permiten letras y espacios' };
  }
  return { valid: true, message: '' };
};
