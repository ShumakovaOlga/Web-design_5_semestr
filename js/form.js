// Умная форма записи: подсказывает при вводе и открывает окно «Спасибо» с данными посетителя
const form = document.querySelector('.needs-validation');
const nameInput = document.querySelector('#name');
const phoneInput = document.querySelector('#phone');
const gradeInput = document.querySelector('#grade');
const thanksName = document.querySelector('#thanksName');
const thanksPhone = document.querySelector('#thanksPhone');

// Телефон: что бы ни ввели, превращаем в вид +7 900 123 45 67
phoneInput.addEventListener('input', function () {
  let digits = phoneInput.value.replace(/\D/g, '');          // оставляем только цифры
  if (digits[0] === '7' || digits[0] === '8') {
    digits = digits.slice(1);                                // 7 или 8 в начале — это код страны
  }
  digits = digits.slice(0, 10);                              // в номере 10 цифр после +7

  let text = '';
  if (digits.length > 0) text = '+7 ' + digits.slice(0, 3);
  if (digits.length > 3) text += ' ' + digits.slice(3, 6);
  if (digits.length > 6) text += ' ' + digits.slice(6, 8);
  if (digits.length > 8) text += ' ' + digits.slice(8, 10);
  phoneInput.value = text;
});

// Класс: только цифры
gradeInput.addEventListener('input', function () {
  gradeInput.value = gradeInput.value.replace(/\D/g, '');
});

// Нажатие «Запись на пробное»
form.addEventListener('submit', function (event) {
  event.preventDefault();                                    // страница не перезагружается
  form.classList.add('was-validated');                       // неверные поля подсвечиваются красным

  if (!form.checkValidity()) return;                         // есть ошибки — окно не открываем

  // подставляем в окно имя и телефон посетителя
  const userName = nameInput.value.trim();
  thanksName.textContent = userName ? ', ' + userName[0].toUpperCase() + userName.slice(1) : '';
  thanksPhone.textContent = phoneInput.value;

  new bootstrap.Modal('#thanksModal').show();                // открываем окно

  form.reset();                                              // очищаем форму
  form.classList.remove('was-validated');
});
