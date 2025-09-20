let number;
let done = false;

while (!done) {
  number = prompt("Сколько бананов вы хотите?");

  isNaN(number)
    ? alert("Это не число! Попробуйте снова.")
    : number < 1
    ? alert("Введите число больше 0")
    : done = true;
}

number == 1
  ? alert("1 banana")
  : alert(number + " bananas");


let input = prompt("Введите число:");

if (isNaN(input) || input === "") {
alert("Вы ввели не число!");
}else {
  let num = +input;
  let sum = 0;

  for (let i = 0; i <= num; i++) {
    if (i % 2 === 0) {
      sum += i;
    }
  }

alert("Сумма всех чётных чисел до " +  num + " : " + sum);
}


let num1 = prompt("Введите число");

while (isNaN(num1) || num1 === "") {
    num1 = prompt("Ошибка! Введите корректное число:");
}

num1 = Number(num1);

let num2 = prompt("Введите степень");

while (isNaN(num2) || num2 === "") {
    num2 = prompt("Ошибка! Введите корректное число:");
}

num2 = Number(num2);

let result = 1;
let isNegative = false;

if (num2 < 0) {
    isNegative = true;
    num2 = -num2;
}


for (let i = 0; i < num2; i++) {
    result *= num1;
}



if (isNegative) {
    result = 1 / result;
}

alert("Результат: " + result); 
