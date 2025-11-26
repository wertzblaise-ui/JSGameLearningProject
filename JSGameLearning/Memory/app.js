const cardArray = [
    {
        name:'taco',
        img:'images/taco.png',
    },
    {
        name:'sushi',
        img:'images/sushi.png'
    },
    {
        name:'burger',
        img:'images/burger.png'
    },
    {
        name:'chowder',
        img:'images/chowder.jpg'
    },


    {
        name:'taco',
        img:'images/taco.png',
    },
    {
        name:'sushi',
        img:'images/sushi.png'
    },
    {
        name:'burger',
        img:'images/burger.png'
    },
    {
        name:'chowder',
        img:'images/chowder.jpg'
    },    
    
    
    {
        name:'taco',
        img:'images/taco.png',
    },
    {
        name:'sushi',
        img:'images/sushi.png'
    },
    {
        name:'burger',
        img:'images/burger.png'
    },
    {
        name:'chowder',
        img:'images/chowder.jpg'
    },

    {
        name:'taco',
        img:'images/taco.png',
    },
    {
        name:'sushi',
        img:'images/sushi.png'
    },
    {
        name:'burger',
        img:'images/burger.png'
    },
    {
        name:'chowder',
        img:'images/chowder.jpg'
    },

]

cardArray.sort(() => 0.5 - Math.random())
const gridDisplay = document.querySelector('#grid')
const resultDisplay = document.querySelector('#result')
let cardsChosen = []
let cardsChosenIds = []
const cardsWon = []

function createBoard() {
    for (let i = 0; i < cardArray.length; i++) {
      const card = document.createElement('img')
      card.setAttribute('src', 'images/grass.png')
      card.setAttribute('data-id', i)
      card.addEventListener('click', flipCard)
      gridDisplay.appendChild(card)
    }
}
createBoard()

function checkMatch() {
const cards = document.querySelectorAll('#grid img')
const optionOneId = cardsChosenIds[0]
const optionTwoId = cardsChosenIds[1]
console.log(cards)
console.log('check for a match')
if (optionOneId == optionTwoId) {
    cards[optionOneId].setAttribute('src', 'images/grass.png')
    cards[optionTwoId].setAttribute('src', 'images/grass.png')
    alert('You have clicked the same image')
}
    if (cardsChosen[0] == cardsChosen[1]) {
        alert('You found a match!')
        cards[cardsChosenIds[0]].setAttribute('src', 'images/match.png')
        cards[cardsChosenIds[1]].setAttribute('src', 'images/match.png')
        cards[cardsChosenIds[0]].removeEventListener('click', flipCard)
        cards[cardsChosenIds[1]].removeEventListener('click', flipCard)
        resultDisplay.innerHTML =
        cardsWon.push(cardsChosen)
    } else {
        cards[optionOneId].setAttribute('src','images/grass.png')
        cards[optionTwoId].setAttribute('src','images/grass.png')
        alert('Sorry try again!')
    }
    resultDisplay.textContent = cardsWon.length
    cardsChosen = []
    cardsChosenIds = []

    if (cardsWon.length == cardArray.length/2){
        resultDisplay.textContent = 'Congratulations you found them all!'
    }
}

function flipCard(){
    const cardId = this.getAttribute('data-id')
    cardsChosen.push(cardArray[cardId].name)
    cardsChosenIds.push(cardId)
    console.log(cardsChosen)
    console.log(cardsChosenIds)
    this.setAttribute('src', cardArray[cardId].img)
    if (cardsChosen.length === 2) {
        setTimeout( checkMatch, 500)
    }

}