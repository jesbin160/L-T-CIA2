// Task 5: Command-Line Task Logger — Node Process Object, Command Line & Terminal I/O
const fs = require('fs');
const readline = require('readline');

// Accept a task description as a command-line argument
const taskArg = process.argv[2];

if (!taskArg) {
  console.log("Usage: node Task_5.js \"<task_description>\"");
  console.log("No task argument provided. Using default task: 'Sample Task'");
}

const taskToSave = taskArg || "Sample Task";
console.log(`Received task from CLI: "${taskToSave}"`);

// Use process.stdin via readline interface to prompt user
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Save this task? (y/n): ", (answer) => {
  const choice = answer.trim().toLowerCase();
  if (choice === 'y' || choice === 'yes') {
    const formattedTask = `[Task 5] ${taskToSave}\n`;
    fs.appendFile('tasks.txt', formattedTask, 'utf8', (err) => {
      if (err) {
        console.error("Error saving task:", err.message);
      } else {
        console.log(`Task "${taskToSave}" saved successfully to tasks.txt!`);
      }
      rl.close();
    });
  } else {
    console.log("Save operation cancelled by user.");
    rl.close();
  }
});
