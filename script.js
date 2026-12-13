//Amanda Weber, CIS 135 Final Project

// connects the buttons to JavaScript
const bath = document.querySelector("#bath");
const brushing = document.querySelector("#brushing");
const hygiene = document.querySelector("#hygiene");
const nutrition = document.querySelector("#nutrition");
const exercise = document.querySelector("#exercise");
const seasonal = document.querySelector("#seasonal");
const training = document.querySelector("#training");
const anxiety = document.querySelector("#anxiety");
const leash = document.querySelector("#leash");

// connects the text in the care tip box
const tiptitle = document.querySelector("#tiptitle");
const caretip = document.querySelector("#caretip");
const tipone = document.querySelector("#tipone");
const tiptwo = document.querySelector("#tiptwo");
const tipthree = document.querySelector("#tipthree");


// Grooming & Hygiene

// displays bath time tips
function showBath() {
    tiptitle.textContent = "Bath Time";
    caretip.textContent = "Does your dog go into hiding at bath time?";
    tipone.textContent = "Offer treats in the bathtub before introducing water.";
    tiptwo.textContent = "Try a lick mat with xylitol-free peanut butter to keep them distracted!";
    tipthree.textContent = "Keep baths short, give lots of praise, and reward them afterward.";
}

// runs function when clicked
bath.addEventListener("click", showBath);


// displays brushing tips
function showBrushing() {
    tiptitle.textContent = "Brushing & Shedding";
    caretip.textContent = "Feel like you are constantly cleaning up dog hair?";
    tipone.textContent = "Find a deshedding brush that is suitable for your dog's coat.";
    tiptwo.textContent = "Brush regularly outside when the weather allows.";
    tipthree.textContent = "Keep brushing sessions short and reward them for cooperating.";
}

// runs function when clicked
brushing.addEventListener("click", showBrushing);


// displays hygiene tips
function showHygiene() {
    tiptitle.textContent = "Nail, Dental & Ear Care";
    caretip.textContent = "Does your dog put up a fight during grooming?";
    tipone.textContent = "Practice touching their paws daily before introducing nail clippers.";
    tiptwo.textContent = "Let them taste dog-safe toothpaste before introducing the toothbrush.";
    tipthree.textContent = "Practice gently handling their ears and reward them for staying calm.";
}

// runs function when clicked
hygiene.addEventListener("click", showHygiene);


// Health & Wellness

// displays nutrition tips
function showNutrition() {
    tiptitle.textContent = "Nutrition";
    caretip.textContent = "Having a hard time resisting those puppy dog eyes?";
    tipone.textContent = "Measure their meals instead of guessing how much to feed them.";
    tiptwo.textContent = "Break treats into smaller pieces so the calories don't add up as quickly.";
    tipthree.textContent = "Use some of their daily kibble as training rewards.";
}

// runs function when clicked
nutrition.addEventListener("click", showNutrition);


// displays exercise tips
function showExercise() {
    tiptitle.textContent = "Exercise & Play";
    caretip.textContent = "Does your dog have more energy than you know what to do with?";
    tipone.textContent = "Try playing fetch with a ball launcher. Less work for you, more fun for them!";
    tiptwo.textContent = "Hide treats around the house and let them search for them.";
    tipthree.textContent = "Switch up your walking routes and give them time to sniff and explore.";
}

// runs function when clicked
exercise.addEventListener("click", showExercise);


// displays seasonal care tips
function showSeasonal() {
    tiptitle.textContent = "Seasonal Care";
    caretip.textContent = "How can you keep your pup comfortable throughout the year?";
    tipone.textContent = "During summer, walk early in the morning or later in the evening to avoid the heat.";
    tiptwo.textContent = "During winter, check their paws for ice and wipe off any road salt.";
    tipthree.textContent = "When the weather is too extreme, try indoor games and activities.";
}

// runs function when clicked
seasonal.addEventListener("click", showSeasonal);


// Behavior & Training

// displays training tips
function showTraining() {
    tiptitle.textContent = "Training & Rewards";
    caretip.textContent = "Having trouble getting your dog to listen?";
    tipone.textContent = "Find out what motivates them most, whether it's treats, toys, or praise.";
    tiptwo.textContent = "Keep training sessions short and reward good behavior right away.";
    tipthree.textContent = "Make sure everyone in the house uses the same commands.";
}

// runs function when clicked
training.addEventListener("click", showTraining);


// displays anxiety tips
function showAnxiety() {
    tiptitle.textContent = "Fear & Anxiety";
    caretip.textContent = "Does your dog get nervous during storms, fireworks, or vet visits?";
    tipone.textContent = "Create a cozy spot and turn on the TV or music to help drown out loud noises.";
    tiptwo.textContent = "Take them on fun car rides so they don't always associate the car with the vet.";
    tipthree.textContent = "Don't force them into scary situations. Talk to your vet if anxiety continues.";
}

// runs function when clicked
anxiety.addEventListener("click", showAnxiety);


// displays leash walking tips
function showLeash() {
    tiptitle.textContent = "Leash Walking";
    caretip.textContent = "Does it feel like your dog is walking you instead of you walking them?";
    tipone.textContent = "Start practicing somewhere quiet with fewer distractions.";
    tiptwo.textContent = "Stop walking when they pull and continue once the leash relaxes.";
    tipthree.textContent = "Reward them for walking beside you with a loose leash.";
}

// runs function when clicked
leash.addEventListener("click", showLeash);