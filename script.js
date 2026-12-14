// ===== ДАННЫЕ КВЕСТА =====
const gameData = {
    locations: [
        {
            id: 1,
            name: "Большой зал",
            icon: "🏰",
            description: "Начало пути. Дамблдор встречает тебя у входа.",
            tasks: [
                {
                    type: "bonus",
                    badge: "Разминка",
                    ogeNum: "",
                    question: "Вычислите: 5² − 3²",
                    options: ["8", "16", "34", "4"],
                    answer: "16",
                    hint: null
                },
                {
                    type: "main",
                    badge: "Основное задание",
                    ogeNum: "ОГЭ №6",
                    question: "Найдите значение выражения: 2 · 3³ − 4 · 2²",
                    options: ["38", "22", "70", "14"],
                    answer: "38",
                    bonusHint: "Помни порядок действий: сначала степень, потом умножение, потом вычитание. 3³ = 27, 2² = 4"
                }
            ],
            reward: { name: "Карта Хогвартса", icon: "🗺️" },
            rewardText: "Ты получил Карту Хогвартса! Теперь ты можешь найти все тайные ходы замка."
        },
        {
            id: 2,
            name: "Библиотека",
            icon: "📚",
            description: "Мадам Пинс поможет найти нужные заклинания.",
            tasks: [
                {
                    type: "bonus",
                    badge: "Разминка",
                    ogeNum: "",
                    question: "Найдите значение выражения: 1,5 · 10³",
                    options: ["150", "1500", "15000", "0,15"],
                    answer: "1500",
                    hint: null
                },
                {
                    type: "main",
                    badge: "Основное задание",
                    ogeNum: "ОГЭ №6",
                    question: "Найдите значение выражения: (2/3 + 1/6) · 18",
                    options: ["12", "15", "9", "18"],
                    answer: "15",
                    bonusHint: "Примени распределительное свойство: умножь каждое слагаемое в скобках на 18 отдельно, потом сложи результаты."
                }
            ],
            reward: { name: "Ключ от оранжереи", icon: "🔑" },
            rewardText: "Ты нашёл Ключ от оранжереи среди старых книг!"
        },
        {
            id: 3,
            name: "Оранжерея",
            icon: "🌿",
            description: "Профессор Спраут охраняет волшебные растения.",
            tasks: [
                {
                    type: "bonus",
                    badge: "Разминка",
                    ogeNum: "",
                    question: "Решите уравнение x² = 81. Укажите положительный корень.",
                    options: ["9", "−9", "±9", "81"],
                    answer: "9",
                    hint: null
                },
                {
                    type: "main",
                    badge: "Основное задание",
                    ogeNum: "ОГЭ №7",
                    question: "Решите уравнение: x² − 7x + 12 = 0. Укажите больший корень.",
                    options: ["3", "4", "7", "12"],
                    answer: "4",
                    bonusHint: "Для квадратного уравнения ax²+bx+c=0 найди дискриминант D = b²−4ac, затем корни по формуле. Или разложи на множители: подбери два числа, произведение которых = 12, а сумма = 7."
                }
            ],
            reward: { name: "Волшебная ветка", icon: "🌿" },
            rewardText: "Волшебная ветка сама прыгнула тебе в руки! Она светится мягким зелёным светом."
        },
        {
            id: 4,
            name: "Класс зельеварения",
            icon: "🧪",
            description: "Снегг требует точных расчётов в рецептах зелий.",
            tasks: [
                {
                    type: "main",
                    badge: "Задание",
                    ogeNum: "ОГЭ №8",
                    question: "Зелье содержит 20% экстракта аконита. Сколько миллилитров экстракта содержится в 350 мл зелья?",
                    answer: "70",
                    dumbledoreHint: "Чтобы найти процент от числа, умножь число на процент и раздели на 100. Или: 20% = 0,2, значит нужно 350 · 0,2"
                }
            ],
            reward: { name: "Зелье невидимости", icon: "🧪" },
            rewardText: "Ты сварил идеальное Зелье невидимости! Оно переливается серебристым цветом."
        },
        {
            id: 5,
            name: "Башня астрономии",
            icon: "🔭",
            description: "Профессор Синистра изучает движение звёзд и поездов.",
            tasks: [
                {
                    type: "main",
                    badge: "Задание",
                    ogeNum: "ОГЭ №9",
                    question: "Хогвартс-экспресс проходит расстояние между Лондоном и Хогвартсом за 4 часа, а товарный поезд — за 6 часов. Скорость экспресса на 30 км/ч больше скорости товарного поезда. Найдите расстояние между станциями (в км).",
                    answer: "360",
                    dumbledoreHint: "Обозначь скорость товарного поезда за v. Тогда скорость экспресса = v + 30. Расстояние одинаковое: 4(v+30) = 6v. Реши уравнение и найди расстояние."
                }
            ],
            reward: { name: "Звёздный компас", icon: "🧭" },
            rewardText: "Звёздный компас указывает путь даже в самую тёмную ночь!"
        },
        {
            id: 6,
            name: "Комната предсказаний",
            icon: "🔮",
            description: "Профессор Трелони видит будущее в числах.",
            tasks: [
                {
                    type: "main",
                    badge: "Задание",
                    ogeNum: "ОГЭ №10",
                    question: "В мешке лежит 25 волшебных шаров: 8 красных, 7 синих, 5 зелёных, остальные — золотые. Наугад вынимают один шар. Найдите вероятность того, что он золотой. Ответ запишите в виде десятичной дроби.",
                    answer: "0.2",
                    dumbledoreHint: "Сначала найди количество золотых шаров: 25 − 8 − 7 − 5. Затем вероятность = количество золотых / общее количество."
                }
            ],
            reward: { name: "Хрустальный шар", icon: "🔮" },
            rewardText: "Хрустальный шар мерцает, показывая твоё светлое будущее!"
        },
        {
            id: 7,
            name: "Запретный лес",
            icon: "🌲",
            description: "Среди деревьев скрываются графики функций.",
            tasks: [
                {
                    type: "main",
                    badge: "Задание",
                    ogeNum: "ОГЭ №11",
                    question: "Функция задана формулой y = x² − 6x + 5. Найдите наименьшее значение этой функции.",
                    answer: "-4",
                    dumbledoreHint: "Выдели полный квадрат: y = (x−3)² − 9 + 5 = (x−3)² − 4. Так как (x−3)² ≥ 0, наименьшее значение достигается при x = 3 и равно −4."
                }
            ],
            reward: { name: "Светящийся посох", icon: "✨" },
            rewardText: "Светящийся посох освещает путь через самые тёмные места!"
        },
        {
            id: 8,
            name: "Комната требований",
            icon: "🚪",
            description: "Комната появляется, когда ты действительно нуждаешься в помощи.",
            tasks: [
                {
                    type: "main",
                    badge: "Задание",
                    ogeNum: "ОГЭ №12",
                    question: "Дана арифметическая прогрессия: 5, 9, 13, 17, ... Найдите 12-й член этой прогрессии.",
                    answer: "49",
                    dumbledoreHint: "Формула n-го члена арифметической прогрессии: aₙ = a₁ + (n−1)·d, где a₁ — первый член, d — разность прогрессии. Здесь a₁ = 5, d = 9 − 5 = 4."
                }
            ],
            reward: { name: "Ключ от подвала", icon: "🗝️" },
            rewardText: "Ключ от подвала Хогвартса оказался здесь! Он холодный и покрыт рунами."
        },
        {
            id: 9,
            name: "Подвал Хогвартса",
            icon: "🏚️",
            description: "Тёмные коридоры хранят древние формулы.",
            tasks: [
                {
                    type: "main",
                    badge: "Задание",
                    ogeNum: "ОГЭ №14–15",
                    question: "Площадь прямоугольного зала равна 180 м². Одна его стена на 3 м длиннее другой. Найдите периметр зала (в метрах).",
                    answer: "54",
                    dumbledoreHint: "Пусть меньшая сторона = x, тогда большая = x + 3. Площадь: x(x+3) = 180. Реши квадратное уравнение x² + 3x − 180 = 0. Найди стороны и вычисли периметр P = 2(a+b)."
                }
            ],
            reward: { name: "Философский камень", icon: "💎" },
            rewardText: "Философский камень найден! Он переливается всеми цветами радуги."
        },
        {
            id: 9.5,
            name: "Коридор к Парадному залу",
            icon: "🚪",
            description: "Последнее испытание перед финалом!",
            tasks: [],
            reward: null,
            rewardText: ""
        },
        {
            id: 10,
            name: "Парадный зал",
            icon: "⭐",
            description: "Финал! Верни новогоднюю звезду на ёлку!",
            tasks: [
                {
                    type: "main",
                    badge: "Задание 1 из 3",
                    ogeNum: "ОГЭ №16",
                    question: "В треугольнике ABC угол A равен 40°, угол B равен 75°. Найдите угол C (в градусах).",
                    answer: "65",
                    dumbledoreHint: "Сумма углов треугольника равна 180°. Значит угол C = 180° − 40° − 75°."
                },
                {
                    type: "main",
                    badge: "Задание 2 из 3",
                    ogeNum: "ОГЭ №17",
                    question: "Найдите площадь прямоугольного треугольника, если его катеты равны 5 и 12.",
                    answer: "30",
                    dumbledoreHint: "Площадь прямоугольного треугольника равна половине произведения его катетов: S = (a · b) / 2."
                },
                {
                    type: "main",
                    badge: "Задание 3 из 3",
                    ogeNum: "ОГЭ №18",
                    question: "Диагонали ромба равны 6 и 8. Найдите сторону ромба.",
                    answer: "5",
                    dumbledoreHint: "Диагонали ромба пересекаются под прямым углом и делятся пополам. Каждая сторона — гипотенуза прямоугольного треугольника с катетами, равными половинам диагоналей: 3 и 4. Примени теорему Пифагора."
                }
            ],
            reward: { name: "Новогодняя звезда", icon: "⭐" },
            rewardText: "Новогодняя звезда зажглась! Праздник спасён!"
        }
    ]
};

