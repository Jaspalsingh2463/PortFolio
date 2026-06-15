'use server';

export type ContactFormState = {
  ok: boolean;
  message: string;
};

export async function sendContactMessage(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const subject = String(formData.get('subject') || '').trim();
  const message = String(formData.get('message') || '').trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !email || !subject || !message || !validEmail) {
    return {
      ok: false,
      message: 'Please complete all fields with a valid email address.'
    };
  }

  try {
    const response = await fetch('https://formspree.io/f/xykakrea', {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) throw new Error('Formspree request failed');

    return {
      ok: true,
      message: '> Message sent successfully. Will respond within 24h. ✓'
    };
  } catch {
    return {
      ok: false,
      message: 'Message failed to send. Please try again or email me directly.'
    };
  }
}
