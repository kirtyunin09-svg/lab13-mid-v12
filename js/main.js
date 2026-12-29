'use strict';

/* ====================
    Лабораторная работа №13. Вариант 12 (средний).
    Намеренные ошибки:
      1) Логическая: влажность считается без умножения на 100.
      2) Производительность: блокирующий цикл в planIrrigation.
      3) Доступность: alt у изображения и контраст — в HTML/CSS.
    =================== */

const rawInput = document.getElementById('raw-value');
const btnCalc = document.getElementById('btn-calc');
const humidityResult = document.getElementById('humidity-result');
const btnPlan = document.getElementById('btn-plan');
const planResult = document.getElementById('plan-result');

/* --- Ошибка 1: неверная формула влажности --- */
function calculateHumidity() {
    const raw = Number(rawInput.value);

    // ОШИБКА: забыто умножение на 100, результат 0..1 вместо 0..100
    const humidity = raw / 1023;

    humidityResult.textContent = `Влажность: ${humidity.toFixed(1)} %`;
}

/* --- Ошибка 2: блокирующий цикл --- */
function planIrrigation() {
    let total = 0;
    // ОШИБКА: 300 млн итераций блокируют основной поток
    for (let i = 0; i < 300000000; i++) {
        total += i;
    }

    const humidity = Number(rawInput.value) / 1023 * 100;
    const needsWater = humidity < 40;

    planResult.textContent = needsWater
        ? `Полив нужен (влажность ${humidity.toFixed(1)} %). Служебная сумма: ${total}`
        : `Полив не нужен (влажность ${humidity.toFixed(1)} %). Служебная сумма: ${total}`;
}

btnCalc.addEventListener('click', calculateHumidity);
btnPlan.addEventListener('click', planIrrigation);