// ===== СОСТОЯНИЕ ИГРЫ =====
let gameState = {
    currentLocation: 0,
    currentTask: 0,
    inventory: [],
    completedLocations: [],
    bonusSolved: {},      // {locationId: true} — бонусные задания решены
    hintsUsed: {},        // {locationId_taskIndex: true} — подсказки использованы
    dumbledoreHints: 3,   // количество подсказок Дамблдора
    dumbledoreUsed: {},   // {locationId_taskIndex: true}
    taskSolved: {}        // {locationId_taskIndex: true}
};

// ===== СОЗДАНИЕ СНЕЖИНОК =====
function createSnowflakes() {
    const container = document.getElementById('snowflakes');
    const flakes = ['❄', '❅', '❆', '✦', '•'];
    for (let i = 0; i < 40; i++) {
        const flake = document.createElement('div');
        flake.className = 'snowflake';
        flake.textContent = flakes[Math.floor(Math.random() * flakes.length)];
        flake.style.left = Math.random() * 100 + '%';
        flake.style.fontSize = (Math.random() * 1.2 + 0.4) + 'em';
        flake.style.opacity = Math.random() * 0.6 + 0.2;
        flake.style.animationDuration = (Math.random() * 8 + 6) + 's';
        flake.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(flake);
    }
}

