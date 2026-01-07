

// Write a function that returns the sum of all numbers in an array.


const sumOfArrayNumber = (array) => { 
    let sum = 0; 
    for(let number of array) {
      sum = sum + number
    }
    return sum
 }


 const result = sumOfArrayNumber([1,23,44,3,7])
 console.log(result)



