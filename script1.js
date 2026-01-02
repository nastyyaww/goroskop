const zodiacData = [
    { name: "Овен", dates: "21 марта - 19 апреля", color: "#e74c3c", faIcon: "fas fa-fire", element: "Огонь", planet: "Марс", qualities: "Энергичность, смелость, амбициозность" },
    { name: "Телец", dates: "20 апреля - 20 мая", color: "#f39c12", faIcon: "fas fa-bull", element: "Земля", planet: "Венера", qualities: "Надежность, терпение, практичность" },
    { name: "Близнецы", dates: "21 мая - 20 июня", color: "#2ecc71", faIcon: "fas fa-users", element: "Воздух", planet: "Меркурий", qualities: "Общительность, любознательность, адаптивность" },
    { name: "Рак", dates: "21 июня - 22 июля", color: "#3498db", faIcon: "fas fa-crab", element: "Вода", planet: "Луна", qualities: "Заботливость, интуитивность, преданность" },
    { name: "Лев", dates: "23 июля - 22 августа", color: "#f1c40f", faIcon: "fas fa-crown", element: "Огонь", planet: "Солнце", qualities: "Щедрость, уверенность, творчество" },
    { name: "Дева", dates: "23 августа - 22 сентября", color: "#27ae60", faIcon: "fas fa-leaf", element: "Земля", planet: "Меркурий", qualities: "Аналитичность, трудолюбие, скромность" },
    { name: "Весы", dates: "23 сентября - 22 октября", color: "#9b59b6", faIcon: "fas fa-balance-scale", element: "Воздух", planet: "Венера", qualities: "Дипломатичность, романтичность, справедливость" },
    { name: "Скорпион", dates: "23 октября - 21 ноября", color: "#c0392b", faIcon: "fas fa-scorpion", element: "Вода", planet: "Плутон", qualities: "Страстность, решительность, проницательность" },
    { name: "Стрелец", dates: "22 ноября - 21 декабря", color: "#d35400", faIcon: "fas fa-bow-arrow", element: "Огонь", planet: "Юпитер", qualities: "Оптимизм, авантюризм, честность" },
    { name: "Козерог", dates: "22 декабря - 19 января", color: "#2c3e50", faIcon: "fas fa-mountain", element: "Земля", planet: "Сатурн", qualities: "Ответственность, дисциплина, целеустремленность" },
    { name: "Водолей", dates: "20 января - 18 февраля", color: "#3498db", faIcon: "fas fa-tint", element: "Воздух", planet: "Уран", qualities: "Независимость, оригинальность, гуманизм" },
    { name: "Рыбы", dates: "19 февраля - 20 марта", color: "#8e44ad", faIcon: "fas fa-fish", element: "Вода", planet: "Нептун", qualities: "Чувствительность, творчество, сострадание" }
];

const predictions = [
    "Сегодня вас ждет неожиданная встреча, которая изменит вашу жизнь!",
    "Ваша оригинальность привлечет внимание важного человека.",
    "Не бойтесь идти против течения - сегодня это принесет успех.",
    "Ваша интуиция сегодня на высоте - доверьтесь внутреннему голосу.",
    "Творческий проект принесет не только удовлетворение, но и прибыль.",
    "Кто-то нуждается в вашем сострадании - не оставайтесь в стороне.",
    "Ваша энергия сегодня безгранична - смело беритесь за новые дела!",
    "Решительные действия приведут к долгожданному прорыву.",
    "Не бойтесь конфликтов - они помогут расставить все по местам.",
    "Финансовая стабильность ждет вас в конце дня.",
    "Терпение и труд сегодня принесут ощутимые результаты.",
    "Не спешите принимать решения - обдумайте все детали.",
    "Интересное знакомство перерастет в полезное сотрудничество.",
    "Ваша общительность поможет решить давнюю проблему.",
    "Сегодня день информации - учитесь, читайте, общайтесь!",
    "Семейные дела потребуют внимания, но принесут радость.",
    "Ваша забота о близких вернется к вам сторицей.",
    "Прислушайтесь к эмоциям - они подскажут верный путь.",
    "Сегодня вы в центре внимания - используйте это с пользой!",
    "Творческая реализация принесет признание и успех.",
    "Ваша щедрость будет оценена по достоинству.",
    "Внимание к деталям предотвратит серьезные ошибки.",
    "Помощь коллеге обернется выгодным предложением для вас.",
    "Анализ прошлого опыта подскажет решение текущих проблем.",
    "Гармония в отношениях - ваша главная ценность сегодня.",
    "Дипломатический подход разрешит любой конфликт.",
    "Романтическая встреча может изменить вашу жизнь.",
    "Ваша проницательность поможет раскрыть чьи-то истинные намерения.",
    "Решительные перемены приведут к личностному росту.",
    "Таинственное событие откроет новые возможности.",
    "Путешествие или обучение принесут неожиданные плоды.",
    "Ваш оптимизм заразителен - делитесь им с окружающими!",
    "Честность сегодня - лучшая политика в любых делах.",
    "Упорный труд будет вознагражден повышением или премией.",
    "Дисциплина и планирование приведут к цели быстрее, чем ожидалось.",
    "Совет старшего коллеги окажется бесценным для карьеры."
];

