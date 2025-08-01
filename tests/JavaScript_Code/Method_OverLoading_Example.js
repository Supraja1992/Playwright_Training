/*Method Overloading means creating multiple methods with the same name but different parameters.
🔸 Unlike languages like Java or C#, JavaScript does not support method overloading
 directly. But you can simulate it using:
    Default parameters
    Checking argument types or count inside the function*/

class Calculator {
  add() {
    if (arguments.length === 2) {
      return arguments[0] + arguments[1];
    } else if (arguments.length === 3) {
      return arguments[0] + arguments[1] + arguments[2];
    } else {
      return "Invalid number of arguments";
    }
  }
}

const calc = new Calculator();
console.log(calc.add(2, 3));       // 5
console.log(calc.add(2, 3, 4));    // 9
console.log(calc.add(2));          // Invalid number of arguments
