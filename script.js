// ==========================================
// Task 1: Add Two Numbers
// ==========================================
function addNumbers(a, b) {
  return a + b; // Add the two inputs and return the sum
}
console.log("Task 1 (Add 3 + 5):", addNumbers(3, 5));

// ==========================================
// Task 2: Check Even or Odd
// ==========================================
function checkEvenOrOdd(num) {
  // Use the remainder (%) operator: even numbers leave remainder 0 when divided by 2
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}
console.log("Task 2 (7 is):", checkEvenOrOdd(7));

// ==========================================
// Task 3: Celsius to Fahrenheit
// Formula: F = C * 1.8 + 32
// ==========================================
function celsiusToFahrenheit(celsius) {
  return celsius * 1.8 + 32;
}
console.log("Task 3 (0°C to °F):", celsiusToFahrenheit(0));

// ==========================================
// Task 4: Return Full Name
// ==========================================
function getFullName(firstName, lastName) {
  return firstName + " " + lastName; // Join with a single space in between
}
console.log("Task 4 (Full Name):", getFullName("Ali", "Khan"));

// ==========================================
// Task 5: Square a Number
// ==========================================
function squareNumber(num) {
  return num * num; // Multiply the number by itself
}
console.log("Task 5 (Square of 4):", squareNumber(4));

// ==========================================
// Task 6: Count Vowels (a, e, i, o, u)
// ==========================================
function countVowels(str) {
  const vowels = "aeiou";
  let count = 0;

  // Convert to lowercase so both uppercase and lowercase vowels are counted
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log("Task 6 (Vowels in 'Hello'):", countVowels("Hello"));

// ==========================================
// Task 7: Find Maximum of Three Numbers (without Math.max)
// ==========================================
function findMaxOfThree(a, b, c) {
  let largest = a; // Assume the first number is the largest

  if (b > largest) {
    largest = b;
  }
  if (c > largest) {
    largest = c;
  }
  return largest;
}
console.log("Task 7 (Max of 3, 9, 5):", findMaxOfThree(3, 9, 5));

// ==========================================
// Task 8: Reverse a String
// ==========================================
function reverseString(str) {
  // Split into characters, reverse the array, and join back into a string
  return str.split("").reverse().join("");
}
console.log("Task 8 (Reverse 'abc'):", reverseString("abc"));

// ==========================================
// Task 9: Palindrome Check
// ==========================================
function isPalindrome(word) {
  const normalized = word.toLowerCase(); // Ignore uppercase/lowercase differences
  const reversed = normalized.split("").reverse().join("");
  return normalized === reversed;
}
console.log("Task 9 (Is 'Madam' a palindrome?):", isPalindrome("Madam"));

// ==========================================
// Task 10: Factorial
// ==========================================
function factorial(n) {
  if (n < 0) {
    return "Factorial is not defined for negative numbers";
  }

  let result = 1; // 0! and 1! both equal 1
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log("Task 10 (Factorial of 5):", factorial(5));

// ==========================================
// Task 11: Largest Number in Array
// ==========================================
function findLargestInArray(arr) {
  if (arr.length === 0) {
    return null; // Handle an empty array safely
  }

  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}
console.log(
  "Task 11 (Largest in [12, 45, 7, 89, 23]):",
  findLargestInArray([12, 45, 7, 89, 23]),
);

// ==========================================
// Task 12: Return Even Numbers Only
// ==========================================
function getEvenNumbers(arr) {
  const evenNumbers = [];

  for (let num of arr) {
    if (num % 2 === 0) {
      evenNumbers.push(num); // Keep only numbers divisible by 2
    }
  }
  return evenNumbers;
}
console.log(
  "Task 12 (Even numbers in [1, 2, 3, 4]):",
  getEvenNumbers([1, 2, 3, 4]),
);

// ==========================================
// Task 13 (First): Sum of Array Numbers
// ==========================================
function sumArray(arr) {
  let sum = 0;

  for (let num of arr) {
    sum += num; // Add each array element to the running total
  }
  return sum;
}
console.log("Task 13A (Sum of [1, 2, 3]):", sumArray([1, 2, 3]));

// ==========================================
// Task 13 (Second): Calculate Discount Price
// ==========================================
function calculateDiscountPrice(originalPrice, discountPercent) {
  const discountAmount = (originalPrice * discountPercent) / 100; // Step 2: calculate discount
  const finalPrice = originalPrice - discountAmount; // Step 3: subtract discount
  return finalPrice; // Step 4: return final price
}
console.log(
  "Task 13B (Price 100 with 20% discount):",
  calculateDiscountPrice(100, 20),
);

// ==========================================
// Task 14: Generate 4-Digit OTP (1000 to 9999)
// ==========================================
function generateOTP() {
  // Math.random() * 9000 gives 0 to 8999.999..., floor makes it 0–8999, +1000 shifts it to 1000–9999
  return Math.floor(Math.random() * 9000) + 1000;
}
console.log("Task 14 (4-Digit OTP):", generateOTP());

// ==========================================
// Task 15: Count Words in a Sentence
// ==========================================
function countWords(sentence) {
  const trimmed = sentence.trim(); // Step 1: remove leading and trailing spaces

  if (trimmed === "") {
    return 0; // Return 0 if the sentence is empty or only spaces
  }

  const words = trimmed.split(/\s+/); // Step 2: split by one or more spaces
  return words.length; // Steps 3 & 4: count and return words
}
console.log("Task 15 (Words in 'Hello world'):", countWords("Hello world"));

// ==========================================
// Task 16: Student Grade Calculator
// ==========================================
function calculateGrade(marks) {
  if (marks >= 90) {
    return "A";
  } else if (marks >= 75) {
    return "B";
  } else if (marks >= 50) {
    return "C";
  } else {
    return "Fail";
  }
}
console.log("Task 16 (Grade for 82 marks):", calculateGrade(82));

// ==========================================
// Task 17: Voting Eligibility
// ==========================================
function checkVotingEligibility(age) {
  if (age >= 18) {
    return "Eligible";
  } else {
    return "Not Eligible";
  }
}
console.log(
  "Task 17 (Voting eligibility for age 17):",
  checkVotingEligibility(17),
);
