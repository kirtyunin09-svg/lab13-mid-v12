'use strict';

/* ====================
    Лабораторная работа №13. Вариант 12 (средний).
    Исправленная версия:
      1) Формула влажности: (raw / 1023) * 100.
      2) Тяжёлый расчёт разбит на части через setTimeout.
      3) Доступность исправлена в HTML/CSS.
    =================== */

const rawInput = document.getElementById('raw-value');
const btnCalc = document.getElementById('btn-calc');
const humidityResult = document.getElementById('humidity-result');
const btnPlan = document.getElementById('btn-plan');
const planResult = document.getElementById('plan-result');

/* --- Исправлено: корректная формула влажности --- */
function calculateHumidity() {
    const raw = Number(rawInput.value);
    const humidity = (raw / 1023) * 100;
    humidityResult.textContent = `Влажность: ${humidity.toFixed(1)} %`;
}

/* --- Исправлено: асинхронный расчёт по частям --- */
function planIrrigation() {
    planResult.textContent = 'Расчёт плана полива…';

    let total = 0;
    const chunkSize = 1000000;
    const totalIterations = 300000000;
    let processed = 0;

    function processChunk() {
        const end = Math.min(processed + chunkSize, totalIterations);
        for (let i = processed; i < end; i++) {
            total += i;
        }
        processed = end;

        if (processed < totalIterations) {
            setTimeout(processChunk, 0);
            return;
        }

        const humidity = (Number(rawInput.value) / 1023) * 100;
        const needsWater = humidity < 40;

        planResult.textContent = needsWater
            ? `Полив нужен (влажность ${humidity.toFixed(1)} %). Служебная сумма: ${total}`
            : `Полив не нужен (влажность ${humidity.toFixed(1)} %). Служебная сумма: ${total}`;
    }

    processChunk();
}

btnCalc.addEventListener('click', calculateHumidity);
btnPlan.addEventListener('click', planIrrigation);