// ===== СОЗДАНИЕ ГИРЛЯНДЫ =====
function createGarland() {
    const garland = document.getElementById('garland');
    for (let i = 0; i < 30; i++) {
        const light = document.createElement('div');
        light.className = 'garland-light';
        garland.appendChild(light);
    }
}

// ===== ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ =====
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// ===== СТАРТ ИГРЫ =====
function startGame() {
    gameState = {
        currentLocation: 0,
        currentTask: 0,
        inventory: [],
        completedLocations: [],
        bonusSolved: {},
        hintsUsed: {},
        dumbledoreHints: 3,
        dumbledoreUsed: {},
        taskSolved: {}
    };
    showScreen('map-screen');
    renderMap();
    renderInventory();
}

function restartGame() {
    startGame();
}

// ===== РЕНДЕРИНГ КАРТЫ =====
function renderMap() {
    const container = document.getElementById('map-locations');
    container.innerHTML = '';

    const locations = gameData.locations.filter(l => l.id !== 9.5);

    locations.forEach((loc, index) => {
        const node = document.createElement('div');
        node.className = 'location-node';

        const isCompleted = gameState.completedLocations.includes(loc.id);
        const isAvailable = isLocationAvailable(loc.id);
        const isLocked = !isCompleted && !isAvailable;

        if (isCompleted) node.classList.add('completed');
        else if (isAvailable) node.classList.add('available');
        else node.classList.add('locked');

        let statusText = '';
        if (isCompleted) statusText = 'Пройдено';
        else if (isAvailable) statusText = 'Доступно';
        else statusText = 'Закрыто';

        node.innerHTML = `
            <span class="location-icon">${loc.icon}</span>
            <span class="location-name">${loc.name}</span>
            <span class="location-status">${statusText}</span>
        `;

        if (isAvailable && !isCompleted) {
            node.onclick = () => enterLocation(loc.id);
        }

        container.appendChild(node);
    });

    // Обновляем счётчик подсказок
    document.getElementById('hints-count').textContent = gameState.dumbledoreHints;
}

