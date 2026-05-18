export const validateRequired = value => Boolean(String(value || '').trim());

export const validateEmail = value =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());

export const validateCheckoutForm = values => {
  const errors = {};

  if (!validateRequired(values.fullName)) {
    errors.fullName = 'Full name is required.';
  }

  if (!validateRequired(values.email) || !validateEmail(values.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!validateRequired(values.address)) {
    errors.address = 'Delivery address is required.';
  }

  if (!validateRequired(values.city)) {
    errors.city = 'City is required.';
  }

  return errors;
};
