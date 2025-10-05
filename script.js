// 2. Завдання "Лічильник":
// Створіть лічильник, який збільшується на одиницю кожну секунду.
// Виводьте значення лічильника в консоль.

let num = 0;
let max = 10;



const timerId = setInterval(() => {
    if(num === max){
    clearInterval(timerId)
    return
} else{
//  console.log(num +=1)
}
   
}, 1000)


// 3. Завдання "Зміна кольору":
// Створіть блок, який змінює свій фоновий колір кожні 3 секунди.
// Використовуйте setInterval для зміни кольору боді.

const block = document.querySelector("#block_js");

function getRandomHexColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

const blockTimer = setInterval(() => {
const color = getRandomHexColor();
console.log(color);
block.style.backgroundColor = color ;
setTimeout(() => {
    clearInterval(blockTimer);
}, 20000);
}, 2000)