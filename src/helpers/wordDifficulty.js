import dictionary from '../dictionary/dictionary.js';

// Frequenze approssimative nell'italiano scritto. Lettere rare pesano di piu
// perche in questo hangman restano nascoste fino a un tentativo esplicito.
const LETTER_FREQ = {
  A: 11.74, B: 0.92, C: 4.50, D: 3.73, E: 11.79,
  F: 1.15, G: 1.64, H: 1.54, I: 11.28, J: 0.05,
  K: 0.05, L: 6.51, M: 2.51, N: 6.88, O: 9.83,
  P: 3.05, Q: 0.51, R: 6.37, S: 4.98, T: 5.62,
  U: 3.01, V: 2.10, W: 0.05, X: 0.05, Y: 0.05, Z: 0.49
};

const VOWELS = { A: true, E: true, I: true, O: true, U: true };

let rankedPool = null;
let usedWords = null;
let lastCategory = null;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

export function scoreWord(rawWord) {
  const word = String(rawWord || '').toUpperCase();
  if (word.length <= 2) return 0;

  // Prima e ultima lettera sono gia visibili: contano solo quelle da indovinare.
  const hidden = word.slice(1, -1).split('');
  const unique = [];
  hidden.forEach((letter) => {
    if (unique.indexOf(letter) === -1) unique.push(letter);
  });

  const repeats = hidden.length - unique.length;
  let rarity = 0;
  let rareLetters = 0;
  let hiddenVowels = 0;

  unique.forEach((letter) => {
    const freq = LETTER_FREQ[letter] || 0.05;
    rarity += Math.log(12 / freq);
    if (freq < 1.2) rareLetters += 1;
    if (VOWELS[letter]) hiddenVowels += 1;
  });

  return (
    unique.length * 3.4 +
    rarity * 1.8 +
    rareLetters * 2.2 +
    word.length * 0.45 -
    repeats * 1.1 -
    hiddenVowels * 0.35
  );
}

export function getTargetPercentile(level) {
  const safeLevel = Math.max(1, Number(level) || 1);
  // Livelli 1-3 restano accessibili, poi la curva sale fino ai livelli avanzati.
  return 0.10 + 0.78 * smoothstep((safeLevel - 1) / 16);
}

function buildRankedPool() {
  const ranked = [];
  Object.keys(dictionary).forEach((category) => {
    dictionary[category].forEach((word) => {
      ranked.push({
        word: word.toUpperCase(),
        category,
        score: scoreWord(word)
      });
    });
  });
  ranked.sort((a, b) => a.score - b.score);
  const lastIndex = Math.max(1, ranked.length - 1);
  ranked.forEach((entry, index) => {
    entry.percentile = index / lastIndex;
  });
  return ranked;
}

function ensurePool() {
  if (!rankedPool) rankedPool = buildRankedPool();
  if (!usedWords) usedWords = new Set();
}

export function resetWordPool() {
  rankedPool = buildRankedPool();
  usedWords = new Set();
  lastCategory = null;
}

function availableEntries() {
  ensurePool();
  const unused = rankedPool.filter((entry) => !usedWords.has(entry.category + ':' + entry.word));
  return unused.length ? unused : rankedPool;
}

function pickFromBand(entries, minPercentile, maxPercentile) {
  const band = entries.filter((entry) => (
    entry.percentile >= minPercentile && entry.percentile <= maxPercentile
  ));
  const pool = band.length ? band : entries;
  const mixed = lastCategory
    ? pool.filter((entry) => entry.category !== lastCategory)
    : pool;
  const source = mixed.length ? mixed : pool;
  return source[Math.floor(Math.random() * source.length)];
}

export function pickWordForLevel(level) {
  ensurePool();
  const target = getTargetPercentile(level);
  const roll = Math.random();
  let center = target;
  // Ogni tanto una parola piu facile tiene il ritmo senza spezzare la curva.
  if (roll < 0.18) center = clamp(target - 0.12, 0, 1);
  else if (roll > 0.92) center = clamp(target + 0.08, 0, 1);

  const windowSize = 0.11;
  const pick = pickFromBand(
    availableEntries(),
    clamp(center - windowSize, 0, 1),
    clamp(center + windowSize, 0, 1)
  );

  usedWords.add(pick.category + ':' + pick.word);
  lastCategory = pick.category;
  return { word: pick.word, category: pick.category };
}
