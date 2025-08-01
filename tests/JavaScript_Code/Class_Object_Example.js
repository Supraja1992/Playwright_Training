//A class is a blueprint for creating objects with shared properties and methods

// Define a class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // Method
  greet() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  }
}

// Create an object (instance)
const person1 = new Person("Abhinay", 30);

// Access properties and methods
console.log(person1.name);   // Abhinay
console.log(person1.age);    // 30
person1.greet();             // Hello, my name is Abhinay and I am 30 years old.

/*class Person: defines a class.
constructor: special method called when an object is created.
this: refers to the current object.
person1: an object (instance) created from the class*/