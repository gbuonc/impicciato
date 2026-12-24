import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_THEME, THEMES, isThemeId } from './theme.js';

test('i temi selezionabili sono quelli previsti', () => {
  assert.deepEqual(THEMES.map((theme) => theme.id), [
    'editoriale',
    'moderno',
    'cartellone',
    'arcade'
  ]);
  assert.equal(isThemeId(DEFAULT_THEME), true);
  assert.equal(isThemeId('fosfori'), false);
});
