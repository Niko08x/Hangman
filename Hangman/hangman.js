'use strict';
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const keyboard = document.getElementById("keyboard");
const wordDisplay = document.getElementById("word-display");
const e = document.getElementById("ergebnis");
const beispielWord = "BEISPIEL";
const displayFelder = [];
let fehler = 0;
let richtig = 0;
//Hangman Zeichnung
const hangmanDiv = document.getElementById("hangman");
const canvas = document.createElement("canvas");
canvas.width = 200;
canvas.height = 250;
hangmanDiv.appendChild(canvas);
const ctx = canvas.getContext("2d");
ctx.lineWidth = 2;
ctx.strokeStyle = "#000";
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
    ctx.arc(100, 50, 20, 0, Math.PI * 2);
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
//LocalStorage
const SAVE_KEY = "hangman_save";
function saveGame() {
  const revealed = displayFelder.map(f => f.innerText); 
  const disabledKeys = Array.from(keyboard.children)
    .filter(btn => btn.disabled)
    .map(btn => btn.innerText);
  const data = {
    word: beispielWord,
    fehler,
    richtig,
    revealed,
    disabledKeys
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(data));
}
function loadGame() {
  const loadedData = localStorage.getItem(SAVE_KEY);
  if (!loadedData) return false;
  try {
    const data = JSON.parse(loadedData);
    if (!data || data.word !== beispielWord) return false;
    fehler = data.fehler ?? 0;
    richtig = data.richtig ?? 0;
    if (Array.isArray(data.revealed) && data.revealed.length === displayFelder.length) {
      data.revealed.forEach((val, i) => (displayFelder[i].innerText = val));
    }
    if (Array.isArray(data.disabledKeys)) {
      Array.from(keyboard.children).forEach(btn => {
        if (data.disabledKeys.includes(btn.innerText)) btn.disabled = true;
      });
    }
    return true;
  } catch {
    return false;
  }
}
function clearSave() {
  localStorage.removeItem(SAVE_KEY);
}
function createKeyboard() {
  keyboard.innerHTML = "";
  alphabet.split("").forEach(buchstabe => {
    const button = document.createElement("button");
    button.innerText = buchstabe;
    button.addEventListener("click", () => {
      gameLoop(buchstabe, button);
    });

    keyboard.appendChild(button);
  });
}
function createWordDisplay() {
  wordDisplay.innerHTML = "";
  displayFelder.length = 0;
  beispielWord.split("").forEach(() => {
    const feld = document.createElement("div");
    feld.innerText = " ";
    wordDisplay.appendChild(feld);
    displayFelder.push(feld);
  });
}
//Game Loop
function gameLoop(buchstabe, button = null) {
  update(buchstabe, button);
  render();
  checkEnd();
  saveGame();
}
function update(buchstabe, button = null) {
  const taste = buchstabe.toUpperCase();
  if (button && button.disabled) return;
  let gefunden = false;
  for (let i = 0; i < beispielWord.length; i++) {
    if (beispielWord[i] === taste) {
      if (displayFelder[i].innerText.trim() === "") {
        displayFelder[i].innerText = taste;
        richtig++;
      }
      gefunden = true;
    }
  }
  if (!gefunden) fehler++;
  if (button) button.disabled = true;
}
function render() {
  drawHangman();
  if (fehler < 6 && richtig < beispielWord.length) {
    fehleranzeige();
  }
}
function checkEnd() {
  if (fehler >= 6) {
    restart(false);
  } else if (richtig === beispielWord.length) {
    restart(true);
  }
}
// Keyboard Input 
const handleKeyDown = (event) => {
  const taste = event.key.toUpperCase();
  if (!alphabet.includes(taste)) return;
  const buttons = Array.from(keyboard.children);
  const targetButton = buttons.find(btn => btn.innerText === taste);
  gameLoop(taste, targetButton);
};

// Ende/New Game 
function restart(gewonnen) {
  e.innerText = gewonnen ? "Spiel Gewonnen! Yeah!!" : "Spiel Verloren :(";
  Array.from(keyboard.children).forEach(btn => (btn.disabled = true));
  if (document.getElementById("newGameBtn")) return;
  const button = document.createElement("button");
  button.id = "newGameBtn";
  button.innerText = "New Game";
  button.addEventListener("click", () => {
    fehler = 0;
    richtig = 0;
    displayFelder.forEach(f => (f.innerText = " "));
    Array.from(keyboard.children).forEach(btn => (btn.disabled = false));
    const ng = document.getElementById("newGameBtn");
    if (ng) ng.remove();
    clearSave();
    render();
    saveGame();
  });
  e.parentElement.appendChild(button);
}
function fehleranzeige() {
  const leben = 6 - fehler;
  e.innerText = "Sie haben noch " + leben + " Leben.";
}
createKeyboard();
createWordDisplay();
document.addEventListener("keydown", handleKeyDown);
if (loadGame()) {
  render();
} else {
  render();
  saveGame();
}