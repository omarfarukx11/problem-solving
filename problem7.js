

// Write a function that returns all even numbers from a given array.


const getEvenNumber = (array) => { 
    let evenSum = 0;
    for(let number of array) {
      if(number % 2 == 0) {
        evenSum = evenSum + number
      }
    }
    return evenSum
 }

 const  result = getEvenNumber([1,23,44,3,7])
 console.log(result)