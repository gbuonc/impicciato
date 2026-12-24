import React from 'react';
import ReactDOM from 'react-dom';
import App from './components/App';
import { applyTheme, getStoredTheme } from './theme/theme.js';
import { unlockAudio } from './audio/sfx.js';
import './index.css';
import './styles/screens.css';
import './styles/game.css';
import './styles/animations.css';
import './themes/arcade.css';
import './themes/editoriale.css';
import './themes/moderno.css';
import './themes/cartellone.css';

applyTheme(getStoredTheme());
document.addEventListener('pointerdown', unlockAudio);
document.addEventListener('keydown', unlockAudio);

ReactDOM.render(
  <App />,
  document.getElementById('root')
);
