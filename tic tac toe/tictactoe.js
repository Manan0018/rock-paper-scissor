let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let newbtn=document.querySelector("#newbtn");
let msg=document.querySelector("#msg");
let msgcontainer=document.querySelector(".msg-container");
 let turnO = true;

 let win=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]];
 const resetgame=()=>{
    turnO=true;
    enableboxes();
    msgcontainer.classList.add("hide");
}
 boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
    });
   // box.Disabled;
 });
 const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
 };  
 const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
 };
 const showwinner=(winner)=>{
    msg.innerText=("Congratulation Winner is ="+winner);
   msgcontainer.classList.remove("hide");
   disableboxes();
 };
 const draw=()=>{
    msg.innerText=("draw play again");
   msgcontainer.classList.remove("hide");
   disableboxes();
 };

 const checkwinner =()=>{
    for(let pattern of win){
   console.log(pattern[0],pattern[1],pattern[2]);
    console.log(boxes[pattern[0]],boxes[pattern[1]],boxes[pattern[2]]);  
    let pos1=boxes[pattern[0]].innerText;
    let pos2=boxes[pattern[1]].innerText;
    let pos3=boxes[pattern[2]].innerText;
    if(pos1!="" && pos2!="" && pos3!="")
       { if(pos1===pos2 && pos2===pos3){
            console.log("winner",pos1);
            showwinner(pos1);
        }
    }
       
    }
 };
 newbtn.addEventListener("click",resetgame);
 resetbtn.addEventListener("click",resetgame);

 