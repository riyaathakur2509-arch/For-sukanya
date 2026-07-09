/* ======================================
   FOR SUKANYA
   FINAL SCRIPT.JS
   PART 1/3
====================================== */



/* =========================
   LOADER FIX
========================= */


window.addEventListener("load",()=>{

    const loader=document.getElementById("loader");


    setTimeout(()=>{


        if(loader){

            loader.style.opacity="0";

            loader.style.pointerEvents="none";


            setTimeout(()=>{

                loader.style.display="none";

            },500);

        }


    },1000);


});






/* =========================
   PAGE SYSTEM
========================= */


const pages=document.querySelectorAll(".page");


let currentPage=0;



function showPage(number){


    pages.forEach(page=>{

        page.classList.remove("active");

    });


    if(pages[number]){

        pages[number].classList.add("active");

    }


    currentPage=number;


}




function nextPage(){


    if(currentPage < pages.length-1){

        showPage(currentPage+1);

    }


}







/* =========================
   GIFT BOX
========================= */


const gift=document.getElementById("gift");



if(gift){


gift.onclick=()=>{


    gift.classList.add("open");


    confetti({

        particleCount:150,

        spread:100

    });



    setTimeout(()=>{

        nextPage();

    },1800);



};



}








/* =========================
   CHERRY BLOSSOMS
   LESS FLOATING
========================= */


const petals=document.getElementById("petals");



function makePetal(){


if(!petals)return;



let flower=document.createElement("div");


flower.className="petal";


flower.innerHTML="🌸";


flower.style.left=

Math.random()*100+"vw";



flower.style.animationDuration=

(10+Math.random()*5)+"s";



petals.appendChild(flower);



setTimeout(()=>{

flower.remove();

},15000);



}



setInterval(makePetal,2500);







/* =========================
   SPARKLES
========================= */


const sparkleBox=document.getElementById("sparkles");



function makeSparkle(){


if(!sparkleBox)return;



let sparkle=document.createElement("div");


sparkle.className="sparkle";


sparkle.innerHTML="✨";


sparkle.style.left=

Math.random()*100+"vw";


sparkle.style.top=

Math.random()*100+"vh";



sparkleBox.appendChild(sparkle);



setTimeout(()=>{

sparkle.remove();

},2500);



}



setInterval(makeSparkle,2500);







/* =========================
   CLICK SPARKLE
========================= */


document.addEventListener("click",(event)=>{


let spark=document.createElement("div");


spark.innerHTML="✨";


spark.style.position="fixed";

spark.style.left=

event.clientX+"px";


spark.style.top=

event.clientY+"px";


spark.style.pointerEvents="none";

spark.style.fontSize="20px";


document.body.appendChild(spark);



spark.animate(

[

{

transform:"scale(0)",

opacity:1

},

{

transform:
"scale(1.5) translateY(-40px)",

opacity:0

}

],

{

duration:700

}

);



setTimeout(()=>{

spark.remove();

},700);



});







/* =========================
   CATCH STARS GAME
========================= */


const starGame=document.getElementById("starGame");

const starScore=document.getElementById("starScore");

const starTimer=document.getElementById("starTimer");



let score=0;

let time=20;

let playing=false;





function createStar(){


if(!playing)return;



let star=document.createElement("div");


star.className="gameStar";


star.innerHTML="⭐";


star.style.left=

Math.random()*85+"%";



star.style.top=

Math.random()*80+"%";



star.onclick=()=>{


score++;


if(starScore)

starScore.innerHTML=score;



star.remove();



if(score>=10){


playing=false;



confetti({

particleCount:200,

spread:120

});


}



};




starGame.appendChild(star);



setTimeout(()=>{

star.remove();

},5000);



}






function startStarGame(){


if(playing)return;


playing=true;


score=0;

time=20;



if(starScore)

starScore.innerHTML=0;


if(starTimer)

starTimer.innerHTML=20;




let spawn=setInterval(createStar,700);



let clock=setInterval(()=>{


time--;



if(starTimer)

starTimer.innerHTML=time;



if(time<=0 || score>=10){


clearInterval(spawn);

clearInterval(clock);


playing=false;


}



},1000);



}




if(starGame){


starGame.addEventListener(

"click",

startStarGame,

{

once:true

}

);


}
/* =========================
   MEMORY MATCH GAME
========================= */


const memoryCards=document.querySelectorAll(".memoryCard");


let firstCard=null;

let secondCard=null;

let lock=false;

let matchedPairs=0;




memoryCards.forEach(card=>{


card.onclick=()=>{


if(lock) return;


if(card.classList.contains("open")) return;



card.classList.add("open");



if(!firstCard){


firstCard=card;


}

else{


secondCard=card;


checkMatch();


}



};



});







function checkMatch(){



if(

firstCard.dataset.value === 
secondCard.dataset.value

){


firstCard.classList.add("match");

secondCard.classList.add("match");


matchedPairs++;



resetCards();



if(matchedPairs===4){



const result=document.getElementById("memoryResult");

if(result)

result.innerHTML=
"🎉 You found all pairs!";



confetti({

particleCount:250,

spread:150

});



}



}



else{


lock=true;



setTimeout(()=>{


firstCard.classList.remove("open");

secondCard.classList.remove("open");


resetCards();



},900);



}



}





