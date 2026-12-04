document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('retailer-form');
  if (!form) return;

  const status = document.getElementById('retailer-form-status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.classList.add('was-validated');

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const application = {
      contactName: document.getElementById('retailer-contact-name').value.trim(),
      shopName: document.getElementById('retailer-shop-name').value.trim(),
      phone: document.getElementById('retailer-phone').value.trim(),
      email: document.getElementById('retailer-email').value.trim(),
      location: document.getElementById('retailer-location').value.trim(),
      category: document.getElementById('retailer-category').value,
      message: document.getElementById('retailer-message').value.trim() || 'Not provided',
      contactConsent: 'Yes',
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
