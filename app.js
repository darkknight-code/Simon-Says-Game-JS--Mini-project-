let gameSeq=[];
let userSeq=[];
let btns=["yellow","red","purple","green"];
let started=false;
let level=0;
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
   if(started==false){
        console.log("game is stared");
        started=true;
 
        lvlup();
   }


});
function gameflash(btn){
     btn.classList.add("flash"); 
     setTimeout(function(){
       btn.classList.remove("flash");
     },250);
}
function userflash(btn){
     btn.classList.add("userflash"); 
     setTimeout(function(){
       btn.classList.remove("userflash");
     },250);
}
function lvlup(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let randomIndx=Math.floor(Math.random()*3);
    let randcolor=btns[randomIndx];
    let randombtn=document.querySelector(`.${randcolor}`);
    gameSeq.push(randcolor);
    console.log(gameSeq);
    gameflash(randombtn);
}


function checkAns(idx){
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length)
        {
            setTimeout(lvlup,1000);
        }
    }else{
         h2.innerHTML=`Game Over! Your Score Was:<b>${level}</b> <br>Press any key to start`;
         document.querySelector("body").style.backgroundColor="red";
         setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
         },1000)
         reset();
    }   
}
function btnPress(){
   let btn=this;
   userflash(btn);
   userColor=btn.getAttribute("id");
   userSeq.push(userColor);
    checkAns(userSeq.length-1);
}  
let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset() {
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}