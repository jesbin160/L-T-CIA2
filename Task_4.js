// Task 4: Command-Line Task Logger — NodeJS REPL Introduction
// REPL Test Command: new Date().toISOString().replace('T', ' ').substring(0, 19) or new Date().toLocaleString()
const fs = require('fs');

function getFormattedTimestamp() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

const task = "Demo Timestamped Task";
const timestamp = getFormattedTimestamp();
const formattedTask = `[${timestamp}] ${task}\n`;

fs.appendFile('tasks.txt', formattedTask, 'utf8', (err) => {
  if (err) {
    console.error("Error writing to tasks.txt:", err.message);
    return;
  }
  console.log("Timestamped Task Log saved to tasks.txt:");
  console.log(formattedTask.trim());
});
