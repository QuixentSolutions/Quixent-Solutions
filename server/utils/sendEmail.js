const emailjs = require('@emailjs/nodejs');

/**
 * Send an email using EmailJS Node SDK
 * Required env vars:
 * - EMAILJS_SERVICE_ID
 * - EMAILJS_TEMPLATE_ID
 * - EMAILJS_PUBLIC_KEY (or EMAILJS_PRIVATE_KEY)
 */
async function sendEmail({ templateParams, templateId: customTemplateId }) {
  // Trim to avoid stray spaces in .env values
  const serviceId = (process.env.EMAILJS_SERVICE_ID || '').trim();
  const templateId = customTemplateId || (process.env.EMAILJS_TEMPLATE_ID || '').trim();
  const publicKey = (process.env.EMAILJS_PUBLIC_KEY || '').trim();
  const privateKey = (process.env.EMAILJS_PRIVATE_KEY || '').trim();

  console.log('EmailJS Config:', {
    serviceId,
    templateId,
    hasPublicKey: !!publicKey,
    hasPrivateKey: !!privateKey,
    templateParams
  });

  if (!serviceId || !templateId) {
    throw new Error('Missing EmailJS configuration. Please set EMAILJS_SERVICE_ID and EMAILJS_TEMPLATE_ID');
  }
  // EmailJS Node SDK requires BOTH public and private keys provided in options
  if (!privateKey) {
    throw new Error('Missing EMAILJS_PRIVATE_KEY. The private key is required for server-side email sending.');
  }
  if (!publicKey) {
    throw new Error('Missing EMAILJS_PUBLIC_KEY. The public key is required alongside the private key for EmailJS Node SDK.');
  }

  try {
    const response = await emailjs.send(
      serviceId,
      templateId,
      templateParams,
      {
        publicKey: publicKey,
        privateKey: privateKey,
      }
    );

    console.log('EmailJS send response:', response);
    return response;
  } catch (error) {
    console.error('EmailJS send error:', error);
    if (error && error.status === 403) {
      console.error('EmailJS 403 hint: Using PUBLIC key on server is not allowed. Ensure EMAILJS_PRIVATE_KEY is set and public key is not used.');
    }
    throw error;
  }
}

module.exports = sendEmail;