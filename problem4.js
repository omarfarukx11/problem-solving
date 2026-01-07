

// Write a function that takes an array of numbers and returns the largest number.


const getLargestNumber = (array) => { 
    let largestNumber = array[0]
    for(let number of array ) {
        if(number > largestNumber) {
            largestNumber = number
        }
    }
    return largestNumber
 }

 const result =  getLargestNumber([11.33,55,44,55])
 console.log(result)