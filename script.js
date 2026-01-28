  // Print roll numbers from 1 to 5 using for loop
  for (let i = 1; i <= 5; i++) {
    console.log("Roll number:", i);
  }


  // while loop - Print item numbers from 1 to 3
  let item = 1;
  while (item <= 3) {
    console.log("Item number:", item);
    item++;
  }

  // do-while loop - Ask user to enter correct PIN
  let correctPIN = "1234";
  let userPIN;

  do {
    userPIN = prompt("Enter your PIN:");
  } while (userPIN !== correctPIN);

  alert("PIN correct. Access granted.");


  // Ask user how many times to print "Hello"
  let count = prompt("How many times do you want to print Hello?");
  count = parseInt(count);

  for (let i = 1; i <= count; i++) {
    console.log("Hello");
  }

  // Bonus 1: Print numbers from 10 to 1
  for (let i = 10; i >= 1; i--) {
    console.log("Countdown:", i);
  }

  // Bonus 2: Print even numbers from 1 to 10
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
      console.log("Even number:", i);
    }
  };