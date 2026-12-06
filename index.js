let firstCard = 10;
let secondCard = 4;
let sum = firstCard + secondCard;
let hasBlackJack = false;
let isAlive = true;
const cardsArr = [firstCard,secondCard];
let messageEl = document.getElementById("message-el");
let cardsEl = document.getElementById("cards-el");
let sumEl = document.getElementById("sum-el");

function startGame(){
    renderGame();
}

function renderGame() {
    if (sum <= 20) {
        message = "Do you want to draw a new card?"
    } else if (sum === 21) {
        message = "You've got Blackjack!"
        hasBlackJack = true
    } else {
        message = "You're out of the game!"
        isAlive = false
    }
    messageEl.textContent = message;
    sumEl.textContent = "Sum: " + sum;
    
    if(cardsEl.textContent === "Cards: "){
        for (const card of cardsArr) {
            cardsEl.textContent += card + " ";
        }
    }
    else{
        cardsEl.textContent += cardsArr.at(-1) + " ";
    }
}

function newCard(){
    let card = 7;
    sum += card;
    cardsArr.push(card);
    startGame();
}