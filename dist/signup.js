// RB Games launch sign-up (Brevo, double opt-in). Works without JS as a normal form post.
document.querySelectorAll('form[data-brevo-signup]').forEach(form => {
  const status = form.querySelector('[data-signup-status]');
  form.addEventListener('submit', async (e) => {
    if (!window.fetch || !window.FormData) return;
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.disabled = true; status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action + (form.action.includes('?') ? '&' : '?') + 'isAjax=1', { method: 'POST', body: new FormData(form) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        form.reset();
        status.textContent = 'Almost done! Check your inbox and click the link in our email to confirm your sign-up.';
      } else {
        status.textContent = 'That did not work. Please check your email address and try again.';
      }
    } catch (err) {
      status.textContent = 'That did not work. Please try again, or email rikki@rbgames.dev.';
    }
    btn.disabled = false;
  });
});
