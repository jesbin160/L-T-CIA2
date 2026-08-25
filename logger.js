/*
================================================================================
Task 2: V8, libuv & Non-Blocking Explanation
- V8: A high-performance open-source JavaScript engine developed by Google that 
  compiles and executes JavaScript code into native machine code.
- libuv: A multi-platform support library written in C that focuses on 
  asynchronous I/O. It provides the event loop and handles asynchronous operations 
  such as file system (I/O) tasks, networking, and timers.
- Non-Blocking: Node.js delegates resource-intensive operations to libuv. 
  While libuv executes tasks in the background, V8 continues executing JavaScript code 
  without waiting, achieving high concurrency and non-blocking performance.
================================================================================
Task 3: Official Node.js Documentation Reference
- Documentation URL: https://nodejs.org/api/fs.html
- Exact fs methods used in this project:
  1. fs.readFile - Reads the contents of tasks.txt asynchronously.
  2. fs.appendFile - Appends a task to tasks.txt asynchronously using callbacks.
  3. fs.promises.appendFile - Appends a task to tasks.txt using a promise.
================================================================================
Task 7: Debugging explanation
- Intentional bug: Misspelled variable 'formattedTask' as 'formatTask' when 
  logging task inside saveTaskCallback.
- How it was located: Run the program with debugger inspection: `node --inspect logger.js`
  and set breakpoints or review stack traces of ReferenceError in debugger.
- How it was fixed: Corrected 'formatTask' back to 'formattedTask' to reference the 
  proper formatted string variable.
================================================================================
*/

const fs = require('fs');
const readline = require('readline');

// Task 1: Initialize Project & print startup message
console.log("Task Logger Started");

// Task 4: Readable Date/Time Format (tested first in Node.js REPL)
// REPL equivalent test: new Date().toLocaleString()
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

// Task 8: Callback function with error-first callback
function saveTaskCallback(task, callback) {
  const timestamp = getFormattedTimestamp();
  const formattedTask = `[${timestamp}] ${task}\n`;

  fs.appendFile('tasks.txt', formattedTask, 'utf8', (err) => {
    if (err) {
      return callback(err); // Pass error back to the caller
    }
    // Callback success
    callback(null, `Success: Task saved successfully via callback! (${task})`);
  });
}

// Task 10: Promise function using fs.promises
function saveTaskPromise(task) {
  const timestamp = getFormattedTimestamp();
  const formattedTask = `[${timestamp}] ${task}\n`;

  return fs.promises.appendFile('tasks.txt', formattedTask, 'utf8')
    .then(() => {
      return `Success: Task saved successfully via Promise! (${task})`;
    });
}

// Helper to run demonstrations after command-line input checks are complete
function runDemos() {
  console.log("\n--- Starting Demonstrations ---");

  // Task 2 & 3: Demonstrate Non-blocking behaviour using fs.readFile()
  console.log("[Non-Blocking Demo] Initiating fs.readFile() for tasks.txt...");

  fs.readFile('tasks.txt', 'utf8', (err, data) => {
    if (err) {
      console.error("[Non-Blocking Demo] Error reading tasks.txt:", err);
      return;
    }
    console.log("\n[Non-Blocking Demo] Completed reading tasks.txt. Current contents:");
    console.log("-----------------------------------------");
    console.log(data.trim() ? data.trim() : "(File is empty)");
    console.log("-----------------------------------------");
  });

  // This message is printed immediately after fs.readFile is called.
  // It demonstrates non-blocking behavior because it outputs BEFORE the file contents are read.
  console.log("[Non-Blocking Demo] This message prints immediately after fs.readFile() is called, showing non-blocking behavior.");

  // Demonstrate Task 8 (Callback Save)
  saveTaskCallback("Demo Callback Task", (err, message) => {
    if (err) {
      console.error("Callback Save failed:", err.message);
    } else {
      console.log(message);
    }
  });

  // Demonstrate Task 10 (Promise Save)
  saveTaskPromise("Demo Promise Task")
    .then((message) => {
      console.log(message);
    })
    .catch((err) => {
      console.error("Promise Save failed:", err.message);
    });

  // Task 9: Timers
  // 1. setTimeout triggers after 5 seconds to print a reminder
  const reminderTimeout = setTimeout(() => {
    console.log("\n[Timer - Timeout] Reminder: review your tasks");
  }, 5000);

  // 2. setInterval prints the current number of tasks stored in tasks.txt every 3 seconds
  const countInterval = setInterval(() => {
    fs.readFile('tasks.txt', 'utf8', (err, data) => {
      if (err) {
        console.error("[Timer - Interval] Error reading tasks.txt:", err);
        return;
      }
      const lineCount = data.split('\n').filter(line => line.trim().length > 0).length;
      console.log(`[Timer - Interval] Current number of tasks stored in tasks.txt: ${lineCount}`);
    });
  }, 3000);

  // 3. After 15 seconds, use clearInterval to stop the interval
  setTimeout(() => {
    clearInterval(countInterval);
    console.log("\n[Timer - Cleanup] Interval stopped after 15 seconds.");
  }, 15000);
}

// Task 5: Read user arguments via process.argv
const taskArg = process.argv[2];

if (taskArg) {
  // Use process.stdin via readline interface to prompt user
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log(`Received task from CLI: "${taskArg}"`);

  rl.question("Save this task? (y/n): ", (answer) => {
    const input = answer.trim().toLowerCase();
    if (input === 'y' || input === 'yes') {
      // Save it and run demos
      saveTaskPromise(taskArg)
        .then((msg) => {
          console.log(msg);
          rl.close();
          runDemos();
        })
        .catch((err) => {
          console.error("Error saving task:", err.message);
          rl.close();
          runDemos();
        });
    } else {
      console.log("Save operation cancelled by user.");
      rl.close();
      runDemos();
    }
  });
} else {
  // No command line argument provided, run demonstrations directly
  runDemos();
}
// End of file comment for nodemon restart demonstration

