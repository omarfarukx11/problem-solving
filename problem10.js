

// Write a function that prints numbers from 1 to 20.


const getPingPong = () => { 
      for(let i = 0; i <= 20; i++){

        if(i % 3 == 0 && i % 5 == 0){
            console.log("PingPong")
        } 
        else if(i % 3 == 0 ) {
            console.log("Ping")
        }
        else if( i % 5 == 0 ) {
            console.log("Pong")
        } else console.log(i)

      }
 }
 getPingPong()

