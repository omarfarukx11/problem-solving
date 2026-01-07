

// Write a function that removes all duplicate numbers from an array.


const removeAllDuplicatesNumber = (array) => {
  const removeDuplicates =  array.filter((number, index) => array.indexOf(number) === index);
  return removeDuplicates; 
}

const result = removeAllDuplicatesNumber([0,1,0,1])
console.log(result);