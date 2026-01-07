

// Write a function that takes a string and returns it reversed.


const reverseString = (string) => {
    const reversed = string.split('').reverse().join("")
    return reversed;
}
const result = reverseString('hello')
console.log(result)