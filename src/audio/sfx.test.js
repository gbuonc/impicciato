import test from 'node:test';
import assert from 'node:assert/strict';
import { THEME_STORAGE_KEY } from '../theme/theme.js';
import { soundsEnabled } from './sfx.js';

function withTheme(themeId, fn) {
  const store = {};
  globalThis.localStorage = {
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
    },
    setItem(key, value) {
      store[key] = String(value);
    }
  };
  if (themeId) localStorage.setItem(THEME_STORAGE_KEY, themeId);
  fn();
}

test('i suoni sono attivi solo sul tema arcade', () => {
  withTheme('arcade', () => assert.equal(soundsEnabled(), true));
  withTheme('moderno', () => assert.equal(soundsEnabled(), false));
  withTheme('editoriale', () => assert.equal(soundsEnabled(), false));
  withTheme('cartellone', () => assert.equal(soundsEnabled(), false));
  withTheme(null, () => assert.equal(soundsEnabled(), false));
});
