// Задача 1.
// Напишите функцию calculateFinalPrice, которая принимает базовую цену товара, процент скидки и налоговую ставку. Функция должна вычислять скидку, затем прибавлять налог и возвращать итоговую цену.

// function calculateFinalPrice(basicPrice, precentDiscount, tax) {
//   const priceWithDiscount = basicPrice * (1 - precentDiscount / 100);
//   const priceWithTax = priceWithDiscount * tax;
//   const finalPrice = priceWithTax + priceWithDiscount;
//   return finalPrice;
// }
// console.log(calculateFinalPrice(500, 10, 0.2))
// Пример работы:
// console.log(calculateFinalPrice(100, 10, 0.2)); // 108
// console.log(calculateFinalPrice(100, 10, 0)); // 90

// Задача 2.
// Напишите функцию checkAccess, которая принимает имя пользователя и пароль. Если имя пользователя равно "admin" и пароль равен "123456", функция должна возвращать строку "Доступ разрешен", иначе — "Доступ запрещен".

// function checkAccess(username, password) {
//   if (username === "admin" && password === "123456") {
//     return "Доступ разрешен";
//   } else {
//     return "Доступ запрещен";
//   }
// }
// console.log(checkAccess("admin", "123456"));

// Задача 3.
// Напишите функцию getTimeOfDay, которая принимает текущее время (число от 0 до 23) и возвращает строку:
// "Ночь" (с 0 до 5 часов),
// "Утро" (с 6 до 11 часов),
// "День" (с 12 до 17 часов),
// "Вечер" (с 18 до 23 часов).
// Если введённое значение не попадает в этот диапазон, возвращайте `"Некорректное время"`.
// const getTimeOfDay = (hour) => {
//   switch (hour) {
//     case 0:
//     case 1:
//     case 2:
//     case 3:
//     case 4:
//     case 5:
//       return "Night"
//     case 6:
//     case 7:
//     case 8:
//     case 9:
//     case 10:
//     case 11:
//       return "Morning"
//     case 12:
//     case 13:
//     case 14:
//     case 15:
//     case 16:
//     case 17:
//       return "Afternoon"
//     case 18:
//     case 19:
//     case 20:
//     case 21:
//     case 22:
//     case 23:
//       return "Evening"
//     default: return "entered uncorrect time"
//   }
// }
// console.log(getTimeOfDay(24))

//

// Задача 4.
// Напишите функцию findFirstEven, которая принимает два числа start и end и находит первое чётное число в указанном диапазоне.
// Если чётного числа в этом диапазоне нет, функция должна вернуть "Чётных чисел нет".

const findFirstEven = (start, end) => {
  if (start > end) return "неккоректный диапазон";
  let even = 0;
  if (start % 2 === 0) {
    return start;
  } else {
    for (let i = start; i <= end; i++) {
      if (i % 2 === 0) {
        return (even = i);
      }
    }
  }
  return "Четных чисел нет";
};
console.log(findFirstEven(1, 1));

// Пример работы:
// console.log(findFirstEven(1, 10)); // 2
// console.log(findFirstEven(9, 9)); // "Чётных чисел нет"
