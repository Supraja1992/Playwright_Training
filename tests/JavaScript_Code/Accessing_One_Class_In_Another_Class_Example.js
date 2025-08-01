/*Accessing One Class in Another Class in JavaScript
In JavaScript, you can access one class inside another by:
    Creating an object (instance) of one class inside the other.
    Passing an object of one class into another (via constructor or method).*/

class Engine {
  start() {
    console.log("Engine started...");
  }
}

class Car {
  constructor() {
    this.engine = new Engine();  // Create Engine object inside Car
  }

  drive() {
    this.engine.start();         // Use Engine's method
    console.log("Car is moving...");
  }
}

const myCar = new Car();
myCar.drive();