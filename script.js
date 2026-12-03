// Question bank 
const questions = [
    ["What is something delicious you can eat with your hands?", "peach"],
    ["What animal might you see on a farm?", "horse"],
    ["What is something you might find while walking in nature?", "stone"]
];

// Random question

// Math.floor(Math.random() * number) 
// get a length of the array questions
//generate a random index

const randomIndex = Math.floor(Math.random() * questions.length);
// get a questions by its generated index
const question = questions[randomIndex][0];
const secretWord = questions[randomIndex][1];


// Game variables
// input
//matches
// output - formating
//attempts
// guess history
// game result
// game timer
// game history 