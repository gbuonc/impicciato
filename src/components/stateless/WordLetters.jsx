import React from 'react';

const WordLetters = React.createClass({
  getClass(letter){
     return this.props.lastInputLetter === letter ? 'zoom' : '';
  },
  showLetters(){
     return this.props.hiddenWord.map((letter, i, arr) =>{
        const l = arr.length;
        const isEdge = (i===0 || i===l-1);
        const revealed = letter.visible ? 'is-revealed' : 'is-hidden';
        const animated = isEdge ? '' : 'animated';
        return (
           <span className={`letter ${revealed} ${animated} ${this.getClass(letter.value)}`}
              key={letter.key}
              data-index={i}>
              {letter.visible ? letter.value : '_'}
           </span>
        )
     })
  },
  render(){
    return (
      <div className={this.props.doShake ? 'anim-wrapper is-shake' : 'anim-wrapper'}>
        {this.showLetters()}
      </div>
    )
  }
});

export default WordLetters;
