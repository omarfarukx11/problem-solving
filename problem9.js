

// Write a function that calculates the factorial of a number using a loop.


const makeFactorialNumber = (number) => {
  let result = 1;
  for (let i = 1; i <= number; i++) {
    result = result * i;
  }
  return result;
}
const result = makeFactorialNumber(5)
console.log(result)