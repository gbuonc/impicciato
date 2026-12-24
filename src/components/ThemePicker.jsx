import React from 'react';
import { THEMES, applyTheme, getStoredTheme } from '../theme/theme.js';

const ThemePicker = React.createClass({
  getInitialState() {
    return { theme: getStoredTheme() };
  },
  chooseTheme(themeId) {
    this.setState({ theme: applyTheme(themeId) });
  },
  render() {
    return (
      <div className="theme-picker">
        <p>Tema</p>
        <div className="theme-picker-list">
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              type="button"
              className={this.state.theme === theme.id ? 'theme-chip is-active' : 'theme-chip'}
              onClick={() => this.chooseTheme(theme.id)}
            >
              {theme.label}
            </button>
          ))}
        </div>
      </div>
    );
  }
});

export default ThemePicker;
