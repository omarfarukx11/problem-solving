

// Write a function that checks if a string is a palindrome (reads the same forward and backward).

function isPalindrome(string) {
  const reversed = string.split("").reverse().join("");
  return string === reversed;
}

console.log(isPalindrome("Faruk"));
console.log(isPalindrome("dad"));
