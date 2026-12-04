(() => {
  const modalElement = document.getElementById('launchCountdownModal');
  if (!modalElement) return;

  const storageKey = 'gmshop-launch-countdown-seen';
  const launchAt = Date.parse('2027-01-01T00:00:00+05:30');
  const fields = {
    days: document.getElementById('launch-countdown-days'),
    hours: document.getElementById('launch-countdown-hours'),
    minutes: document.getElementById('launch-countdown-minutes'),
    seconds: document.getElementById('launch-countdown-seconds'),
  };
  const title = document.getElementById('launch-countdown-title');
  const status = document.getElementById('launch-countdown-status');

  if (Object.values(fields).some((field) => !field) || !title || !status) {
    throw new Error('Launch countdown markup is incomplete.');
  }

  function readSeenFlag() {
    try {
      return window.sessionStorage.getItem(storageKey) === '1';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'SecurityError') return false;
      throw error;
    }
  }

  function rememberSeen() {
    try {
      window.sessionStorage.setItem(storageKey, '1');
    } catch (error) {
      if (error instanceof DOMException && ['SecurityError', 'QuotaExceededError'].includes(error.name)) return;
      throw error;
    }
  }

  function updateCountdown() {
    const remaining = launchAt - Date.now();
    if (remaining <= 0) {
      fields.days.textContent = '00';
      fields.hours.textContent = '00';
      fields.minutes.textContent = '00';
      fields.seconds.textContent = '00';
      title.textContent = 'GMSHOP app launch day is here!';
      status.textContent = 'Launch day is here. Visit app availability for the latest download details.';
      return false;
    }

    const seconds = Math.floor(remaining / 1000);
    fields.days.textContent = String(Math.floor(seconds / 86400)).padStart(2, '0');
    fields.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, '0');
    fields.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    fields.seconds.textContent = String(seconds % 60).padStart(2, '0');
    return true;
  }

  const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
  let countdownInterval;

  modalElement.addEventListener('show.bs.modal', () => {
    rememberSeen();
    updateCountdown();
    countdownInterval = window.setInterval(() => {
      if (!updateCountdown()) window.clearInterval(countdownInterval);
    }, 1000);
  });

  modalElement.addEventListener('hidden.bs.modal', () => {
    window.clearInterval(countdownInterval);
  });

  if (!readSeenFlag()) {
    window.setTimeout(() => modal.show(), 900);
  }
})();
