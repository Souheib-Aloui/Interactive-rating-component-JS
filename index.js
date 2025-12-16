const mainContainer = document.querySelector(".main-container");
/*
  this could also be selected by adding a specific javascript class like js-main-container. or
  by providing an id , and using getElementById. 
*/
const thankYouContainer = document.querySelector(".thank-you");

const submitButton = document.getElementById("submit"); 
 
const rateAgain = document.getElementById("rate-again");

const rating = document.getElementById("rating");

const rates = document.querySelectorAll(".btn");

let selectedRating = false;
/* maybe setting the value as null is better */ 

submitButton.addEventListener("click", () => {
   if (!selectedRating) {
    alert("Please select a rating before submitting.");
    return;
  }
  
  thankYouContainer.classList.remove("hidden");
  mainContainer.style.display = "none";
  /* we can do the same thing by reusing the hidden class and this time adding it to the mainContainer 
    mainContainer.classList.add("hidden");
  */
})
/* the code above , makes the code do the following by clicking the sumbit button on mainContainer :
- removes the hidden class from thankYouContainer , making it visible.
- changes the style.display of mainContainer to none , making it invisible. 
*/

rateAgain.addEventListener("click", () => { 
  mainContainer.style.display = "block";
  thankYouContainer.classList.add("hidden");
})
/* the code above , makes the code do the following by clicking the rateAgain button on thankYouContainer :
- changes the display on mainContainer , making it visible.
- adds the class hidden to thankYouContainer , making it invisible 
*/

rates.forEach((rate) => {
  rate.addEventListener("click", () => {
    rating.innerHTML = rate.innerHTML;
     selectedRating = true;
  })
})

/* the code above selects the specific rating whether its 1 or 2 or 3 or 4 or 5 once we click on associated button.
- then takes the innerHTML of the clicked button in question and passes it into the span named rating.
- keep in mind the submit button could be clicked without selecting a rating so leaving it empty , so 5 was put in html of the span as default value.


*/
