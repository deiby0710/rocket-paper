type Choice = 'piedra' | 'papel' | 'tijera' | 'lagarto' | 'spock';

const EMOJI: Record<Choice, string> = {
  piedra: '🪨',
  papel: '🧻',
  tijera: '✂️',
  lagarto: '🦎',
  spock: '🖖',
};

const VENCE_A: Record<Choice, Choice[]> = {
  piedra: ['tijera', 'lagarto'],
  papel: ['piedra', 'spock'],
  tijera: ['papel', 'lagarto'],
  lagarto: ['papel', 'spock'],
  spock: ['tijera', 'piedra'],
};

const SPIN_DURATION_MS = 1000; // cuánto dura la “ruleta” de la PC
const SPIN_INTERVAL_MS = 120;  // cada cuánto cambia el emoji durante la ruleta

const resultado = document.getElementById('resultado') as HTMLHeadingElement;
const userSlot  = document.getElementById('userResponse') as HTMLDivElement;
const responsePc    = document.getElementById('pcResponse') as HTMLDivElement;

const winEl  = document.getElementById('win')  as HTMLSpanElement;
const loseEl = document.getElementById('lose') as HTMLSpanElement;
const drawEl = document.getElementById('draw') as HTMLSpanElement;

const playAgainBtn = document.getElementById('btnPlayAgain') as HTMLButtonElement;

const choiceIds = ['piedra', 'papel', 'tijera', 'lagarto', 'spock'] as const;

let wins = 0, loses = 0, draws = 0;
let spinning = false;
let spinIntervalId: number | null = null;
let spinTimeoutId: number | null = null;

const rndChoice = (): Choice => {
  const ops: Choice[] = ['piedra', 'papel', 'tijera', 'lagarto', 'spock'];
  return ops[Math.floor(Math.random() * ops.length)];
};

const decide = (j: Choice, pc: Choice): 'gana' | 'pierde' | 'empate' => {
  if (j === pc) return 'empate';
  return VENCE_A[j].includes(pc) ? 'gana' : 'pierde';
};

function setResultado(texto: string, cls?: 'text-success' | 'text-danger' | 'text-muted') {
  resultado.classList.remove('text-success', 'text-danger', 'text-muted');
  resultado.textContent = texto;
  if (cls) resultado.classList.add(cls);
}

function setButtonsEnabled(enabled: boolean) {
  choiceIds.forEach(id => {
    const btn = document.getElementById(id) as HTMLButtonElement | null;
    if (btn) btn.disabled = !enabled;
  });
}

function updateScoreboard() {
  winEl.textContent  = String(wins);
  loseEl.textContent = String(loses);
  drawEl.textContent = String(draws);
}

function clearSpinTimers() {
  if (spinIntervalId !== null) { clearInterval(spinIntervalId); spinIntervalId = null; }
  if (spinTimeoutId  !== null) { clearTimeout(spinTimeoutId);   spinTimeoutId  = null; }
}

function playRound(eleccion: Choice) {
  if (spinning) return;

  userSlot.textContent = EMOJI[eleccion];

  spinning = true;
  setButtonsEnabled(false);
  setResultado('Pensando… 🤖');

  const ops: Choice[] = ['piedra', 'papel', 'tijera', 'lagarto', 'spock'];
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
    if (r === 'empate') { draws++; setResultado('Empate 😐 ¡Otra vez!', 'text-muted'); }
    else if (r === 'gana') { wins++; setResultado('¡Ganaste! 🎉', 'text-success'); }
    else { loses++; setResultado('Perdiste 😅', 'text-danger'); }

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
  responsePc.textContent   = '';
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
