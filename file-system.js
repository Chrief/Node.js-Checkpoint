const fs = require("fs");

// Create file welcome.txt
fs.writeFileSync("welcome.txt", "Hello Node");

// Read file and display content
const data = fs.readFileSync("welcome.txt", "utf8");
console.log(data);
