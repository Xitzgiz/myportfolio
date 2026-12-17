document.querySelectorAll('.build-image, .thumbnail-image, .ui-image').forEach((link) => {
  link.removeAttribute('href');
  link.removeAttribute('target');
  link.removeAttribute('rel');
  link.setAttribute('aria-disabled', 'true');
  link.querySelector('img').draggable = false;
  link.addEventListener('dragstart', (event) => event.preventDefault());
  link.addEventListener('click', (event) => event.preventDefault());
});

const discordCopy = document.querySelector('.copy-discord');

discordCopy.addEventListener('click', async () => {
  const originalText = '@dfwcxt';
  try {
    await navigator.clipboard.writeText(discordCopy.dataset.copy);
    discordCopy.textContent = 'Copied!';
  } catch {
    const fallback = document.createElement('textarea');
    fallback.value = discordCopy.dataset.copy;
    fallback.setAttribute('readonly', '');
    fallback.style.position = 'fixed';
    fallback.style.opacity = '0';
    document.body.appendChild(fallback);
    fallback.select();
    const copied = document.execCommand('copy');
    fallback.remove();
    discordCopy.textContent = copied ? 'Copied!' : discordCopy.dataset.copy;
  }
  window.setTimeout(() => {
    discordCopy.textContent = originalText;
  }, 1400);
});