function isLocationAvailable(locationId) {
    if (locationId === 1) return true;
    // Находим индекс локации
    const locations = gameData.locations.filter(l => l.id !== 9.5);
    const idx = locations.findIndex(l => l.id === locationId);
    if (idx <= 0) return false;
    const prevLocation = locations[idx - 1];
    return gameState.completedLocations.includes(prevLocation.id);
}

// ===== ВХОД В ЛОКАЦИЮ =====
function enterLocation(locationId) {
    const location = gameData.locations.find(l => l.id === locationId);
    if (!location || location.tasks.length === 0) return;

    gameState.currentLocation = locationId;
    gameState.currentTask = 0;

    showScreen('task-screen');
    renderTask();
}

// ===== РЕНДЕРИНГ ЗАДАНИЯ =====
function renderTask() {
    const location = gameData.locations.find(l => l.id === gameState.currentLocation);
    const task = location.tasks[gameState.currentTask];

    if (!task) return;

    const taskKey = `${gameState.currentLocation}_${gameState.currentTask}`;
    const alreadySolved = gameState.taskSolved[taskKey];

    // Заголовок
    document.getElementById('task-location-icon').textContent = location.icon;
    document.getElementById('task-location-name').textContent = location.name;

    // Бейдж и номер ОГЭ
    document.getElementById('task-badge').textContent = task.badge;
    document.getElementById('task-oge-num').textContent = task.ogeNum || '';
    document.getElementById('task-oge-num').style.display = task.ogeNum ? 'inline-block' : 'none';

    // Вопрос
    document.getElementById('task-question').textContent = task.question;

    // Варианты или ввод
    const optionsArea = document.getElementById('task-options');
    const inputArea = document.getElementById('task-input-area');

    if (task.options) {
        optionsArea.style.display = 'grid';
        inputArea.style.display = 'none';
        optionsArea.innerHTML = '';

        task.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.onclick = () => checkChoiceAnswer(opt, task.answer, btn);
            if (alreadySolved) {
                btn.disabled = true;
                if (opt === task.answer) btn.classList.add('correct');
            }
            optionsArea.appendChild(btn);
        });
    } else {
        optionsArea.style.display = 'none';
        inputArea.style.display = 'flex';
        document.getElementById('task-input').value = '';
        document.getElementById('task-input').disabled = alreadySolved;
    }

    // Подсказка от бонусного задания (только для choice-заданий)
    const hintArea = document.getElementById('task-hint-area');
    const hintText = document.getElementById('hint-text');
    const btnUseHint = document.getElementById('btn-use-hint');

    if (task.bonusHint && task.type === 'main') {
        const bonusWasSolved = gameState.bonusSolved[gameState.currentLocation];
        if (bonusWasSolved && !alreadySolved) {
            hintArea.style.display = 'block';
            const hintKey = `hint_${taskKey}`;
            if (gameState.hintsUsed[hintKey]) {
                hintText.style.display = 'block';
                hintText.textContent = '💡 ' + task.bonusHint;
                btnUseHint.style.display = 'none';
            } else {
                hintText.style.display = 'none';
                btnUseHint.style.display = 'inline-block';
            }
        } else {
            hintArea.style.display = 'none';
        }
    } else {
        hintArea.style.display = 'none';
    }

    // Подсказка Дамблдора (для input-заданий)
    const dumbledoreArea = document.getElementById('task-dumbledore-area');
    const dumbledoreText = document.getElementById('dumbledore-hint-text');

    if (task.dumbledoreHint && !task.options) {
        if (!alreadySolved && gameState.dumbledoreHints > 0) {
            dumbledoreArea.style.display = 'block';
            const dKey = `dumbledore_${taskKey}`;
            if (gameState.dumbledoreUsed[dKey]) {
                dumbledoreText.style.display = 'block';
                dumbledoreText.textContent = '🧙‍♂️ Дамблдор: «' + task.dumbledoreHint + '»';
                dumbledoreArea.querySelector('.btn-dumbledore').style.display = 'none';
            } else {
                dumbledoreText.style.display = 'none';
                dumbledoreArea.querySelector('.btn-dumbledore').style.display = 'inline-block';
            }
        } else {
            dumbledoreArea.style.display = 'none';
        }
    } else {
        dumbledoreArea.style.display = 'none';
    }

    // Скрыть фидбек
    const feedback = document.getElementById('task-feedback');
    feedback.className = 'task-feedback';
    feedback.style.display = 'none';

    // Навигация
    renderTaskNav(alreadySolved);
}

