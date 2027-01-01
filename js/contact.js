/**
 * MAAZ SOLKAR - CLOUD OPERATIONS PROFILE
 * Contact Form Module with Client-Side Validation & Sanitization
 */

(function () {
  'use strict';

  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const roleInput = document.getElementById('contactRole');
  const messageInput = document.getElementById('contactMessage');
  const honeypot = document.getElementById('botField');
  const notice = document.getElementById('formNotice');
  const ADDRESS = 'solkarmaaz9@gmail.com';

  const fields = [
    {
      input: nameInput,
      check: v => v.length >= 2,
      message: 'Enter your name or company name.'
    },
    {
      input: emailInput,
      check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      message: 'Enter an email address like name@company.com.'
    },
    {
      input: messageInput,
      check: v => v.length >= 10,
      message: 'Write a short message, at least 10 characters.'
    }
  ];

  function validateField(field) {
    const ok = field.check(field.input.value.trim());
    const error = document.getElementById(`${field.input.id}Error`);
    error.textContent = ok ? '' : field.message;
    error.hidden = ok;
    if (ok) field.input.removeAttribute('aria-invalid');
    else field.input.setAttribute('aria-invalid', 'true');
    return ok;
  }

  // Once a field shows an error, clear it as soon as it is fixed
  fields.forEach(field => {
    field.input.addEventListener('input', () => {
      if (field.input.hasAttribute('aria-invalid')) validateField(field);
    });
  });

  // Returns the draft, or null after showing what needs fixing
  function buildDraft() {
    const invalid = fields.filter(field => !validateField(field));
    if (invalid.length > 0) {
      notice.hidden = true;
      invalid[0].input.focus();
      return null;
    }
    const name = nameInput.value.trim();
    const role = roleInput.value;
    return {
      subject: `[https://maazsolkar.github.io] ${role} from ${name}`,
      body: [
        'Hello Maaz,',
        '',
        `Name / Organization: ${name}`,
        `Inquiry Type: ${role}`,
        `Sender Email: ${emailInput.value.trim()}`,
        '',
        'Message:',
        messageInput.value.trim(),
        '',
        '---',
        'Sent via https://maazsolkar.github.io'
      ].join('\r\n')
    };
  }

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (honeypot && honeypot.value) return;

    const draft = buildDraft();
    if (!draft) return;

    window.location.href = `mailto:${ADDRESS}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;
    // The page can't tell whether an email app opened, so never claim the message was sent
    notice.textContent = `Your email app should now show the draft. It isn't sent until you press send there. If nothing opened, use "Copy message" and email it to ${ADDRESS}.`;
    notice.hidden = false;
  });

  document.getElementById('copyMessage').addEventListener('click', () => {
    const draft = buildDraft();
    if (!draft) return;
    window.copyToClipboard(`To: ${ADDRESS}\r\nSubject: ${draft.subject}\r\n\r\n${draft.body}`, `Message copied. Paste it into an email to ${ADDRESS}.`);
  });

})();
