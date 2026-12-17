
const symbols = ['+', '−', '×', '÷', '=', 'π', '√', '∑', '%'];
const colors = ['#FA6E06', '#0015B0'];     

let drawing = false;                       // зажата ли мышь
let dragged = false;                       // тянули ли мышь)
let lastX = 0;
let lastY = 0;

function addSymbol(x, y, dx, dy) {
  const item = document.createElement('span');
  item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  item.style.cssText = 'position: fixed; z-index: 2000; pointer-events: none; ' +
                       'font: 700 24px Arial, sans-serif; text-shadow: 0 0 3px #fff;';
  item.style.left = x + 'px';
  item.style.top = y + 'px';
  item.style.color = colors[Math.floor(Math.random() * colors.length)];
  document.body.append(item);

  const flight = item.animate([
    { transform: 'translate(-50%, -50%)', opacity: 1 },
    { transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px)) rotate(180deg)', opacity: 0 }
  ], { duration: 900, easing: 'ease-out' });
  flight.onfinish = function () { item.remove(); };
}

// По ссылкам, кнопкам, полям формы и всплывающим окнам символы не показываем
function isFreePlace(event) {
  return !event.target.closest('a, button, input, select, textarea, label, .modal');
}

// Мышь зажали на пустом месте 
document.addEventListener('mousedown', function (event) {
  dragged = false;
  if (!isFreePlace(event)) return;
  drawing = true;
  lastX = event.clientX;
  lastY = event.clientY;
  document.body.style.userSelect = 'none'; 
});

// Ведём мышь — через каждые 25px добавляем символ
document.addEventListener('mousemove', function (event) {
  if (!drawing) return;
  if (Math.hypot(event.clientX - lastX, event.clientY - lastY) < 25) return;
  lastX = event.clientX;
  lastY = event.clientY;
  dragged = true;
  addSymbol(event.clientX, event.clientY, Math.random() * 40 - 20, Math.random() * 30 + 10);
});

document.addEventListener('mouseup', function () {
  drawing = false;
  document.body.style.userSelect = '';
});

// Обычный клик по пустому месту 
document.addEventListener('click', function (event) {
  if (dragged || !isFreePlace(event)) return;
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI * 2 * i) / 8 + Math.random();
    const distance = 50 + Math.random() * 60;
    addSymbol(event.clientX, event.clientY, Math.cos(angle) * distance, Math.sin(angle) * distance);
  }
});
