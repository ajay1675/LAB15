// interface User {
//     readonly id: number;
//     name: string;
//     age?: number;
// }
// const user1: User = {
//     id: 101,
//     name: "Ajjulu",
//     age: 25
// };
// console.log(`ID: ${user1.id}`);
// console.log(`Name: ${user1.name}`);
// console.log(`Age: ${user1.age}`);


interface Calculator {
  add(a: number, b: number): number;
  multiply(a: number, b: number): number;
}

const calc: Calculator = {
  add: (a, b) => a + b,
  multiply: (a, b) => a * b
};

console.log(calc.add(2, 3));
