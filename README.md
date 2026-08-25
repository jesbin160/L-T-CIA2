# Node.js Command-Line Task Logger

This project is a simple command-line task logger built as part of the Node.js practical exam. It demonstrates the use of core Node.js concepts including V8/libuv, asynchronous I/O, process arguments, stdin prompts, timers, callbacks, and promises.

## Attempted Tasks

Task 1, Task 2, Task 3, Task 4, Task 5, Task 6, Task 7, Task 8, Task 9, Task 10

### Task 1 — Project Setup
* **What was implemented**: Initialized the Node.js project and created `logger.js` printing a startup message.
* **Command used**: `node logger.js`
* **Output**: `Task Logger Started`

### Task 2 — V8, libuv & Non-Blocking
* **What was implemented**: Added comments explaining V8, libuv, and non-blocking I/O. Added `fs.readFile()` to show that JavaScript executes the next line before the file finishes reading. Created `tasks.txt` with initial content.
* **Command used**: `node logger.js`
* **Output**:
  ```
  [Non-Blocking Demo] Initiating fs.readFile() for tasks.txt...
  [Non-Blocking Demo] This message prints immediately after fs.readFile() is called, showing non-blocking behavior.
  ...
  [Non-Blocking Demo] Completed reading tasks.txt. Current contents:
  [2026-08-25 10:00:00] Initial sample task
  [2026-08-25 10:15:00] Review Node.js documentation
  ```

### Task 3 — Official Node.js Documentation
* **What was implemented**: Added a code comment containing the URL to the official `fs` docs and listed the methods used in the project (`fs.readFile`, `fs.appendFile`, `fs.promises.appendFile`).
* **Command used**: `node logger.js`
* **Output**: Included in normal execution outputs (file contents and saved task logs are read/written successfully).

### Task 4 — Node.js REPL & Date
* **What was implemented**: Demonstrated Date formatted logs. The Date format `[YYYY-MM-DD HH:MM:SS]` was tested in the REPL first and then coded into `logger.js` to prepend a timestamp to every task.
* **Command used**: Tested in Node.js REPL with `new Date().toLocaleString()`, then run via `node logger.js`.
* **Output**: `[2026-08-25 10:28:27] Complete assignment`

### Task 5 — process.argv & stdin
* **What was implemented**: Added support to take a task description from command-line arguments. Used `process.stdin` (via `readline`) to prompt `Save this task? (y/n)`. Appends if 'y', cancels if 'n'.
* **Command used**: `node logger.js "Complete assignment"`
* **Output**:
  ```
  Received task from CLI: "Complete assignment"
  Save this task? (y/n): y
  Success: Task saved successfully via Promise! (Complete assignment)
  ```

### Task 6 — Nodemon
* **What was implemented**: Installed nodemon as a development dependency. Configured `"dev"` script in `package.json` to start the app with nodemon. Verified that updating a file restarts the application.
* **Command used**: `npm run dev`
* **Output**:
  ```
  [nodemon] restarting due to changes...
  [nodemon] starting `node logger.js`
  Task Logger Started
  ```

### Task 7 — Debugging
* **What was implemented**: Intentionally introduced a misspelled variable typo (`formatTask` instead of `formattedTask`), inspected with the Chrome inspector, fixed it, and added explanatory code comments.
* **Command used**: `node --inspect logger.js`
* **Output**: `Debugger listening on ws://127.0.0.1:9229/...`

### Task 8 — Callback Function
* **What was implemented**: Implemented `saveTaskCallback(task, callback)` that appends to `tasks.txt` using `fs.appendFile` with an error-first callback. Shows success or failure messages.
* **Command used**: `node logger.js`
* **Output**: `Success: Task saved successfully via callback! (Demo Callback Task)`

### Task 9 — Timers
* **What was implemented**: Used `setTimeout` for a 5-second review reminder. Used `setInterval` to print the count of tasks every 3 seconds. Cancelled the interval using `clearInterval` after 15 seconds.
* **Command used**: `node logger.js`
* **Output**:
  ```
  [Timer - Interval] Current number of tasks stored in tasks.txt: 4
  [Timer - Timeout] Reminder: review your tasks
  [Timer - Interval] Current number of tasks stored in tasks.txt: 4
  [Timer - Interval] Current number of tasks stored in tasks.txt: 4
  [Timer - Cleanup] Interval stopped after 15 seconds.
  ```

### Task 10 — Promises
* **What was implemented**: Created `saveTaskPromise(task)` using `fs.promises.appendFile()`. Called it using `.then()` and `.catch()` to print success or error messages.
* **Command used**: `node logger.js`
* **Output**: `Success: Task saved successfully via Promise! (Demo Promise Task)`
