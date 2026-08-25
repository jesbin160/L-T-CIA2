// Task 9: Command-Line Task Logger — Node Timers & Global Objects
const fs = require('fs');

console.log("Timer application started...");

// 1. setTimeout logs reminder after 5 seconds
setTimeout(() => {
  console.log("\n[Timer - Timeout] Reminder: review your tasks");
}, 5000);

// 2. setInterval prints the number of tasks stored in tasks.txt every 3 seconds
const countInterval = setInterval(() => {
  fs.readFile('tasks.txt', 'utf8', (err, data) => {
    if (err) {
      console.error("[Timer - Interval] Error reading tasks.txt:", err.message);
      return;
    }
    const lineCount = data.split('\n').filter(line => line.trim().length > 0).length;
    console.log(`[Timer - Interval] Current number of tasks stored in tasks.txt: ${lineCount}`);
  });
}, 3000);

// 3. clearInterval stops the interval after 15 seconds
setTimeout(() => {
  clearInterval(countInterval);
  console.log("\n[Timer - Cleanup] Interval stopped after 15 seconds.");
}, 15000);
