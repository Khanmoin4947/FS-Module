const fs = require("fs");
const path = require("path");

const inputPath = path.join(__dirname, "students.txt");
const outputPath = path.join(__dirname, "report.txt");

const input = fs.readFileSync(inputPath, "utf8");

const students = input.trim().split("\n");

console.log(students);

let report = "";

students.forEach((line) => {
    const [name, marks] = line.split(" ");

    if (Number(marks) >= 40) {
        report += `${name} - PASS\n`;
    } else {
        report += `${name} - FAIL\n`;
    }
});

fs.writeFileSync(outputPath, report);

console.log("Report generated successfully!");