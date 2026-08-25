// Task 8: Asynchronous Programming & Callback Functions
const fs = require('fs');

function saveTaskCallback(task, callback) {
  const formattedTask = `[Callback Task] ${task}\n`;
  fs.appendFile('tasks.txt', formattedTask, 'utf8', (err) => {
    if (err) {
      return callback(err);
    }
    callback(null, `Success: Task saved successfully via callback! (${task})`);
  });
}

saveTaskCallback("Demo Callback Task", (err, message) => {
  if (err) {
    console.error("Callback Save failed:", err.message);
  } else {
    console.log(message);
  }
});
