let sum = 0;
let hasBlackJack = false;
let isAlive = false;
const cardsArr = [];
const player = {
    name: "Jack",
    chips: "$145"
};
const messageEl = document.getElementById("message-el");
const cardsEl = document.getElementById("cards-el");
const sumEl = document.getElementById("sum-el");
const playerEl = document.getElementById("player-el");
playerEl.textContent += player.name + ": " + player.chips;


function startGame(){
    let firstCard = random();
    let secondCard = random();
    cardsArr.push(firstCard);
    cardsArr.push(secondCard);
    isAlive = true;
    sum = firstCard + secondCard;
    renderGame();
}

function random(){
    let randomNumber = Math.floor(Math.random()*13)+1;
    if(randomNumber === 1){
        randomNumber = 11;
    }
    else if(randomNumber === 11 || randomNumber === 12 || randomNumber === 13){
        randomNumber = 10;
    }   
    return randomNumber;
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
    if(isAlive === true && hasBlackJack === false){
        let card = random();
        sum += card;
        cardsArr.push(card);
        renderGame();
    }
    else{
        alert("You are not allowed to get a new card");
    }
}

console.log(myFunc);
const myFunc = function (){
    console.log("hello");
}