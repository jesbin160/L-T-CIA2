// Task 6: Command-Line Task Logger — Node Packages – NodeMon & Monitoring Applications
// To run this file with nodemon:
// 1. Ensure nodemon is installed (already in package.json devDependencies).
// 2. Run: npx nodemon Task_6.js
// 3. Edit and save this file to see nodemon automatically restart the process.

console.log("Task 6: Application started and monitored by nodemon.");

const interval = setInterval(() => {
  console.log("App is running... (Edit Task_6.js and save to trigger restart)");
}, 3000);

// Auto-stop after 15 seconds to prevent hanging indefinitely
setTimeout(() => {
  clearInterval(interval);
  console.log("Task 6: Execution finished after 15 seconds.");
}, 15000);
