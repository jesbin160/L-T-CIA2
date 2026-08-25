/*
================================================================================
Task 2: V8, libuv & Non-Blocking Explanation
- V8 Engine: Compiles the JavaScript code into native machine code and executes it.
  However, it runs on a single thread and cannot perform slow tasks like I/O without blocking.
- libuv: A C library that provides an event loop and a thread pool to handle asynchronous 
  operations (like file reading, network calls, etc.) in the background.
- Working Together: When an asynchronous function like fs.readFile is called, V8 registers
  the callback and delegates the actual file system task to libuv. V8 then immediately
  continues executing the rest of the JavaScript code. Once libuv completes reading the file,
  the callback is placed in the event loop queue and eventually executed by V8 when the call
  stack is empty. This prevents the execution thread from being blocked.
================================================================================
*/

const fs = require('fs');

console.log("[Non-Blocking Demo] Initiating fs.readFile() for tasks.txt...");

fs.readFile('tasks.txt', 'utf8', (err, data) => {
  if (err) {
    console.error("Error reading file:", err.message);
    return;
  }
  console.log("\n[Non-Blocking Demo] Completed reading tasks.txt. Contents:");
  console.log(data.trim() ? data.trim() : "(File is empty)");
});

console.log("[Non-Blocking Demo] This message prints immediately after fs.readFile() is called, demonstrating non-blocking behavior.");
