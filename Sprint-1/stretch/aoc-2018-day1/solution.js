function resultFrequency(currentFrequency) {
  const fs = require("fs");
  const path = require("path");
  const filePath = path.join(__dirname, "input.txt");
  const input = fs.readFileSync(filePath, "utf-8");
  const lines = input.split("\n").filter(line => line.trim() !== "");
  const sum = lines.reduce((total, line) => total + Number(line), 0);
  return currentFrequency+sum;
}
console.log(resultFrequency(0));