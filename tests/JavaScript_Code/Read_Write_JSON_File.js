const fs = require('fs');

// Read file and parse JSON
const data = fs.readFileSync('data.json', 'utf-8');
const jsonData = JSON.parse(data);

console.log(jsonData);
console.log(jsonData.name);

/*fs stands for File System.
It's a built-in Node.js module used to read, write, update, delete, 
and watch files and directories.

'utf-8' is a character encoding.
It tells Node.js to read or write the file as human-readable text (not binary).
Without it, you might get a Buffer instead of a string.

readFileSync reads a file synchronously (blocks other code until the file is read).
Takes two arguments: the file path and the encoding.

JSON.parse() takes a valid JSON string and converts it into a JavaScript object.
*/