let currentZodiacIndex = -1;
let isSpinning = false;
let wheelAngle = 0;

// DOM элементы
const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const submitBtn = document.getElementById('submitBtn');
const zodiacWheel = document.getElementById('zodiacWheel');
const zodiacName = document.getElementById('zodiacName');
const zodiacDates = document.getElementById('zodiacDates');
const zodiacIcon = document.getElementById('zodiacIcon');
const predictionText = document.getElementById('predictionText');
const elementSpan = document.getElementById('element');
const planetSpan = document.getElementById('planet');
const qualitiesSpan = document.getElementById('qualities');
const errorMessage = document.getElementById('errorMessage');

// ПОРЯДОК НА КОЛЕСЕ: начиная с 12 часов по часовой стрелке
const wheelOrder = [0,1,2,3,4,5,6,7,8,9,10,11];

// СОЗДАЕМ КОЛЕСО
function createWheel() {
    zodiacWheel.innerHTML = '';
    
    // Создаем колесо с conic-gradient (12 равных сегментов)
    const wheel = document.createElement('div');
    wheel.className = 'wheel';
    
    // Формируем градиент
    let gradient = 'conic-gradient(';
    for (let i = 0; i < 12; i++) {
        const signIndex = wheelOrder[i];
        const startAngle = i * 30;
        const endAngle = (i + 1) * 30;
        gradient += `${zodiacData[signIndex].color} ${startAngle}deg ${endAngle}deg`;
        if (i < 11) gradient += ', ';
    }
    gradient += ')';
    
    wheel.style.cssText = `
        width: 400px;
        height: 400px;
        border-radius: 50%;
        background: ${gradient};
        border: 10px solid #34495e;
        position: relative;
        margin: 0 auto;
        transition: transform 4s cubic-bezier(0.17, 0.67, 0.18, 0.99);
        box-shadow: 0 0 30px rgba(0,0,0,0.3);
    `;
    
    // Добавляем надписи
    for (let i = 0; i < 12; i++) {
        const signIndex = wheelOrder[i];
        const sign = zodiacData[signIndex];
        const centerAngle = i * 30 + 15; // Центр сегмента
        const rad = (centerAngle * Math.PI) / 180;
        const radius = 150;
        
        const label = document.createElement('div');
        label.className = 'wheel-label';
        label.innerHTML = `<i class="${sign.faIcon}"></i><br><span>${sign.name}</span>`;
        
        const x = 200 + Math.cos(rad) * radius;
        const y = 200 + Math.sin(rad) * radius;
        
        label.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            transform: translate(-50%, -50%) rotate(${centerAngle + 90}deg);
            color: white;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.8);
            font-weight: bold;
            font-size: 14px;
            text-align: center;
            z-index: 10;
        `;
        
        wheel.appendChild(label);
    }
    
    // Центр колеса
    const center = document.createElement('div');
    center.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 60px;
        height: 60px;
        background: white;
        border-radius: 50%;
        border: 5px solid #34495e;
        z-index: 5;
    `;
    wheel.appendChild(center);
    
    zodiacWheel.appendChild(wheel);
    
    // Указатель
    const pointer = document.createElement('div');
    pointer.innerHTML = '▼';
    pointer.style.cssText = `
        position: absolute;
        top: -30px;
        left: 50%;
        transform: translate(-50%);
        color: #e74c3c;
        font-size: 40px;
        text-shadow: 0 3px 10px rgba(0,0,0,0.3);
        z-index: 20;
        font-weight: bold;
    `;
    zodiacWheel.appendChild(pointer);
}

// ОПРЕДЕЛЯЕМ ЗНАК ПО ДАТЕ (ТОЧНАЯ ЛОГИКА ИЗ C++)
function getZodiacSign(day, month) {
    if (day < 1 || day > 31 || month < 1 || month > 12) {
        throw new Error("Некорректная дата!");
    }
    
    if (month === 2 && day > 29) {
        throw new Error("В феврале не может быть больше 29 дней!");
    }
    
    if ((month === 4 || month === 6 || month === 9 || month === 11) && day > 30) {
        throw new Error("В этом месяце только 30 дней!");
    }
    
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 10; // Водолей
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 11; // Рыбы
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 0;  // Овен
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 1;  // Телец
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 2;  // Близнецы
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 3;  // Рак
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 4;  // Лев
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 5;  // Дева
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 6; // Весы
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 7; // Скорпион
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 8; // Стрелец
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 9;  // Козерог
    
    throw new Error("Не удалось определить знак зодиака");
}

