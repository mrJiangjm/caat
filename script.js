document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) { event.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

document.querySelector('.copy-btn')?.addEventListener('click', async (event) => {
  const button = event.currentTarget;
  const text = document.getElementById(button.dataset.copy).innerText;
  try { await navigator.clipboard.writeText(text); button.textContent = 'Copied'; setTimeout(() => { button.textContent = 'Copy'; }, 1600); }
  catch { button.textContent = 'Select text'; }
});
