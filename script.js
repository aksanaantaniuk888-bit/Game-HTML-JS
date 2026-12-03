// Question bank 
const questions = [
    ["What is something delicious you can eat with your hands?", "peach"],
    ["What animal might you see on a farm?", "horse"],
    ["What is something you might find while walking in nature?", "stone"]
];

// Random question
//
// Math.floor(Math.random() * number) 
// get a length of the array questions
//generate a random index

const randomIndex = Math.floor(Math.random() * questions.length);
// get a questions by its generated index
const question = questions[randomIndex][0];
const secretWord = questions[randomIndex][1];


// Game variables
//
// questions = all questions - array
// secretWord = right answer
// randomIndex - for questions
// question - select question 
//
// HTML - form 
//
// guessWord 
//guessForm - input 
//questionElement
// message feedback 


// input
//
// html <form>
// get by ID 
//-  guessWord 
//- guessForm - input 
//- questionElement
// -message feedback 
const guessWord = document.getElementById("guess");
const guessForm = document.getElementById("guessForm");
const questionElement = document.getElementById("question");
const message = document.getElementById("message");
const input = document.getElementById("guess");

// display random question - connect js and html form
questionElement.textContent = question;

//add event listener to the form 
//
// press the button submit -> recieve input
//  create input=guessWord - convert the word to lowercase
// print guessWord

guessForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const guessWord = input.value.toLowerCase();
    console.log(guessWord);

    //matches
    //
    //check the length guessWord for the length
    // if the guessWord length is != 5  --> show the message word has to be with 5 letters
    if (guessWord.lenght != 5) {
        message.textContent = "Please enter a 5-letter word.";
        return;
    }

});






// output - formating
//attempts
// guess history
// game result
// game timer
// game history 