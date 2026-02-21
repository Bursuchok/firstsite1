// ============ ТЕМА (ТЕМНА/СВІТЛА) ============
const themeBtn = document.getElementById('themeBtn');
const body = document.body;

// Завантажуємо тему з localStorage
if(localStorage.getItem('theme') === 'light') {
    body.classList.add('light-theme');
    themeBtn.textContent = '☀️ Світла тема';
}

themeBtn.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    if(body.classList.contains('light-theme')) {
        themeBtn.textContent = '☀️ Світла тема';
        localStorage.setItem('theme', 'light');
    } else {
        themeBtn.textContent = '🌙 Темна тема';
        localStorage.setItem('theme', 'dark');
    }
});

// ============ ЛІЧИЛЬНИК КЛІКІВ ============
const clickBtn = document.getElementById('clickBtn');
const message = document.getElementById("message");
let clickCount = parseInt(localStorage.getItem('clickCount')) || 0;

function updateClickCount() {
    message.textContent = `Ви натиснули ${clickCount} разів! 🎉`;
}

clickBtn.addEventListener('click', () => {
    clickCount++;
    localStorage.setItem('clickCount', clickCount);
    updateClickCount();
    clickBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        clickBtn.style.transform = 'scale(1)';
    }, 100);
});

updateClickCount();

// ============ МОДАЛЬНЕ ВІКНО КАЛЬКУЛЯТОРА ============
const openBtn = document.getElementById("openCalc");
const modal = document.getElementById("calculator");
const closeBtn = document.getElementById("closeCalc");
const calcBtn = document.getElementById("calculate");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const expression = document.getElementById("expression");
const resultDiv = document.getElementById("result");
const historyDiv = document.getElementById("history");

// Завантажуємо історію з localStorage
let calculationHistory = JSON.parse(localStorage.getItem('calcHistory')) || [];

// Відкривання модалу
openBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
});

// Закривання модалу
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Закривання при клацанні ззовні
window.addEventListener('click', (e) => {
    if(e.target === modal) {
        modal.style.display = 'none';
    }
});

// Функція для оновлення історії
function displayHistory() {
    historyDiv.innerHTML = '';
    calculationHistory.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.textContent = `${item.expr} = ${item.result}`;
        historyDiv.appendChild(div);
    });
}

displayHistory();

// ============ ОСНОВНИЙ КАЛЬКУЛЯТОР ============
calcBtn.addEventListener('click', () => {
    const exp = expression.value.trim();
    
    if(!exp) {
        resultDiv.textContent = "❌ Помилка: поле порожне!";
        return;
    }
    
    try {
        // Обчислюємо вираз
        const res = eval(exp);
        
        // Перевіряємо чи результат - число
        if(typeof res === 'number') {
            resultDiv.textContent = `✅ Результат: ${res}`;
            
            // Додаємо до історії
            calculationHistory.unshift({expr: exp, result: res});
            
            // Зберігаємо тільки останні 10 операцій
            if(calculationHistory.length > 10) {
                calculationHistory.pop();
            }
            
            localStorage.setItem('calcHistory', JSON.stringify(calculationHistory));
            displayHistory();
        } else {
            resultDiv.textContent = "❌ Помилка: невірний результат!";
        }
    } catch(error) {
        resultDiv.textContent = "❌ Помилка: невірний вираз!";
    }
});

// Обчислення при натисканні Enter
expression.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') {
        calcBtn.click();
    }
});

// Очищення поля
clearBtn.addEventListener('click', () => {
    expression.value = '';
    resultDiv.textContent = '';
    expression.focus();
});

// Копіювання результату
copyBtn.addEventListener('click', () => {
    const text = resultDiv.textContent;
    if(text) {
        navigator.clipboard.writeText(text).then(() => {
            copyBtn.textContent = '✅ Скопійовано!';
            setTimeout(() => {
                copyBtn.textContent = 'Копіювати';
            }, 2000);
        });
    }
});

// ============ КОНВЕРТЕР ОДИНИЦЬ ============
const convertInput = document.getElementById('convertInput');
const convertFrom = document.getElementById('convertFrom');
const convertBtn = document.getElementById('convertBtn');
const convertResult = document.getElementById('convertResult');

const converters = {
    'm-km': (val) => ({result: (val / 1000).toFixed(4), unit: 'км'}),
    'km-m': (val) => ({result: (val * 1000).toFixed(2), unit: 'м'}),
    'c-f': (val) => ({result: ((val * 9/5) + 32).toFixed(2), unit: '°F'}),
    'f-c': (val) => ({result: ((val - 32) * 5/9).toFixed(2), unit: '°C'}),
    'kg-lb': (val) => ({result: (val * 2.20462).toFixed(2), unit: 'фунтів'}),
    'lb-kg': (val) => ({result: (val / 2.20462).toFixed(2), unit: 'кг'}),
};

convertBtn.addEventListener('click', () => {
    const value = parseFloat(convertInput.value);
    
    if(isNaN(value)) {
        convertResult.textContent = "❌ Помилка: введіть число!";
        return;
    }
    
    const convType = convertFrom.value;
    const conversion = converters[convType](value);
    
    convertResult.textContent = `✅ ${value} = ${conversion.result} ${conversion.unit}`;
});

// Конвертація при натисканні Enter
convertInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') {
        convertBtn.click();
    }
});

// ============ КОТИК ============
const cat = document.getElementById('cat');

// Котик сидить в кутку справа внизу
cat.style.bottom = '20px';
cat.style.right = '20px';

// Стежимо за рухом мишки для напрямку взгляду котика
document.addEventListener('mousemove', (e) => {
    const catRect = cat.getBoundingClientRect();
    const catCenterX = catRect.left + catRect.width / 2;
    const catCenterY = catRect.top + catRect.height / 2;
    
    const dx = e.clientX - catCenterX;
    const dy = e.clientY - catCenterY;
    
    // Дивимо в яку сторону дивиться котик
    const isFacingLeft = dx < 0;
    
    cat.style.transform = isFacingLeft ? 'scaleX(-1)' : 'scaleX(1)';
});

// ============ ЗВУКИ ТА АНІМАЦІЇ ============
function playSound(frequency = 500, duration = 100) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration / 1000);
    } catch(e) {
        console.log('Звук не підтримується');
    }
}

// Звук при наведенні на кнопку
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        playSound(600, 80);
        cat.classList.add('jumping');
        setTimeout(() => cat.classList.remove('jumping'), 300);
    });
});

// Звук при кліканні
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
        playSound(800, 120);
    });
});
