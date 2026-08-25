/*
================================================================================
Task 7: Debugging explanation
- Intentional bug: Misspelled variable 'formattedTask' as 'formatTask' when printing.
- How it was located: Run the program with debugger inspection: `node --inspect Task_7.js`
  and review stack traces of ReferenceError in debugger or inspector console.
- How it was fixed: Corrected 'formatTask' back to 'formattedTask' to reference the 
  proper variable.
================================================================================
*/

const taskDescription = "Complete Assignment";
const formattedTask = `[Task Description] ${taskDescription}`;

// INTENTIONAL BUG:
// console.log(formatTask); // ReferenceError: formatTask is not defined

// FIXED CODE:
console.log(formattedTask);
