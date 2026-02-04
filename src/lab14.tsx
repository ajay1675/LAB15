// class Student {
//   readonly id: number;
//   name: string;
//   constructor(id: number, name: string) {
//     this.id = id;
//     this.name = name;
//   }
// }
// const student1 = new Student(101, "AKKY");
// console.log(`Student ID: ${student1.id}, Name: ${student1.name}`);

type Student = {
  readonly id: number;
  name: string;
};
const student1: Student = { id: 101, name: "AKKY" };
console.log(`Student ID: ${student1.id}, Name: ${student1.name}`);

type Animal = {
  name: string;
  makeSound: () => void;
};

type Dog = Animal & {
  breed: string;
  makeSound: () => void; 
};

const animal: Animal = {
  name: "Generic",
  makeSound: () => console.log("Animal sound")
};

animal.makeSound(); 
const dog: Dog = {
  name: "Tommy",
  breed: "Labrador",
  makeSound: () => console.log("Woof! Woof!")
};

dog.makeSound(); 
console.log(`${dog.name} is a ${dog.breed}`);
