'use strict';

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const keyboard = document.getElementById("keyboard");
const wordDisplay = document.getElementById("word-display");
const e=document.getElementById("ergebnis");
const beispielWord = "BEISPIEL";
const displayFelder = [];
let fehler = 0;
let richtig=0;

const hangmanDiv = document.getElementById("hangman");
const canvas = document.createElement("canvas");
canvas.width = 200;
canvas.height = 250;
hangmanDiv.appendChild(canvas);
const ctx = canvas.getContext("2d");
ctx.lineWidth = 2;
ctx.strokeStyle = '#000';

function drawHangman() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.moveTo(10, 240);
    ctx.lineTo(100, 240);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(30, 240);
    ctx.lineTo(30, 10);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(30, 10);
    ctx.lineTo(100, 10);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(100, 10);
    ctx.lineTo(100, 30);
    ctx.stroke();

    if (fehler >= 1) {
        ctx.beginPath();
        ctx.arc(100, 50, 20, 0, Math.PI * 2, true);
        ctx.stroke();
    }
    if (fehler >= 2) {
        ctx.beginPath();
        ctx.moveTo(100, 70);
        ctx.lineTo(100, 150);
        ctx.stroke();
    }
    if (fehler >= 3) {
        ctx.beginPath();
        ctx.moveTo(100, 80);
        ctx.lineTo(60, 120);
        ctx.stroke();
    }
    if (fehler >= 4) {
        ctx.beginPath();
        ctx.moveTo(100, 80);
        ctx.lineTo(140, 120);
        ctx.stroke();
    }
    if (fehler >= 5) {
        ctx.beginPath();
        ctx.moveTo(100, 150);
        ctx.lineTo(60, 190);
        ctx.stroke();
    }
    if (fehler >= 6) {
        ctx.beginPath();
        ctx.moveTo(100, 150);
        ctx.lineTo(140, 190);
        ctx.stroke();
    }
}





alphabet.split("").forEach(buchstabe => {
    const button = document.createElement("button");
    button.innerText = buchstabe;
    button.addEventListener("click", () => {
        buchstabenPruefen(buchstabe, button);
    });
    keyboard.appendChild(button);
});
beispielWord.split("").forEach(() => {
    const feld = document.createElement("div");
    feld.innerText = " ";
    wordDisplay.appendChild(feld);
    displayFelder.push(feld);
});
function buchstabenPruefen(buchstabe, button = null) {
    const taste = buchstabe.toUpperCase();
    if (button && button.disabled) return;
    let gefunden = false;
    for (let i = 0; i < beispielWord.length; i++) {
        if (beispielWord[i] === taste) {
            displayFelder[i].innerText = taste;
            gefunden = true;
            richtig++;
        }
    }
    if (!gefunden) {
        fehler++;
        drawHangman();
    }

    if (button) {
        button.disabled = true;
    }
    if(fehler===6){
        restart(false);
        return;
    }
    if (richtig==beispielWord.length) {
        restart(true);
        return;
    }
    fehleranzeige(fehler);
    
}
const handleKeyDown = (event) => {
    const taste = event.key.toUpperCase();
    if (alphabet.includes(taste)) {
        const buttons = Array.from(keyboard.children);
        const targetButton = buttons.find(btn => btn.innerText === taste);
        buchstabenPruefen(taste, targetButton);
    }
};
function restart(ergebnis)  {
    if (ergebnis) {
       e.innerText="Spiel Gewooonen Yeah!!" ;
    } 
    else{
        e.innerText="Spiel Verloren :(" ;
    }
    const button = document.createElement("button");
    button.innerText = "New Game";
    button.appendChild(e);
    button.addEventListener("click", () => {
         fehler = 0;
        richtig=0;
        drawHangman();
    });
    
};

function fehleranzeige(fehler){
    let x=6-fehler;
    e.innerText="sie haben noch "+x+" Leben." ;
}
document.addEventListener("keydown", handleKeyDown);
drawHangman();
