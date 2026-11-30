document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault(); // Отменяем перезагрузку страницы

  const emailInput = document.getElementById('email');
  const emailValue = emailInput.value;
  const msgElement = document.getElementById('formMsg');

  // Валидация email (проверка на наличие @)
  if (!emailValue.includes('@')) {
    msgElement.style.color = '#e63946';
    msgElement.textContent = 'Ошибка: Email должен содержать символ @';
    return;
  }

  // Успешная отправка (имитация)
  msgElement.style.color = '#2a9d8f';
  msgElement.textContent = 'Спасибо! Ваша заявка отправлена. Мы скоро свяжемся с вами.';
  
  // Очищаем форму
  this.reset();
});
