import React from 'react';

const Lives = (props)=>{
   const total = props.children;
   let hearts = '';
   for(let i=0; i<total; i++) hearts += '♥';
   return(
      <div className="lives">
         <div className="lives-wrapper">
            <div className="abs">
               <strong aria-label={total + ' vite'}>{hearts}</strong>
            </div>
            <span>vite {total}</span>
         </div>
      </div>
   )
}
export default Lives;
