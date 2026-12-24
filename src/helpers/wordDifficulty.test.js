import test from 'node:test';
import assert from 'node:assert/strict';
import {
  scoreWord,
  pickWordForLevel,
  resetWordPool,
  getTargetPercentile
} from './wordDifficulty.js';

test('parole corte e comuni sono piu facili di parole lunghe e rare', () => {
  assert.ok(scoreWord('ape') < scoreWord('casa'));
  assert.ok(scoreWord('mela') < scoreWord('zanzara'));
  assert.ok(scoreWord('gatto') < scoreWord('otorinolaringoiatra'));
  assert.ok(scoreWord('limone') < scoreWord('cacciatorpediniere'));
});

test('la curva di livello alza gradualmente la difficolta bersaglio', () => {
  assert.ok(getTargetPercentile(1) < getTargetPercentile(4));
  assert.ok(getTargetPercentile(4) < getTargetPercentile(10));
  assert.ok(getTargetPercentile(10) < getTargetPercentile(18));
  assert.ok(getTargetPercentile(1) >= 0);
  assert.ok(getTargetPercentile(30) <= 1);
});

test('ai primi livelli escono parole piu facili che ai livelli alti', () => {
  resetWordPool();
  const early = [];
  for (let i = 0; i < 40; i++) early.push(scoreWord(pickWordForLevel(1).word));

  resetWordPool();
  const late = [];
  for (let i = 0; i < 40; i++) late.push(scoreWord(pickWordForLevel(16).word));

  const avg = (arr) => arr.reduce((sum, n) => sum + n, 0) / arr.length;
  assert.ok(avg(early) < avg(late), `early ${avg(early)} vs late ${avg(late)}`);
});

test('non ripete la stessa parola nella stessa partita', () => {
  resetWordPool();
  const seen = new Set();
  for (let i = 0; i < 30; i++) {
    const pick = pickWordForLevel(3);
    const key = `${pick.category}:${pick.word}`;
    assert.equal(seen.has(key), false);
    seen.add(key);
  }
});
