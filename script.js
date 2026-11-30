document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('formMsg').textContent =
    'Спасибо! Сообщение отправлено (демо).';
  e.target.reset();
});
