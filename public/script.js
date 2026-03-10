const socket = io();

let lives = 2;
let timer = 60;

let questions = [
{q:"12 × 7",a:84},
{q:"15 × 6 − 18",a:72},
{q:"9² − 5²",a:56},
{q:"50 ÷ (5 + 5)",a:5},
{q:"8 × 8 + 4",a:68},
{q:"13 × 9",a:117}
];

questions.sort(()=>Math.random()-0.5);

let current = 0;

let startTime = Date.now();

function loadQuestion(){

document.getElementById("question").innerText = questions[current].q;

}

function submitAnswer(){

let ans = Number(document.getElementById("answer").value);

if(ans === questions[current].a){

current++;

if(current === 2){

finishGame();

}else{

loadQuestion();

}

}else{

lives--;

document.getElementById("lives").innerText="❤️".repeat(lives);

if(lives === 0){

alert("Game Over");
location.reload();

}

}

}

function finishGame(){

let timeTaken = (Date.now() - startTime)/1000;

let score = Math.max(0,100 - timeTaken);

socket.emit("submitScore",{

name: localStorage.getItem("playerName"),
score: Math.round(score)

});

alert("Person Saved!");

window.location.href="leaderboard.html";

}

window.onload = loadQuestion;

setInterval(()=>{

timer--;

document.getElementById("timer").innerText = timer;

if(timer <= 0){

alert("Time Up");
location.reload();

}

},1000);
