

// Write a function that capitalizes the first letter of each word in a string.


function capitalizeWords(string) {
  const capitalize = 
        string.split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
        return capitalize;
}

const result = (capitalizeWords("hello world"));
console.log(result)
