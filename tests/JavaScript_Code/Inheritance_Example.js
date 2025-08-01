//Inheritance allows a class to use properties and methods from another class.
class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log(`Hello, I am ${this.name}`);
  }
}

// Student inherits from Person
class Student extends Person {
  constructor(name, grade) {
    super(name); // Call the parent constructor
    this.grade = grade;
  }

  study() {
    console.log(`${this.name} is studying in grade ${this.grade}`);
  }
}

const student1 = new Student("Abhinay", 10);
student1.greet();     // Hello, I am Abhinay
student1.study();     // Abhinay is studying in grade 10
