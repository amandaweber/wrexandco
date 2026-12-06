//Amanda Weber, CIS 135 Final Project

// connects the care tip buttons and paragraph to JavaScript
const grooming = document.querySelector("#grooming");
const exercise = document.querySelector("#exercise");
const nutrition = document.querySelector("#nutrition");
const caretip = document.querySelector("#caretip");



// this is the function to display the grooming care tip
function showGrooming() {
    caretip.textContent = "Brush Wrex regularly to remove loose fur and keep his coat looking shiny!";
}

// this will run the grooming function when the button is clicked
grooming.addEventListener("click", showGrooming);




// this is the function to display the exercise care tip
function showExercise() {
    caretip.textContent = "Daily walks and playtime help keep Wrex active, healthy, and happy!";
}

// this will run the exercise function when the button is clicked
exercise.addEventListener("click", showExercise);



// this is the function to display the nutrition care tip
function showNutrition() {
    caretip.textContent = "Good food, fresh water, and a few well-earned treats are part of Wrex's healthy routine.";
}

// this will run the nutrition function when the button is clicked
nutrition.addEventListener("click", showNutrition);