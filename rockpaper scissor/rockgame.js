let userscore=0;
let compscore=0;
const msg=document.getElementById("msg");
const usertime=document.getElementById("your");
const comptime=document.getElementById("computer");
const choices= document.querySelectorAll(".choice");
const gencompchoice=()=>{
    const options=["rock","paper","scissor"];
    let x=Math.floor(Math.random()*3);
    return options[x];
}

const showwinner=(userwin)=>{
    if(userwin){
        userscore++;
        console.log("you win");
        msg.innerText="YOU WIN";
        usertime.innerText= userscore;
        document.getElementById("msg").style.backgroundColor="green";
    }
    else{
        compscore++;
        console.log("you loose");
        msg.innerText="YOU LOOSE";
        comptime.innerText=compscore;
        document.getElementById("msg").style.backgroundColor="red";
    }
}
const playgame=(userchoice)=>{
    console.log("user choice is=",userchoice);
    let compchoice=gencompchoice();
    console.log("computer choice is=",compchoice);
    if( userchoice===compchoice){
        console.log("draw game");
        msg.innerText="GAME DRAW";
        document.getElementById("msg").style.backgroundColor="white";
    }
    else{
        let userwin=true;
        if(userchoice==="rock"){
        userwin= compchoice==="paper"?false:true;
         
        }
       else if(userchoice==="paper"){
        userwin= compchoice==="scissor"?false:true;
        
       }
       else if(userchoice==="scissor"){
        userwin= compchoice==="rock"?false:true;
      
       }
       showwinner(userwin);
    }
}
 choices.forEach((choice) => {
   choice.addEventListener( "click",()=>{
    const userchoice = choice.getAttribute("id");
    
    playgame(userchoice);
   })
 });