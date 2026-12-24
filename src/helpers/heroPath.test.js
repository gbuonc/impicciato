import test from 'node:test';
import assert from 'node:assert/strict';
import { moveFrom, reachableTiles, tilesFromHiddenWord } from './heroPath.js';

function tiles(pattern) {
  return pattern.split('').map((ch) => ch === '#');
}

test('cammina sulla lettera scoperta adiacente', () => {
  assert.deepEqual(moveFrom(tiles('##.'), 0, 1), { kind: 'walk', to: 1 });
  assert.deepEqual(moveFrom(tiles('.##'), 2, -1), { kind: 'walk', to: 1 });
});

test('salta una sola lettera mancante se atterra su una scoperta', () => {
  assert.deepEqual(moveFrom(tiles('#.#'), 0, 1), { kind: 'jump', to: 2 });
  assert.deepEqual(moveFrom(tiles('#.#'), 2, -1), { kind: 'jump', to: 0 });
});

test('non attraversa due o piu lettere mancanti consecutive', () => {
  assert.deepEqual(moveFrom(tiles('#..#'), 0, 1), { kind: 'block', to: 0 });
  assert.deepEqual(moveFrom(tiles('#...#'), 0, 1), { kind: 'block', to: 0 });
});

test('non esce dalla parola e non sta sulle lettere nascoste', () => {
  assert.deepEqual(moveFrom(tiles('#.#'), 0, -1), { kind: 'block', to: 0 });
  assert.deepEqual(moveFrom(tiles('#.#'), 2, 1), { kind: 'block', to: 2 });
});

test('a inizio parola resta sull isola di lettere gia visibili', () => {
  const start = tilesFromHiddenWord([
    { visible: true },
    { visible: false },
    { visible: false },
    { visible: false },
    { visible: true }
  ]);
  assert.deepEqual(reachableTiles(start, 0), [0]);
  assert.deepEqual(reachableTiles(start, 4), [4]);
});

test('dopo una lettera in mezzo puo raggiungere l altro lato saltando', () => {
  const mid = tiles('#.#.#');
  assert.deepEqual(reachableTiles(mid, 0), [0, 2, 4]);
});
