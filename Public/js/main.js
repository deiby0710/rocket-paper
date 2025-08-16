"use strict";
const EMOJI = {
    piedra: '🪨',
    papel: '🧻',
    tijera: '✂️',
    lagarto: '🦎',
    spock: '🖖',
};
const VENCE_A = {
    piedra: ['tijera', 'lagarto'],
    papel: ['piedra', 'spock'],
    tijera: ['papel', 'lagarto'],
    lagarto: ['papel', 'spock'],
    spock: ['tijera', 'piedra'],
};
const SPIN_DURATION_MS = 1000; // cuánto dura la “ruleta” de la PC
const SPIN_INTERVAL_MS = 120; // cada cuánto cambia el emoji durante la ruleta
const resultado = document.getElementById('resultado');
const userSlot = document.getElementById('userResponse');
const responsePc = document.getElementById('pcResponse');
const winEl = document.getElementById('win');
const loseEl = document.getElementById('lose');
const drawEl = document.getElementById('draw');
const playAgainBtn = document.getElementById('btnPlayAgain');
const choiceIds = ['piedra', 'papel', 'tijera', 'lagarto', 'spock'];
let wins = 0, loses = 0, draws = 0;
let spinning = false;
let spinIntervalId = null;
let spinTimeoutId = null;
const rndChoice = () => {
    const ops = ['piedra', 'papel', 'tijera', 'lagarto', 'spock'];
    return ops[Math.floor(Math.random() * ops.length)];
};
const decide = (j, pc) => {
    if (j === pc)
        return 'empate';
    return VENCE_A[j].includes(pc) ? 'gana' : 'pierde';
};
function setResultado(texto, cls) {
    resultado.classList.remove('text-success', 'text-danger', 'text-muted');
    resultado.textContent = texto;
    if (cls)
        resultado.classList.add(cls);
}
function setButtonsEnabled(enabled) {
    choiceIds.forEach(id => {
        const btn = document.getElementById(id);
        if (btn)
            btn.disabled = !enabled;
    });
}
function updateScoreboard() {
    winEl.textContent = String(wins);
    loseEl.textContent = String(loses);
    drawEl.textContent = String(draws);
}
function clearSpinTimers() {
    if (spinIntervalId !== null) {
        clearInterval(spinIntervalId);
        spinIntervalId = null;
    }
    if (spinTimeoutId !== null) {
        clearTimeout(spinTimeoutId);
        spinTimeoutId = null;
    }
}
function playRound(eleccion) {
    if (spinning)
        return;
    userSlot.textContent = EMOJI[eleccion];
    spinning = true;
    setButtonsEnabled(false);
    setResultado('Pensando… 🤖');
    const ops = ['piedra', 'papel', 'tijera', 'lagarto', 'spock'];
    let i = 0;
    spinIntervalId = window.setInterval(() => {
        responsePc.textContent = EMOJI[ops[i % ops.length]];
        i++;
    }, SPIN_INTERVAL_MS);
    spinTimeoutId = window.setTimeout(() => {
        clearSpinTimers();
        const pc = rndChoice();
        responsePc.textContent = EMOJI[pc];
        const r = decide(eleccion, pc);
        if (r === 'empate') {
            draws++;
            setResultado('Empate 😐 ¡Otra vez!', 'text-muted');
        }
        else if (r === 'gana') {
            wins++;
            setResultado('¡Ganaste! 🎉', 'text-success');
        }
        else {
            loses++;
            setResultado('Perdiste 😅', 'text-danger');
        }
        updateScoreboard();
        spinning = false;
        setButtonsEnabled(true);
    }, SPIN_DURATION_MS);
}
function resetAll() {
    clearSpinTimers();
    spinning = false;
    setButtonsEnabled(true);
    userSlot.textContent = '';
    responsePc.textContent = '';
    wins = loses = draws = 0;
    updateScoreboard();
    setResultado("Let's play");
}
choiceIds.forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => playRound(id));
});
playAgainBtn?.addEventListener('click', resetAll);
updateScoreboard();
setResultado("Let's play");
//# sourceMappingURL=main.js.map