/*
================================================================================
Task 3: NodeJS Resources & Working with NodeJS Examples
- Documentation URL: https://nodejs.org/api/fs.html
- Methods used from 'fs':
  1. fs.readFile - Used to read the contents of tasks.txt asynchronously.
================================================================================
*/

const fs = require('fs');

// Adapted example from Node.js docs (File system API -> fs.readFile)
// Link referenced: https://nodejs.org/api/fs.html#fsreadfilepath-options-callback
fs.readFile('tasks.txt', 'utf8', (err, data) => {
  if (err) {
    console.error("Failed to read file:", err.message);
    return;
  }
  console.log("Successfully read tasks.txt. Content:\n", data.trim() ? data.trim() : "(File is empty)");
});
