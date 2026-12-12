// HTML Elements

const scrambledWordDisplay = document.querySelector('#scrambledword');
const inputBoxes = document.querySelector('#input-boxes');

const triesDisplay = document.querySelector('#tries');
const mistakesDisplay = document.querySelector('#mistakes');

const randomBtn = document.querySelector('#random-btn');
const resetBtn = document.querySelector('#reset-btn');


// Game Data

const words = [
    'REACT',
    'PYTHON',
    'JAVASCRIPT',
    'HTML',
    'CSS'
];

let randomWord = '';
let tries = 0;
let mistakes = 0;


// Generate a scrambled word

function generateRandomWord() {

    const randomIndex = Math.floor(Math.random() * words.length);

    randomWord = words[randomIndex];

    const scrambledWord = randomWord
        .split('')
        .sort(() => Math.random() - 0.5)
        .join('');

    scrambledWordDisplay.textContent = scrambledWord;

    createInputBoxes();

}


// Create input boxes dynamically

function createInputBoxes() {

    inputBoxes.innerHTML = '';

    for (let i = 0; i < randomWord.length; i++) {

        const input = document.createElement('input');

        input.type = 'text';
        input.maxLength = 1;
        input.autocomplete = 'off';

        input.addEventListener('input', handleInput);

        inputBoxes.appendChild(input);

    }

}


// Handle user input

function handleInput(event) {

    const input = event.target;

    const index = Array.from(inputBoxes.children).indexOf(input);

    const userLetter = input.value.toUpperCase();

    if (!userLetter) {
        return;
    }

    input.value = userLetter;

    tries++;

    if (userLetter === randomWord[index]) {

        input.style.borderColor = '#22C55E';

    } else {

        mistakes++;

        input.style.borderColor = '#EF4444';

    }

    updateCounters();

    checkGameStatus();

}


// Update counters

function updateCounters() {

    triesDisplay.textContent = tries;

    mistakesDisplay.textContent = mistakes;

}


// Check whether the player has won or lost

function checkGameStatus() {

    const inputs = document.querySelectorAll('.input-boxes input');

    const allCorrect = Array.from(inputs).every((input, index) => {

        return input.value.toUpperCase() === randomWord[index];

    });

    if (allCorrect) {

        alert('🎉 Success! You guessed the word!');

        resetGame();

        return;

    }

    if (tries >= 6 || mistakes >= 6) {

        alert('Game Over! Try again.');

        resetGame();

    }

}


// Reset game

function resetGame() {

    tries = 0;

    mistakes = 0;

    updateCounters();

    generateRandomWord();

}


// Random button

randomBtn.addEventListener('click', resetGame);


// Reset button

resetBtn.addEventListener('click', resetGame);


// Start game

generateRandomWord();