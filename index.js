let btn=document.querySelector("button");

btn.addEventListener("click",function(){
   let h3=document.querySelector("h3");
   let randomcolor=getcolor();
   h3.innerText=randomcolor;
  
   let para1=document.querySelector(".container");
   para1.style.backgroundColor =  randomcolor;
});

function getcolor(){
    let red=Math.floor(Math.random()*255);
    let green=Math.floor(Math.random()*255);
    let blue=Math.floor(Math.random()*255);

    let color=`rgb(${red},${green},${blue})`;
    return color;
}



