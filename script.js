let jokes = document.querySelector("#jokeDisplay");
let btn = document.querySelector("#generateJoke");
let url = "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit";



btn.addEventListener("click",async ()=>{
 
    try {

      const response = await fetch(url); 
      const data = await response.json(); 

      if (data.type === "twopart") {
        jokes.innerText = 
                      `ME:${data.setup} 
                      
                JARVIS: ${data.delivery}`; 
} 
      
      
      
      else {
          jokes.innerText = data.joke; 
      }
  } 
  
  catch (error) {
      jokes.innerText = "Oops! Something went wrong. Try again!"; 
      console.error('Error fetching joke:', error); 
  }

})