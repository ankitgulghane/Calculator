let result = document.querySelector(".result-display");
let ac = document.querySelector("#ac");
let undo = document.querySelector("#undo");

let plus = document.querySelector("#plus");
let minus = document.querySelector("#min");
let multiply = document.querySelector("#mul");
let divide = document.querySelector("#div");
let modulas = document.querySelector("#mod");
let equalsto = document.querySelector("#equ");

let one = document.querySelector("#one");
let two = document.querySelector("#two");
let three = document.querySelector("#three");
let four = document.querySelector("#four");
let five = document.querySelector("#five");
let six = document.querySelector("#six");
let seven = document.querySelector("#seven");
let eight = document.querySelector("#eight");
let nine = document.querySelector("#nine");
let zero = document.querySelector("#zero");
let dblzero = document.querySelector("#dblzero");
let dot = document.querySelector("#dot");
let click = document.querySelector("#clicksound");

function audio() {
  click.currentTime = 0;
  click.play();
}

function enableall() {
  plus.disabled = false;
  minus.disabled = false;
  multiply.disabled = false;
  divide.disabled = false;
  modulas.disabled = false;
}
function disableall() {
  plus.disabled = true;
  minus.disabled = true;
  multiply.disabled = true;
  divide.disabled = true;
  modulas.disabled = true;
}
function dotenabled() {
  dot.disabled = false;
}

ac.addEventListener("click", () => {
  result.innerText = "";
  enableall();
  dotenabled();
  expression = "";
});

plus.addEventListener("click", () => {
  result.innerText += "+";
  disableall();
  expression += "+";
  audio();
});
minus.addEventListener("click", () => {
  result.innerText += "-";
  disableall();
  expression += "-";
  audio();
});
multiply.addEventListener("click", () => {
  result.innerText += "x";
  disableall();
  expression += "*";
  audio();
});
divide.addEventListener("click", () => {
  result.innerText += "÷";
  disableall();
  expression += "/";
  audio();
});
modulas.addEventListener("click", () => {
  result.innerText += "%";
  disableall();
  expression += "%";
  audio();
});

// dot.disabled = true;
let expression = "";

one.addEventListener("click", () => {
  let a = (result.innerText += 1);
  enableall();
  dotenabled();
  expression += "1";
  audio();
});
two.addEventListener("click", () => {
  result.innerText += 2;
  enableall();
  dotenabled();
  expression += "2";
  audio();
});
three.addEventListener("click", () => {
  result.innerText += 3;
  enableall();
  dotenabled();
  expression += "3";
  audio();
});
four.addEventListener("click", () => {
  result.innerText += 4;
  enableall();
  dotenabled();
  expression += "4";
  audio();
});
five.addEventListener("click", () => {
  result.innerText += 5;
  enableall();
  dotenabled();
  expression += "5";
  audio();
});
six.addEventListener("click", () => {
  result.innerText += 6;
  enableall();
  dotenabled();
  expression += "6";
  audio();
});
seven.addEventListener("click", () => {
  result.innerText += 7;
  enableall();
  dotenabled();
  expression += "7";
  audio();
});
eight.addEventListener("click", () => {
  result.innerText += 8;
  enableall();
  dotenabled();
  expression += "8";
  audio();
});
nine.addEventListener("click", () => {
  result.innerText += 9;
  enableall();
  dotenabled();
  expression += "9";
  audio();
});
zero.addEventListener("click", () => {
  result.innerText += 0;
  enableall();
  dotenabled();
  expression += "0";
  audio();
});
dblzero.addEventListener("click", () => {
  result.innerText += "00";
  enableall();
  expression += "00";
  audio();
});
dot.addEventListener("click", () => {
  result.innerText += ".";
  disableall();
  dot.disabled = true;
  expression += ".";
  audio();
});

equalsto.addEventListener("click", () => {
  console.log(expression);
  result.innerText = eval(expression);
  audio();
});
undo.addEventListener("click", () => {
  result.innerText = result.innerText.slice(0, -1);
  expression = expression.slice(0, -1);
  enableall();
  audio();
});
