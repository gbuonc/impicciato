import { getStoredTheme } from '../theme/theme.js';

const SOUNDS = {
  key: { src: '/sfx/key.mp3', volume: 0.28 },
  correct: { src: '/sfx/correct.mp3', volume: 0.46 },
  combo: { src: '/sfx/combo.mp3', volume: 0.5 },
  miss: { src: '/sfx/miss.mp3', volume: 0.48 },
  jump: { src: '/sfx/jump.mp3', volume: 0.22 },
  help: { src: '/sfx/help.mp3', volume: 0.42 },
  level: { src: '/sfx/level.mp3', volume: 0.5 },
  life: { src: '/sfx/life.mp3', volume: 0.46 },
  over: { src: '/sfx/over.mp3', volume: 0.52 },
  start: { src: '/sfx/start.mp3', volume: 0.4 }
};

const cache = {};
let unlocked = false;

function load(name) {
  if (!cache[name] && SOUNDS[name]) {
    cache[name] = new Audio(SOUNDS[name].src);
    cache[name].preload = 'auto';
  }
  return cache[name];
}

export function soundsEnabled() {
  return getStoredTheme() === 'arcade';
}

export function unlockAudio() {
  if (!soundsEnabled() || unlocked || typeof Audio === 'undefined') return;
  unlocked = true;
  Object.keys(SOUNDS).forEach(load);
}

export function playSfx(name) {
  if (!soundsEnabled() || !SOUNDS[name] || typeof Audio === 'undefined') return;
  unlockAudio();
  const node = load(name).cloneNode();
  node.volume = SOUNDS[name].volume;
  const play = node.play();
  if (play && play.catch) play.catch(function () {});
}
