"use strick";
// Задание 1.
// Дан массив пользователей:
const users = [
  { name: "Alex", age: 24, isAdmin: false },
  { name: "Bob", age: 13, isAdmin: false },
  { name: "John", age: 31, isAdmin: true },
  { name: "Jane", age: 20, isAdmin: false },
];
// // Добавьте в конец массива двух пользователей:
// // { name: 'Ann', age: 19, isAdmin: false },
// // { name: 'Jack', age: 43, isAdmin: true }

users.push(
  { name: "Ann", age: 19, isAdmin: false },
  { name: "Jack", age: 43, isAdmin: true },
);

// // or

// users[4] = { name: 'Ann', age: 19, isAdmin: false }
// users[5] = { name: 'Jack', age: 43, isAdmin: true }
// console.log(users)

// Задание 2.
// Используя массив пользователей users из предыдущего задания, напишите функцию getUserAverageAge(users), которая возвращает средний возраст пользователей.
// const getUserAverageAge = (array) => {
//   let sum = 0;
//   let index = 0;
//   for (let i = 0; i < array.length; i++) {
//     sum += array[i].age;
//     index = i + 1;
//   }
//   const avg = sum / index;
//   return avg;
// };
// console.log(getUserAverageAge(users));

// Задание 3.
// Используя массив пользователей users из предыдущего задания, напишите функцию getAllAdmins(users), которая возвращает массив всех администраторов.

// function getAllAdmins(array) {
//   for (let i = 0; i < array.length; i++) {
//     if (array[i].isAdmin === true) {
//       console.log(array[i])
//     }
//     else {
//       continue
//     }
//   }
// }
// getAllAdmins(users)

// Задание 4.
// Напишите функцию first(arr, n), которая возвращает первые n элементов массива. Если n == 0, возвращается пустой массив [], если n == undefined, то возвращается массив с первым элементом.

const first = (array, number) => {
  const result = [];
  if (number <= array.length) {
    for (let i = 0; i < number; i++) {
      result.push(array[i]);
    }
  } else if (number === 0) {
    return result;
  } else if (number == undefined) {
    result.push(array[0]);
  } else if (number > array.length) {
    console.error(`Число не может быть больше длины массива: ${array.length}`);
    return;
  }
  return result;
};
console.log(first(users, 10));
