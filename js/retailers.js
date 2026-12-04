document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-retailer-enquiry-form]').forEach((form) => {
    const status = form.parentElement.querySelector('[data-retailer-form-status]');
    if (!status) throw new Error('Retailer enquiry form is missing its status message.');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      form.classList.add('was-validated');

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const getValue = (name) => form.querySelector(`[name="${name}"]`).value.trim();
      const application = {
        contactName: getValue('contactName'),
        shopName: getValue('shopName'),
        phone: getValue('phone'),
        email: getValue('email'),
        location: getValue('location'),
        category: getValue('category'),
        message: getValue('message') || 'Not provided',
        contactConsent: form.querySelector('[name="contactConsent"]').checked ? 'Yes' : 'No',
      };

      const body = [
        'GMSHOP retailer onboarding enquiry',
        '',
        `Contact name: ${application.contactName}`,
        `Shop / business name: ${application.shopName}`,
        `Mobile number: ${application.phone}`,
        `Email address: ${application.email}`,
        `City and shop locality: ${application.location}`,
        `Main product category: ${application.category}`,
        `Additional details: ${application.message}`,
        `Permission to contact about onboarding: ${application.contactConsent}`,
      ].join('\n');
      const subject = `GMSHOP Retailer Enquiry - ${application.shopName}`;
      const emailUrl = `mailto:${GMSHOP_CONFIG.CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      status.textContent = 'Your email app should open with the enquiry details. Review them and press Send to submit; if it does not open, email support@gmshop.in.';
      status.classList.remove('d-none');
      window.location.href = emailUrl;
    });
  });
});
