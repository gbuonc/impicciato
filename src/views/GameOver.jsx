import React from 'react';
import { Link } from 'react-router';
import { playSfx } from '../audio/sfx.js';

const GameOver = React.createClass({
  getInitialState(){
    return {
      newRecord : false
    }
  },
  componentDidMount(){
    playSfx('over');
    const game = this.props.routeParams;
    const highScore = Number(JSON.parse(localStorage.getItem('highScore') || 0));
    const highLevel = Number(JSON.parse(localStorage.getItem('highLevel') || 0));
    if(game.pts > highScore){
      localStorage.setItem('highScore', JSON.stringify(game.pts));
      this.setState({
         newRecord : true
      })
   }else{
      this.setState({
        newRecord : false
      })
   }
   if(game.level > highLevel) localStorage.setItem('highLevel', JSON.stringify(game.level));
  },
  renderScore(){
    const game = this.props.routeParams;
    const highScore = Number(JSON.parse(localStorage.getItem('highScore') || 0));
    const highLevel = Number(JSON.parse(localStorage.getItem('highLevel') || 0));
    if(this.state.newRecord){
      return(
        <div className="record-box bounceIn">NUOVO RECORD! <br/><strong>{game.pts} punti</strong> - Livello {game.level}</div>
      )
    }
    return(
      <div className="record-box">
         <div className="score-now">Il tuo punteggio:<br />Livello {game.level} - {game.pts} punti</div>
         <div>RECORD DA BATTERE: <br/>Livello {highLevel} - {highScore} punti</div>
      </div>
    )
  },
   render(){
      return (
         <div className="screen screen-over">
            <p className="eyebrow">CONTINUE?</p>
            <h1>Game Over</h1>
            {this.renderScore()}
            <Link className="btn btn-primary" to={'/game/1'} >Gioca ancora</Link>
            <Link className="btn" to={'/'}>Torna alla Home</Link>
         </div>
      )
   }
})
export default GameOver;
