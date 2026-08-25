// Task 10: Command-Line Task Logger — JavaScript Promises — Introduction, Detail & Revisited
const fs = require('fs');

function saveTaskPromise(task) {
  const formattedTask = `[Promise Task] ${task}\n`;
  return fs.promises.appendFile('tasks.txt', formattedTask, 'utf8')
    .then(() => {
      return `Success: Task saved successfully via Promise! (${task})`;
    });
}

saveTaskPromise("Demo Promise Task")
  .then((message) => {
    console.log(message);
  })
  .catch((err) => {
    console.error("Promise Save failed:", err.message);
  });