function resetCards(){


firstCard=null;

secondCard=null;

lock=false;


}







/* =========================
   PICK A STAR
========================= */


const choiceStars=document.querySelectorAll(".choiceStar");


const starMessage=document.getElementById("starMessage");



const messages=[


"🌸 May your days always be filled with happiness.",


"💖 You deserve every beautiful thing coming your way.",


"🐱 May your life always have cute little surprises.",


"🐼 Keep smiling and stay the amazing person you are.",


"✨ Your story is only beginning. Keep shining."



];





choiceStars.forEach(star=>{


star.onclick=()=>{


if(starMessage){


starMessage.innerHTML=

messages[

Math.floor(

Math.random()*messages.length

)

];



}



star.animate(

[

{
transform:"scale(1)"
},

{
transform:"scale(1.4)"
},

{
transform:"scale(1)"
}

],

{

duration:500

}

);



};



});








/* =========================
   MEMORY JAR
========================= */


const jar=document.getElementById("jar");

const jarMessage=document.getElementById("jarMessage");



const jarNotes=[


"🌸 A new year full of beautiful memories begins.",


"💗 You are more special than you realise.",


"🐱 May your days be filled with cute moments.",


"🐼 Stay kind, soft and wonderful.",


"✨ Some small moments become the best memories.",


"🎂 Happy Birthday Sukanya!"



];





if(jar){


jar.onclick=()=>{


jar.style.transform=

"scale(1.2) rotate(10deg)";



setTimeout(()=>{


jar.style.transform="";


},500);





if(jarMessage){



jarMessage.innerHTML=

jarNotes[

Math.floor(

Math.random()*jarNotes.length

)

];



jarMessage.classList.add("show");



}



};



}
/* =========================
   CONSTELLATION
   SUKANYA
========================= */


const canvas=document.getElementById("constellation");


if(canvas){


const ctx=canvas.getContext("2d");


canvas.width=950;

canvas.height=400;



// background stars

let backgroundStars=[];


for(let i=0;i<120;i++){


backgroundStars.push({

x:Math.random()*950,

y:Math.random()*400,

r:Math.random()*2+1

});


}




// SUKANYA coordinates

const letters=[



// S

[
[60,120],
[140,120],
[60,200],
[140,200],
[60,280],
[140,280]
],



// U

[
[190,120],
[190,280],
[270,280],
[270,120]
],



// K

[
[320,120],
[320,280],
[320,200],
[400,120],
[320,200],
[400,280]
],



// A

[
[450,280],
[490,120],
[530,280],
[465,210],
[515,210]
],



// N

[
[580,280],
[580,120],
[660,280],
[660,120]
],



// Y

[
[710,120],
[750,200],
[790,120],
[750,200],
[750,280]
],



// A

[
[820,280],
[850,120],
[880,280],
[835,210],
[865,210]
]



];





let points=[];



letters.forEach(letter=>{


letter.forEach(point=>{


points.push({

x:point[0],

y:point[1]

});


});


});



let visible=0;




function drawConstellation(){


ctx.clearRect(

0,

0,

canvas.width,

canvas.height

);



// background stars

ctx.fillStyle="white";


backgroundStars.forEach(star=>{


ctx.beginPath();


ctx.arc(

star.x,

star.y,

star.r,

0,

Math.PI*2

);


ctx.fill();



});




// glowing lines

ctx.beginPath();


ctx.strokeStyle="#ffd0e6";

ctx.lineWidth=3;



for(let i=0;i<visible;i++){


let point=points[i];


if(i===0)

ctx.moveTo(point.x,point.y);

else

ctx.lineTo(point.x,point.y);


}



ctx.stroke();





// constellation points


points.forEach((point,index)=>{


if(index<visible){


ctx.beginPath();


ctx.arc(

point.x,

point.y,

6,

0,

Math.PI*2

);



ctx.fillStyle="#ffffff";


ctx.shadowColor="#ff8fc1";

ctx.shadowBlur=20;


ctx.fill();


ctx.shadowBlur=0;


}



});



requestAnimationFrame(drawConstellation);



}



drawConstellation();





let reveal=setInterval(()=>{


visible++;



if(visible>=points.length){


clearInterval(reveal);



setTimeout(()=>{


confetti({

particleCount:150,

spread:120

});


},500);



}



},180);



}







/* =========================
   CAKE + CANDLES
========================= */


const candles=document.querySelectorAll(".candle");


let candlesLeft=candles.length;




candles.forEach(candle=>{


candle.onclick=()=>{


const flame=candle.querySelector(".flame");



if(flame.classList.contains("off"))

return;



flame.classList.add("off");


candlesLeft--;





if(candlesLeft===0){



const wish=document.getElementById("wish");


if(wish){


wish.innerHTML=

"✨ Make a wish, Sukanya ✨";


}





confetti({

particleCount:400,

spread:180

});




setTimeout(()=>{


nextPage();



},3500);



}



};



});







/* =========================
   FINAL CELEBRATION
========================= */


const celebrate=document.getElementById("celebrate");



if(celebrate){


celebrate.onclick=()=>{


confetti({

particleCount:600,

spread:220

});



};


}