

// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.


const cheakVowels = (string) => { 
    let vowels = "a,e,i,o,u";
    let numOfVoewls = 0 ;
    for(let charector of string) {
        if(vowels.includes(charector.toLowerCase())) {
           numOfVoewls++;
        }
    }
    return numOfVoewls
 }
 const result = cheakVowels("yyyyyaaaaahhhhhOOOOO")
 console.log(result)


