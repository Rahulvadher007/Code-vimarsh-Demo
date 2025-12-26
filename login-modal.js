document.addEventListener('DOMContentLoaded', () => {
  /* Login Modal */
  const modal = document.getElementById('loginModal');
  const openBtn = document.querySelector('.nav__cta');
  const closeBtn = modal?.querySelector('.modal__close');
  const overlay = modal?.querySelector('.modal__overlay');
  const loginForm = document.getElementById('loginForm');
  const googleBtn = document.getElementById('googleSignIn');

  function openModal() {
    modal?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal?.classList.remove('open');
    document.body.style.overflow = '';
  }
  openBtn?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', closeModal);

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login submitted (frontend-only demo)');
    closeModal();
    loginForm.reset();
  });

  googleBtn?.addEventListener('click', () => {
    alert('Google Sign-In (UI-only demo)');
    closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal();
  });
});
