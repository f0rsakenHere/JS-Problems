// 1. Reverse a String
function reverseString(str) {
  if (typeof str !== "string") str = String(str);
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

// 2. Count Vowels in a String
function countVowels(str) {
  if (typeof str !== "string") str = String(str);
  str = str.toLowerCase();
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
      count++;
    }
  }
  return count;
}

// 3. Check for Palindrome
function isPalindrome(str) {
  if (typeof str !== "string") str = String(str);
  str = str.toLowerCase();
  let normalized = "";
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if ((ch >= "a" && ch <= "z") || (ch >= "0" && ch <= "9")) {
      normalized += ch;
    }
  }
  let reversed = "";
  for (let j = normalized.length - 1; j >= 0; j--) {
    reversed += normalized[j];
  }
  return normalized === reversed;
}

// 4. Find the Maximum Number
function findMax(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

// 5. Remove Duplicates from an Array
function removeDuplicates(arr) {
  if (!Array.isArray(arr)) return [];
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    let found = false;
    for (let j = 0; j < result.length; j++) {
      if (arr[i] === result[j]) {
        found = true;
        break;
      }
    }
    if (!found) {
      result.push(arr[i]);
    }
  }
  return result;
}

// 6. Sum of All Numbers in an Array
function sumArray(arr) {
  if (!Array.isArray(arr)) return 0;
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

// 7. Find Even Numbers in an Array
function findEvens(arr) {
  if (!Array.isArray(arr)) return [];
  let evens = [];
  for (let i = 0; i < arr.length; i++) {
    let n = arr[i];
    if (typeof n === "number" && n % 2 === 0) {
      evens.push(n);
    }
  }
  return evens;
}

// 8. Capitalize First Letter of Each Word
function capitalizeWords(str) {
  if (typeof str !== "string") str = String(str);
  let words = str.split(" ");
  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    if (word.length > 0) {
      words[i] = word[0].toUpperCase() + word.slice(1);
    }
  }
  return words.join(" ");
}

// 9. Find the Factorial of a Number (using a loop)
function factorial(n) {
  if (typeof n !== "number" || n < 0 || isNaN(n) || !isFinite(n)) return null;
  n = Math.floor(n);
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// 10. PingPong Challenge (1 to n, default 20)
function pingPong(n) {
  if (typeof n !== "number" || isNaN(n) || !isFinite(n)) n = 20;
  let out = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) {
      out.push("PingPong");
    } else if (i % 3 === 0) {
      out.push("Ping");
    } else if (i % 5 === 0) {
      out.push("Pong");
    } else {
      out.push(String(i));
    }
  }
  console.log(out.join(", "));
  return out;
}

console.log('1) reverseString("hello") ->', reverseString("hello"));
console.log('2) countVowels("programming") ->', countVowels("programming"));
console.log('3) isPalindrome("madam") ->', isPalindrome("madam"));
console.log('   isPalindrome("hello") ->', isPalindrome("hello"));
console.log("4) findMax([5,1,9,3]) ->", findMax([5, 1, 9, 3]));
console.log(
  "5) removeDuplicates([1,2,2,3,4,4]) ->",
  removeDuplicates([1, 2, 2, 3, 4, 4])
);
console.log("6) sumArray([1,2,3,4]) ->", sumArray([1, 2, 3, 4]));
console.log("7) findEvens([1,2,3,4,5,6]) ->", findEvens([1, 2, 3, 4, 5, 6]));
console.log(
  '8) capitalizeWords("hello world") ->',
  capitalizeWords("hello world")
);
console.log("9) factorial(5) ->", factorial(5));
console.log("10) pingPong() -> (prints below)");
pingPong();

// Export functions for testing (optional)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    reverseString,
    countVowels,
    isPalindrome,
    findMax,
    removeDuplicates,
    sumArray,
    findEvens,
    capitalizeWords,
    factorial,
    pingPong,
  };
}
