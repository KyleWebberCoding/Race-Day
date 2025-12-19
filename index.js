// Task 1 (already provided in project) - raceNumber is random
let raceNumber = Math.floor(Math.random() * 1000);

// Task 2: early registration flag
const runnerEarly = true;

// Task 3: runner age
const age = 21;

// Task 4 & 5: determine race for adults
if (age > 18 && runnerEarly) {
  raceNumber += 1000; // Task 4: add 1000 for early adults
  console.log(`${raceNumber} You will run at 9:30am`);
} else {
  // Task 6,7,8,9: handle other cases
  if (age > 18 && !runnerEarly) {
    console.log(`${raceNumber} You will run at 11:00am`);
  } else if (age < 18) {
    console.log(`${raceNumber} You will run at 12:30pm`);
  } else if (age === 18) {
    // Task 9: exactly 18
    console.log('Please see the registration desk');
  }
}