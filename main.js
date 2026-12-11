const scrambled_word = document.querySelector('.scrambled-word');
const words = ['REACT', 'PYTHON', 'FLOWER', 'HTML', 'CSS'];

function generateRandomWord(){
    const randomIndex = Math.floor(Math.random()*words.length);
    const randomWord = words[randomIndex];

    const scrambledWord = randomWord.split('').sort(()=> Math.random()-0.5).join('');
    scrambled_word.textContent = scrambledWord;
}