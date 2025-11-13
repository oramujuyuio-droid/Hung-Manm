// ======== Letters ========
const letters = "abcdefghijklmnopqrstuvwxyz";
const lettersArray = Array.from(letters);
const lettersContainer = document.querySelector(".letters");
const lettersGuessContainer = document.querySelector(".letters-guess");
const theDraw = document.querySelector(".hangman-draw");
let wrongAttempts = 0;

// ======== Sounds ========
const successSound = document.getElementById("success");
const failSound = document.getElementById("fail");

// ======== Words ========
const words = {
  programming: ["php", "javascript", "go", "scala", "fortran", "r", "mysql", "python"],
  movies: ["Prestige", "Inception", "Parasite", "Interstellar", "Whiplash", "Memento", "Coco", "Up"],
  people: ["Albert Einstein", "Hitchcock", "Alexander", "Cleopatra", "Mahatma Ghandi"],
  countries: ["Syria", "Palestine", "Yemen", "Egypt", "Bahrain", "Qatar"]
};

// ======== Choose Random Word ========
const allKeys = Object.keys(words);
const randomPropName = allKeys[Math.floor(Math.random() * allKeys.length)];
const randomPropValue = words[randomPropName];
const randomValueValue = randomPropValue[Math.floor(Math.random() * randomPropValue.length)];

// ======== Set Category ========
document.querySelector(".game-info .category span").textContent = randomPropName;

// ======== Create Letter Boxes ========
lettersArray.forEach(letter => {
    const span = document.createElement("span");
    span.className = "letter-box";
    span.textContent = letter;
    lettersContainer.appendChild(span);
});

// ======== Create Guess Spans ========
const lettersAndSpace = Array.from(randomValueValue);
lettersAndSpace.forEach(letter => {
    const emptySpan = document.createElement("span");
    if (letter === ' ') emptySpan.className = 'with-space';
    lettersGuessContainer.appendChild(emptySpan);
});

// ======== Select Guess Spans ========
const guessSpans = document.querySelectorAll(".letters-guess span");

// ======== Handle Clicking On Letters ========
document.addEventListener("click", (e) => {
    if (!e.target.classList.contains("letter-box")) return;

    e.target.classList.add("clicked");
    const theClickedLetter = e.target.textContent.toLowerCase();
    const theChosenWord = Array.from(randomValueValue.toLowerCase());
    let theStatus = false;

    theChosenWord.forEach((wordLetter, WordIndex) => {
        if (theClickedLetter === wordLetter) {
            theStatus = true;
            guessSpans[WordIndex].textContent = theClickedLetter;
        }
    });

    if (!theStatus) {
        wrongAttempts++;
        theDraw.classList.add(`wrong-${wrongAttempts}`);
        failSound.currentTime = 0;
        failSound.play();

        if (wrongAttempts === 8) {
            endGame();
            lettersContainer.classList.add("finished");
        }
    } else {
        successSound.currentTime = 0;
        successSound.play();
    }
});

// ======== End Game Function ========
function endGame() {
    const div = document.createElement("div");
    div.className = 'popup';
    div.textContent = `Game Over, The Word Is: ${randomValueValue}`;
    document.body.appendChild(div);
}