// ВРАЩАЕМ КОЛЕСО К НУЖНОМУ ЗНАКУ
const TOP_SIGN_INDEX = 9;
function spinToZodiac(zodiacIndex) {
     if (isSpinning)
         return;
         isSpinning = true;
          const wheel = zodiacWheel.querySelector('.wheel');
          const wheelPosition = (zodiacIndex - TOP_SIGN_INDEX + 12) % 12;
           const targetAngle = 360 - (wheelPosition * 30 + 15);
        const fullSpins = 3;
        const finalAngle = wheelAngle + fullSpins * 360 + targetAngle; 
        wheel.style.transform = `rotate(${finalAngle}deg)`; 
        wheelAngle = finalAngle;
        setTimeout(() => { showResult(zodiacIndex); 
            isSpinning = false; }, 3500); }

// ПОКАЗЫВАЕМ РЕЗУЛЬТАТ
function showResult(zodiacIndex) {
    const sign = zodiacData[zodiacIndex];
    
    // Обновляем информацию
    zodiacName.textContent = sign.name;
    zodiacDates.textContent = zodiacData.find(z => z.name === sign.name)?.dates || "";
    
    // Иконка
    zodiacIcon.innerHTML = `<i class="${sign.faIcon}"></i>`;
    zodiacIcon.style.background = `linear-gradient(135deg, ${sign.color}, #333)`;
    
    // Случайное предсказание для этого знака
    const startIdx = zodiacIndex * 3;
    const randomPrediction = predictions[startIdx + Math.floor(Math.random() * 3)];
    predictionText.textContent = randomPrediction;
    
    // Характеристики
    elementSpan.textContent = sign.element;
    planetSpan.textContent = sign.planet;
    qualitiesSpan.textContent = sign.qualities;
}


function spinToZodiac(zodiacIndex) {
    if (isSpinning) return;
    isSpinning = true;

    const wheel = zodiacWheel.querySelector('.wheel');
    const wheelPosition = (zodiacIndex - TOP_SIGN_INDEX + 12) % 12;
    const targetAngle = 360 - (wheelPosition * 30 + 15);
    const fullSpins = 3;
    const finalAngle = targetAngle + fullSpins * 360;

    // 🔑 Сначала возвращаем колесо в исходное положение
    wheel.style.transition = "transform 1s ease"; 
    wheel.style.transform = "rotate(0deg)";

    // После завершения возврата запускаем основное вращение
    setTimeout(() => {
        wheel.style.transition = "transform 4s cubic-bezier(0.17, 0.67, 0.18, 0.99)";
        wheel.style.transform = `rotate(${finalAngle}deg)`;

        wheelAngle = finalAngle % 360;

        setTimeout(() => {
            showResult(zodiacIndex);
            isSpinning = false;
        }, 4000);
    }, 1000); // ждём 1 секунду возврата
}

// ОБРАБОТЧИК КНОПКИ
submitBtn.addEventListener('click', () => {
    try {
        const day = parseInt(dayInput.value);
        const month = parseInt(monthInput.value);
        
        // 1. Определяем знак по дате
        currentZodiacIndex = getZodiacSign(day, month);
        
        // 2. Вращаем колесо К ЭТОМУ ЗНАКУ
        spinToZodiac(currentZodiacIndex);
        
        // 3. Скрываем ошибку
        errorMessage.style.display = 'none';
        
    } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.style.display = 'block';
    }
});

// ИНИЦИАЛИЗАЦИЯ
document.addEventListener('DOMContentLoaded', () => {
    createWheel();
    
    // Устанавливаем сегодняшнюю дату
   /* const today = new Date();
    dayInput.value = today.getDate();
    monthInput.value = today.getMonth() + 1;*/
    
    // Предварительный текст
    predictionText.textContent = "Введите дату рождения и нажмите кнопку!";
});

// ПРОВЕРКА ВВОДА
dayInput.addEventListener('input', () => {
    let value = parseInt(dayInput.value);
    if (isNaN(value) || value < 1) dayInput.value = " ";
    if (value > 31) dayInput.value = 31;
});

monthInput.addEventListener('change', () => {
    const month = parseInt(monthInput.value);
    const day = parseInt(dayInput.value);
    
    if ((month === 4 || month === 6 || month === 9 || month === 11) && day > 30) {
        dayInput.value = 30;
    }
    if (month === 2 && day > 29) {
        dayInput.value = 29;
    }
});