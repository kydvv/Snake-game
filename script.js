const board=document.querySelector(".board");
const blockHeight=50
const blockWidth=50
const startbutton=document.querySelector(".btn-start");
const modal=document.querySelector(".modal")
const startgamemodal=document.querySelector(".start-game")
const gameovermodal=document.querySelector(".game-over")
const  restartbutton= document.querySelector(".btn-restart")

const highscore=document.querySelector("#high-score");
const score =document.querySelector("#score");
const timeelement=document.querySelector("#Time")

const cols=Math.floor(board.clientWidth /blockWidth);
const rows=Math.floor(board.clientHeight /blockHeight);
const  blocks=[]
let  direction='right'
let food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
// randomly calculate

// for(let i =0;i<rows*cols;i++){
//     const block=document.createElement('div');
//     block.classList.add("board");
//   board.appendChild(block);
// }

let highscores=localStorage.getItem("highscores") || 0;
let scoreelement=0;
let times=`00:00`;

highscore.innerText=highscores;
let intervalId=null;
let timeintervalid=null;
let snakes=[{
  x:1,y:3
}]
for(let row=0;row<rows;row++){
  for(let col=0;col<cols;col++){
    const block=document.createElement('div');
    block.classList.add("block");
  board.appendChild(block);

  blocks[`${row}-${col}`]=block;
  }
}

function render(){
    let head=null;


    blocks[`${food.x}-${food.y}`].classList.add("food");

    if(direction==='left') {
      head={x: snakes[0].x,y:snakes[0].y-1}
    }
    else if(direction ==='right'){
      head={x:snakes[0].x , y:snakes[0].y+1}
    }
    else if(direction==='down'){
      head={x:snakes[0].x+1,y:snakes[0].y}
    }
    else if(direction==='up'){
      head={x:snakes[0].x-1,y:snakes[0].y}
    }
    
    if(head.x<0 || head.x>=rows || head.y <0 || head.y>=cols){
      
      clearInterval(intervalId)

      modal.style.display="flex";
      startgamemodal.style.display="none";
      gameovermodal.style.display="flex";
      return;
    }

    if(head.x==food.x && head.y==food.y){
       blocks[`${food.x}-${food.y}`].classList.remove("food");

       food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
        
        blocks[`${food.x}-${food.y}`].classList.add("food");

        snakes.unshift(head)
        scoreelement+=10
        score.innerText=scoreelement;

        if(scoreelement>highscores){
          highscores=scoreelement;
          localStorage.setItem("highscores",highscores.toString())
        }

    }

    snakes.forEach(seg=>{
      blocks[`${seg.x}-${seg.y}`].classList.remove("fill")
    })

    snakes.unshift(head);
    snakes.pop();




  snakes.forEach(seg=>{
 blocks[`${seg.x}-${seg.y}`].classList.add("fill")
  })
}

// intervalId=setInterval(()=>{
  
//    render()
// },400)


document.addEventListener("keydown",(event)=>{
  
  if(event.key=="ArrowUp"){
    direction="up"
  } else if(event.key=="ArrowRight"){
    direction="right"
  }
  if(event.key=="ArrowDown"){
    direction="down"
  }
  if(event.key=="ArrowLeft"){
    direction="left"
  }

})


startbutton.addEventListener("click",()=>{
  modal.style.display="none"
   intervalId=setInterval(()=>{
    
   render()
},400)

timeintervalid=setInterval(()=>{
      let[min,sec]=times.split(":").map(Number)

       if(sec==59){
        min+=1
        sec=0
       }
       else{
        sec+=1
       }
       times=`${min}:${sec}`
       timeelement.innerText=times
    },1000)

})


restartbutton.addEventListener("click",restartgame)

function restartgame(){
    clearInterval(intervalId);
  clearInterval(timeintervalid);

  blocks[`${food.x}-${food.y}`].classList.remove("food");

   snakes.forEach(seg =>{
     blocks[`${seg.x}-${seg.y}`].classList.remove("fill")
   })

    times=`00:00`;
    scoreelement=0;

    score.innerText=scoreelement;
    timeelement.innerText=times;
    highscore.innerText=highscores;
    modal.style.display="none";
    direction ="down";
   snakes=[{x:1,y:3}]
   food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}


   intervalId=setInterval(()=>{
  
   render()
},400)
}