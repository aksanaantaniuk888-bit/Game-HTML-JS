//utils - how to process or calculate data


// get guessWord and secretWOrd for comparing
export function checkGuess(guessWord, secretWord) {

    const remainingLetters = secretWord.split("");
    const result = [];

    for (let i = 0; i < 5; i++) {
        if (guessWord[i] === secretWord[i]) {
            result.push("R");
            remainingLetters.splice(remainingLetters.indexOf(guessWord[i]), 1);
        } else {
            result.push("N");
        }
    }
    for (let i = 0; i < 5; i++) {
        if (result[i] === "N") {
            if (remainingLetters.includes(guessWord[i])) {
                result[i] = "A";
                remainingLetters.splice(remainingLetters.indexOf(guessWord[i]), 1);
            }
        }
    }
    // format result
    for (let i = 0; i < 5; i++) {
        if (result[i] === "R") {
            result[i] = `[${guessWord[i]}]`;
        } else if (result[i] === "A") {
            result[i] = `(${guessWord[i]})`;
        } else {
            result[i] = guessWord[i];
        }
    }
    return result.join(" ");




}