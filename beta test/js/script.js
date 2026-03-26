const questionEl = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const aiHintContainer = document.getElementById('ai-hint-container');
const aiHintText = document.getElementById('ai-hint-text');
const generateBtn = document.getElementById('generate-btn');
const nextBtn = document.getElementById('next-btn');
const formulaReferenceEl = document.getElementById('formula-reference');
const formulaReference = {
    'Площадь': {
        'Квадрат': 'S = a²',
        'Прямоугольник': 'S = a * b',
        'Треугольник': 'S = (1/2) * b * h',
        'Круг': 'S = π * r²'
    },
    'Объем': {
        'Куб': 'V = a³',
        'Прямоугольный параллелепипед': 'V = a * b * c',
        'Цилиндр': 'V = π * r² * h',
        'Шар': 'V = (4/3) * π * r³'
    },
    'Теорема Пифагора': 'a² + b² = c² (для прямоугольного треугольника)',
    'Линейное уравнение': 'ax + b = 0',
    'Квадратное уравнение (общая форма)': 'ax² + bx + c = 0',
    'Квадратное уравнение (дискриминант)': 'D = b² - 4ac, x = (-b ± √D) / 2a',
    'Процент': 'Часть / Целое * 100%'
};
function displayFormulaReference(category = null, subCategory = null) {
    let html = '<h3>Справочник Формул</h3><ul>';
    if (category && subCategory && formulaReference[category] && formulaReference[category][subCategory]) {
        html += `<li><strong>${category} - ${subCategory}:</strong> ${formulaReference[category][subCategory]}</li>`;
    } else if (category && formulaReference[category]) {
        if (typeof formulaReference[category] === 'string') {
            html += `<li><strong>${category}:</strong> ${formulaReference[category]}</li>`;
        } else {
            html += `<li><strong>${category}:</strong><ul>`;
            for (const key in formulaReference[category]) {
                html += `<li>${key}: ${formulaReference[category][key]}</li>`;
            }
            html += `</ul></li>`;
        }
    } else {
        for (const cat in formulaReference) {
            if (typeof formulaReference[cat] === 'string') {
                html += `<li><strong>${cat}:</strong> ${formulaReference[cat]}</li>`;
            } else {
                html += `<li><strong>${cat}:</strong><ul>`;
                for (const subCat in formulaReference[cat]) {
                    html += `<li>${subCat}: ${formulaReference[cat][subCat]}</li>`;
                }
                html += `</ul></li>`;
            }
        }
    }
    html += '</ul>';
    formulaReferenceEl.innerHTML = html;
}
const taskCategories = [
    {
        name: "Линейные уравнения и функции",
        weight: 35, 
        tasks: [
            () => { 
                const a = Math.floor(Math.random() * 9) + 1; 
                const b = Math.floor(Math.random() * 20) - 10; 
                const x = Math.floor(Math.random() * 10) - 5; 
                const result = a * x + b;
                const question = `Решите для x: ${a}x + ${b} = ${result}`;
                const options = [x, x + 1, x - 1, x + 2].sort(() => Math.random() - 0.5);
                displayFormulaReference('Линейное уравнение');
                return { question, options, correct: x, hint: `Сначала вычтите ${b}, затем разделите на ${a}.` };
            },
            () => { 
                const m = Math.floor(Math.random() * 5) + 1;
                const c = Math.floor(Math.random() * 10) - 5;
                const x_val = Math.floor(Math.random() * 5) - 2;
                const y_val = m * x_val + c;
                const question = `Если y = ${m}x + ${c}, чему равен y, когда x = ${x_val}?`;
                const options = [y_val, y_val + 1, y_val - 1, y_val * 2].sort(() => Math.random() - 0.5);
                displayFormulaReference('Линейное уравнение'); 
                return { question, options, correct: y_val, hint: `Подставьте значение x в уравнение: y = ${m}*${x_val} + ${c}.` };
            }
        ]
    },
    {
        name: "Соотношения, Проценты, Статистика",
        weight: 15, 
        tasks: [
            () => { 
                const total = Math.floor(Math.random() * 100) + 50;
                const percent = Math.floor(Math.random() * 40) + 10;
                const part = Math.round(total * (percent / 100));
                const question = `Что составляет ${percent}% от ${total}?`;
                const options = [part, part + 1, part - 1, part * 2].sort(() => Math.random() - 0.5);
                displayFormulaReference('Процент');
                return { question, options, correct: part, hint: `Часть = Целое * (Процент / 100).` };
            },
            () => { 
                const nums = Array(3).fill(0).map(() => Math.floor(Math.random() * 20) + 1);
                const sum = nums.reduce((a, b) => a + b, 0);
                const avg = Math.round(sum / nums.length);
                const question = `Найдите среднее арифметическое чисел: ${nums.join(', ')}.`;
                const options = [avg, avg + 1, avg - 1, avg * 2].sort(() => Math.random() - 0.5);
                return { question, options, correct: avg, hint: `Суммируйте все числа и разделите на их количество.` };
            }
        ]
    },
    {
        name: "Квадратные и нелинейные уравнения",
        weight: 35, 
        tasks: [
            () => { 
                const x1 = Math.floor(Math.random() * 5) + 1;
                const x2 = Math.floor(Math.random() * 5) + 1;
                const a = 1; 
                const b = -(x1 + x2);
                const c = x1 * x2;
                const question = `Решите для x: x² ${b < 0 ? '-' : '+'} ${Math.abs(b)}x ${c < 0 ? '-' : '+'} ${Math.abs(c)} = 0`;
                const options = [x1, x2, x1 + 1, x2 - 1].sort(() => Math.random() - 0.5); 
                displayFormulaReference('Квадратное уравнение (дискриминант)');
                return { question, options, correct: x1, hint: `Используйте формулу дискриминанта: D = b² - 4ac, x = (-b ± √D) / 2a.` };
            }
        ]
    },
    {
        name: "Геометрия и Тригонометрия",
        weight: 15, 
        tasks: [
            () => { 
                const side = Math.floor(Math.random() * 10) + 2;
                const question = `Найдите площадь квадрата со стороной ${side}.`;
                const options = [side * side, side * 2, side + 4, side * 4].sort(() => Math.random() - 0.5);
                displayFormulaReference('Площадь', 'Квадрат');
                return { question, options, correct: side * side, hint: `Площадь квадрата = сторона * сторона (a²).` };
            },
            () => { 
                const a = Math.floor(Math.random() * 5) + 3;
                const b = Math.floor(Math.random() * 5) + 4;
                const c_squared = a * a + b * b;
                const c = Math.round(Math.sqrt(c_squared)); 
                const question = `В прямоугольном треугольнике катеты равны ${a} и ${b}. Найдите гипотенузу (округлите до целого).`;
                const options = [c, c + 1, c - 1, a + b].sort(() => Math.random() - 0.5);
                displayFormulaReference('Теорема Пифагора');
                return { question, options, correct: c, hint: `Теорема Пифагора: a² + b² = c².` };
            }
        ]
    }
];
function getRandomCategoryByWeight() {
    const totalWeight = taskCategories.reduce((sum, cat) => sum + cat.weight, 0);
    let randomNum = Math.random() * totalWeight;
    for (const category of taskCategories) {
        if (randomNum < category.weight) return category;
        randomNum -= category.weight;
    }
    return taskCategories[taskCategories.length - 1]; 
}
let currentTask = null;
function renderTask() {
    const selectedCategory = getRandomCategoryByWeight();
    const taskGenerator = selectedCategory.tasks[Math.floor(Math.random() * selectedCategory.tasks.length)];
    currentTask = taskGenerator();
    questionEl.innerText = currentTask.question;
    optionsContainer.innerHTML = '';
    aiHintContainer.classList.add('hidden');
    generateBtn.classList.add('hidden');
    nextBtn.classList.add('hidden');
    currentTask.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.className = 'option-btn';
        btn.onclick = (event) => checkAnswer(opt, event);
        optionsContainer.appendChild(btn);
    });
}
function checkAnswer(selected, event) {
    const btns = document.querySelectorAll('.option-btn');
    btns.forEach(b => b.disabled = true);
    if (selected === currentTask.correct) {
        event.target.style.background = "#28a745"; 
    } else {
        event.target.style.background = "#dc3545"; 
        aiHintText.innerText = currentTask.hint;
        aiHintContainer.classList.remove('hidden');
    }
    nextBtn.classList.remove('hidden');
}
generateBtn.onclick = renderTask;
nextBtn.onclick = renderTask;
displayFormulaReference();