function renderTaskNav(taskSolved) {
    const nav = document.getElementById('task-nav');
    const location = gameData.locations.find(l => l.id === gameState.currentLocation);
    const isLastTask = gameState.currentTask >= location.tasks.length - 1;

    if (taskSolved) {
        if (isLastTask) {
            // Все задания в локации решены
            nav.innerHTML = `<button class="btn-magic" onclick="completeLocation()">🎁 Получить награду</button>`;
        } else {
            nav.innerHTML = `<button class="btn-magic" onclick="nextTask()">➡️ Следующее задание</button>`;
        }
    } else {
        nav.innerHTML = '';
    }
}

// ===== ПРОВЕРКА ОТВЕТА (ВЫБОР) =====
function checkChoiceAnswer(selected, correct, btn) {
    const taskKey = `${gameState.currentLocation}_${gameState.currentTask}`;
    const feedback = document.getElementById('task-feedback');
    const task = gameData.locations.find(l => l.id === gameState.currentLocation).tasks[gameState.currentTask];

    // Отключаем все кнопки
    document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);

    if (selected === correct) {
        btn.classList.add('correct');
        feedback.textContent = '✅ Правильно! Отличная работа, волшебник!';
        feedback.className = 'task-feedback success show';
        gameState.taskSolved[taskKey] = true;

        // Если это бонусное задание
        if (task.type === 'bonus') {
            gameState.bonusSolved[gameState.currentLocation] = true;
        }

        setTimeout(() => renderTaskNav(true), 500);
    } else {
        btn.classList.add('wrong');
        feedback.textContent = '❌ Неверно. Попробуй ещё раз!';
        feedback.className = 'task-feedback error show';

        // Разблокируем кнопки через секунду для повторной попытки
        setTimeout(() => {
            document.querySelectorAll('.option-btn').forEach(b => {
                b.disabled = false;
                b.classList.remove('wrong');
            });
            feedback.style.display = 'none';
        }, 1500);
    }
}

// ===== ПРОВЕРКА ОТВЕТА (ВВОД) =====
function checkInputAnswer() {
    const taskKey = `${gameState.currentLocation}_${gameState.currentTask}`;
    const location = gameData.locations.find(l => l.id === gameState.currentLocation);
    const task = location.tasks[gameState.currentTask];
    const input = document.getElementById('task-input').value.trim();
    const feedback = document.getElementById('task-feedback');

    if (!input) {
        feedback.textContent = '⚠️ Введите ответ!';
        feedback.className = 'task-feedback error show';
        return;
    }

    // Нормализуем ответ для сравнения
    const normalize = (str) => str.replace(',', '.').replace(/\s/g, '');
    const userAnswer = normalize(input);
    const correctAnswer = normalize(task.answer);

    if (userAnswer === correctAnswer) {
        feedback.textContent = '✅ Правильно! Великолепно, волшебник!';
        feedback.className = 'task-feedback success show';
        gameState.taskSolved[taskKey] = true;
        document.getElementById('task-input').disabled = true;
        setTimeout(() => renderTaskNav(true), 500);
    } else {
        feedback.textContent = '❌ Неверно. Подумай ещё и попробуй снова!';
        feedback.className = 'task-feedback error show';
        setTimeout(() => {
            feedback.style.display = 'none';
        }, 2000);
    }
}

