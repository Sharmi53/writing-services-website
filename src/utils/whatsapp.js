const DEFAULT_WHATSAPP_NUMBER = '919800157525';

/**
 * Normalizes a phone number to digits-only format suitable for wa.me links.
 * Defaults to 919800157525 if input is empty.
 */
export function normalizeWhatsAppNumber(rawNumber) {
  const digits = String(rawNumber || '').replace(/\D/g, '');
  if (!digits) {
    return DEFAULT_WHATSAPP_NUMBER;
  }
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

/**
 * Formats a numeric price in Indian Rupees (INR).
 */
export function formatINR(amount) {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) {
    return '₹0';
  }
  return `₹${numeric.toLocaleString('en-IN', {
    maximumFractionDigits: 0,
  })}`;
}

/**
 * Builds the prefilled WhatsApp order message and Click-to-Chat URL for a service.
 */
export function buildServiceOrderMessage({ categoryName, service }) {
  const formattedPrice = formatINR(service.price);
  return [
    'Hello! I am interested in ordering your writing service.',
    '',
    `Service Category: ${categoryName}`,
    `Service Name: ${service.name}`,
    `Description: ${service.description}`,
    `Price: ${formattedPrice}`,
    '',
    'I would like to know more about this service and discuss my requirements.',
    '',
    'Please let me know the next steps.',
    '',
    'Thank you!',
  ].join('\n');
}

export function buildServiceWhatsAppUrl({ phoneNumber, categoryName, service }) {
  const cleanPhone = normalizeWhatsAppNumber(phoneNumber);
  const message = buildServiceOrderMessage({ categoryName, service });
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(phoneNumber, websiteName = 'your writing services') {
  const cleanPhone = normalizeWhatsAppNumber(phoneNumber);
  const message = [
    `Hello! I visited ${websiteName} and would like to inquire about your writing services.`,
    '',
    'Could you please share more details and help me get started?',
    '',
    'Thank you!',
  ].join('\n');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

