import React from 'react';

const Notifications = React.createClass({
   getInitialState(){
      return{
         notifications :[],
         noticeId: 0
      }
   },
   componentWillReceiveProps(nextProps){
      const ptsDiff = nextProps.pts - this.props.pts;
      const levelDiff = nextProps.level - this.props.level;
      const livesDiff = nextProps.lives - this.props.lives;
      const helpDiff = nextProps.helps - this.props.helps;
      const combo = nextProps.combo;
      let type;
      if(ptsDiff > 0){
         type = combo > 1 ? 'combo' : 'normal';
         this.pushNotification(type, ptsDiff, combo);
      }
      if(levelDiff > 0){
         type = 'level';
         this.pushNotification(type, Number(this.props.level)+1, combo, livesDiff);
      }
      if(livesDiff < 0 || helpDiff !== 0){
          this.pushNotification('clear');
      }
      if(livesDiff > 0){
          this.pushNotification('newLife');
      }
   },
   pushNotification(type, value, combo, livesDiff){
      let message, row2;
      switch(type){
         case 'normal':
            message = `+${value}pts`;
         break;
         case 'combo':
            message =  `COMBO ${combo}!`;
            row2 = `+${value}pts`;
         break;
         case 'level':
            const motivation = ['OK', 'GRANDE', 'BRAVO', 'OTTIMO', 'ALLAFACCIA', 'SUPER'];
            const nextLevel = Number(this.props.level)+1;
            message = `${motivation[Math.floor(Math.random()*motivation.length)]}!`;
            row2 = `Livello ${nextLevel}`;
         break;
         case 'newLife':
            message =`+ 1 vita!`;
         break;
         default:
            message = '';
         break;
      }
      const notification = {type, message, row2, id: this.state.noticeId + 1};
      const singleNotification = [];
      singleNotification.push(notification);
      this.setState({
         notifications : singleNotification,
         noticeId: notification.id
      });
   },
   showNotifications(){
      return this.state.notifications.map((notification)=>{
         if(!notification.message) return null;
         return (
            <div key={notification.id} className={`notification-content notice-${notification.type}`}>
               <div>{notification.message}</div>
               <div>{notification.row2}</div>
            </div>
         )
      })
   },
   render(){
      return(
         <div className="notifications">
            {this.showNotifications()}
         </div>
      )
   }
});
export default Notifications;