// ===== ИСПОЛЬЗОВАТЬ ПОДСКАЗКУ (ОТ БОНУСНОГО) =====
function useHint() {
    const taskKey = `${gameState.currentLocation}_${gameState.currentTask}`;
    const hintKey = `hint_${taskKey}`;
    const location = gameData.locations.find(l => l.id === gameState.currentLocation);
    const task = location.tasks[gameState.currentTask];

    gameState.hintsUsed[hintKey] = true;

    const hintText = document.getElementById('hint-text');
    hintText.textContent = '💡 ' + task.bonusHint;
    hintText.style.display = 'block';
    document.getElementById('btn-use-hint').style.display = 'none';
}

// ===== ПОДСКАЗКА ДАМБЛДОРА =====
function useDumbledoreHint() {
    if (gameState.dumbledoreHints <= 0) return;

    const taskKey = `${gameState.currentLocation}_${gameState.currentTask}`;
    const dKey = `dumbledore_${taskKey}`;
    const location = gameData.locations.find(l => l.id === gameState.currentLocation);
    const task = location.tasks[gameState.currentTask];

    gameState.dumbledoreHints--;
    gameState.dumbledoreUsed[dKey] = true;

    const dumbledoreText = document.getElementById('dumbledore-hint-text');
    dumbledoreText.textContent = '🧙‍♂️ Дамблдор: «' + task.dumbledoreHint + '»';
    dumbledoreText.style.display = 'block';
    document.querySelector('.btn-dumbledore').style.display = 'none';

    // Обновляем счётчик на карте
    document.getElementById('hints-count').textContent = gameState.dumbledoreHints;
}

// ===== СЛЕДУЮЩЕЕ ЗАДАНИЕ =====
function nextTask() {
    gameState.currentTask++;
    renderTask();
}

// ===== ЗАВЕРШЕНИЕ ЛОКАЦИИ =====
function completeLocation() {
    const location = gameData.locations.find(l => l.id === gameState.currentLocation);

    if (!gameState.completedLocations.includes(location.id)) {
        gameState.completedLocations.push(location.id);
    }

    if (location.reward) {
        gameState.inventory.push(location.reward);
    }

    // Если это последняя локация — финал
    if (location.id === 10) {
        showScreen('final-screen');
        return;
    }

    // Показываем экран награды
    document.getElementById('reward-icon').textContent = location.reward.icon;
    document.getElementById('reward-title').textContent = location.reward.name;
    document.getElementById('reward-text').textContent = location.rewardText;

    showScreen('reward-screen');
}

// ===== ВОЗВРАТ К КАРТЕ =====
function returnToMap() {
    showScreen('map-screen');
    renderMap();
    renderInventory();
}

// ===== РЕНДЕРИНГ ИНВЕНТАРЯ =====
function renderInventory() {
    const container = document.getElementById('inventory-items');
    container.innerHTML = '';

    if (gameState.inventory.length === 0) {
        container.innerHTML = '<p style="color: rgba(255,215,0,0.5); font-style: italic;">Пока пусто... Решай задания, чтобы найти артефакты!</p>';
        return;
    }

    gameState.inventory.forEach(item => {
        const el = document.createElement('div');
        el.className = 'inventory-item';
        el.innerHTML = `
            <span class="item-icon">${item.icon}</span>
            <span class="item-name">${item.name}</span>
        `;
        container.appendChild(el);
    });
}

// ===== ЭКСПОРТ ФУНКЦИЙ ДЛЯ HTML =====
window.startGame = startGame;
window.restartGame = restartGame;
window.checkInputAnswer = checkInputAnswer;
window.useHint = useHint;
window.useDumbledoreHint = useDumbledoreHint;
window.nextTask = nextTask;
window.completeLocation = completeLocation;
window.returnToMap = returnToMap;

// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', () => {
    createSnowflakes();
    createGarland();

    // Enter для проверки ввода
    document.getElementById('task-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkInputAnswer();
    });
});
