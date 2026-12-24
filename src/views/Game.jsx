import React from 'react';
import { browserHistory } from 'react-router';
import { pickWordForLevel, resetWordPool } from '../helpers/wordDifficulty';
import GameUi from '../components/GameUi';
import Notifications from '../components/Notifications';
import { playSfx } from '../audio/sfx.js';

const state={
   lives : 10,
   pts : 0,
   combo: 1,
   word : '',
   category:'',
   level: 1,
   helps: 3
}

// -------------------------------------
const Game = React.createClass({
   getInitialState(){
      return state;
   },
   componentWillMount(){this.timeouts = []; resetWordPool(); this.getWord();},
   componentWillUnmount(){this.clearTimeouts()},
   setTimeout(){this.timeouts.push(setTimeout.apply(null, arguments))},
   clearTimeouts(){this.timeouts.forEach(clearTimeout)},
   componentWillUpdate(props, state){
      if(state.lives<=0) this.endGame();
   },
   getWord(level){
      const picked = pickWordForLevel(level == null ? this.state.level : level);
      this.setState({word: picked.word, category: picked.category});
   },
   addPoints(lettersFound, points){
      const pointsToAdd =  lettersFound > 0 ? lettersFound*points+(10*(lettersFound-1)) : 0;
      this.setState({
          pts : this.state.pts+pointsToAdd,
          combo : lettersFound
        });
   },
   winLife(){
       // max 10 lives
       if(this.state.lives < 10) {
         this.setState({lives : this.state.lives+1});
         playSfx('life');
       }
   },
   loseLife(){
      this.setState({lives : this.state.lives-1});
   },
   nextLevel(){
      this.clearTimeouts();
      playSfx('level');
      let newLevel = this.state.level+1;
      // win a life every 4 levels
      if(newLevel%4 === 0) this.winLife();
      this.setTimeout(function(){
         this.getWord(newLevel);
         // add 1 help for level
         this.updateHelp(1);
         this.setState({level:newLevel}, function(){
            browserHistory.push('/game/'+this.state.level);
         })
      }.bind(this), 1600);
   },
   endGame(){
      this.setTimeout(function(){
         browserHistory.push(`/gameover/${this.state.level}/${this.state.pts}`);
      }.bind(this), 2000);
   },
   updateHelp(number){
      this.setState({helps : this.state.helps + number});
   },
   render(){
      return (
         <span className="game-root">
            <GameUi {...this.state} key={this.state.level} addPoints={this.addPoints} loseLife={this.loseLife} nextLevel={this.nextLevel} updateHelp={this.updateHelp}/>
            <Notifications {...this.state} />
         </span>
      )
   }
})
export default Game;
