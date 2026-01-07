

// Write a function that takes a string and returns it reversed.


const reverseString = (string) => {
   return string.split("").reverse().join("");
}
console.log(reverseString("hello"));