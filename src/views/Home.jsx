import React from 'react';
import { Link } from 'react-router';
import ThemePicker from '../components/ThemePicker';
import { playSfx } from '../audio/sfx.js';

const Home = React.createClass({
   render(){
      const highScore = Number(JSON.parse(localStorage.getItem('highScore') || 0));
      const highLevel = Number(JSON.parse(localStorage.getItem('highLevel') || 0));
      return (
         <div className="screen screen-home">
            <p className="eyebrow">Scegli il tema, poi gioca</p>
            <h1>L'Impicc<span>i</span>ato</h1>
            <p className="home-copy">Indovina la parola. Prima e ultima lettera sono gia visibili.</p>
            <Link to={'/game/1'} className="btn btn-primary" onClick={() => playSfx('start')}>Gioca</Link>
            {highScore > 0 || highLevel > 0 ? (
               <p className="home-record">Record: livello {highLevel} · {highScore} punti</p>
            ) : (
               <p className="home-record blink">Pronto a giocare</p>
            )}
            <ThemePicker />
         </div>
      )
   }
})
export default Home;
