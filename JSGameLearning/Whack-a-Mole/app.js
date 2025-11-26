const grid = document.querySelector('.grid')
const squares = document.querySelectorAll('.square')
const mole = document.querySelector('#mole')
const timeLeft = document.querySelector('#time-left')
const score = document.querySelector('#score')
const startPauseButton = document.querySelector('#start-pause-button')
const whack = document.querySelector('#whack')
const diglett = document.createElement('img')
diglett.setAttribute('src', 'images/diglett.png')
if(diglett && diglett.style) {
    diglett.style.height = '200px';
    diglett.style.width = '200px';
}

let result = 0 
let hitPosition
let currentTime = 60
let timerId = null

function randomSquare () {
    squares.forEach(square => {
        square.classList.remove('mole')  
        square.classList.remove('whack')
    })
    let randomSquare = squares[Math.floor(Math.random() * 9)]
    randomSquare.classList.add('mole')
    randomSquare.appendChild(diglett, 1000)

    hitPosition = randomSquare.id
}

squares.forEach(square => {
    square.addEventListener('mousedown', () => {
        if (square.id == hitPosition) {
            result++
            square.classList.add('whack')
            square.removeChild(diglett)
            console.log(result)
            score.textContent = result 
            hitPosition = null
        }
    })
})


function moveMole(){
    timerId = setInterval(randomSquare, 1000)
}

moveMole()

function countDown() {
currentTime--
timeLeft.textContent = currentTime

if (currentTime == 0){
clearInterval(countDownTimerId)
clearInterval(timerId)
alert('GAME OVER! Your final score is ' + result)
location.reload()
}

}
let countDownTimerId = setInterval(countDown, 1000)


startPauseButton.addEventListener('click', () => {
    console.log('timerId', timerId)
    if (timerId) {
        timeLeft.innerHTML= 'PAUSED'
        clearInterval(timerId)
        clearInterval(countDownTimerId)
        hitPosition = null
        timerId = null
            clearInterval(moveMole)
            clearInterval(countDown)
    } else {
        timerId = setInterval(randomSquare, 1000)
        countDownTimerId = setInterval(countDown, 1000)
        hitPosition = randomSquare.id
        timeLeft.textContent = currentTime 
    }
})