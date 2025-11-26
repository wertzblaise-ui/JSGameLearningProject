const timeLeftDisplay = document.querySelector('#time-left')
const resultDisplay = document.querySelector('#result')
const spButtonDisplay = document.querySelector('#sp-button')
const startPauseButton = document.querySelector('#start-pause-button')
const squares = document.querySelectorAll('.grid div')
const logsleft = document.querySelectorAll('.log-left')
const logsright = document.querySelectorAll('.log-right')
const carsleft = document.querySelectorAll('.car-left')
const carsright = document.querySelectorAll('.car-right')

 console.log(squares)
let currentIndex = 76
const width = 9
let timerId
let outcomeTimerId
let currentTime = 20

function moveFrog(e) {
    squares[currentIndex].classList.remove('frog')

    switch(e.key) {
        case 'ArrowLeft' :
            console.log('move-left')
            if (currentIndex % width !== 0) currentIndex -= 1
            break
        case 'ArrowUp' :
            console.log('move-up')
            if (currentIndex - width >=0 )currentIndex -= width
            break
        case 'ArrowDown' :
            console.log('move-down')
            if (currentIndex + width < width * width)currentIndex += width
            break
        case 'ArrowRight' :
            console.log('move-right')
            if (currentIndex % width < width -1) currentIndex += 1
            break
    }
   
    squares[currentIndex].classList.add('frog')
}

function autoMoveElements() {
    currentTime--
    timeLeftDisplay.textContent = currentTime
    logsleft.forEach(logLeft => moveLogLeft(logLeft))
    logsright.forEach(logRight => moveLogRight(logRight))
    carsleft.forEach(carLeft => moveCarLeft(carLeft))
    carsright.forEach(carRight => moveCarRight(carRight))

}

function checkGameCondition() {
    lose()
    win()
}

function moveLogLeft(logLeft) {
    switch(true) {
        case logLeft.classList.contains('l1') :
            logLeft.classList.remove('l1')
            logLeft.classList.add('l2')
        break
        case logLeft.classList.contains('l2') :
            logLeft.classList.remove('l2')
            logLeft.classList.add('l3')
        break
        case logLeft.classList.contains('l3') :
            logLeft.classList.remove('l3')
            logLeft.classList.add('l4')
        break
        case logLeft.classList.contains('l4') :
            logLeft.classList.remove('l4')
            logLeft.classList.add('l5')
        break
        case logLeft.classList.contains('l5') :
            logLeft.classList.remove('l5')
            logLeft.classList.add('l1')
        break
    }
}

function moveLogRight(logRight) {
    switch(true) {
        case logRight.classList.contains('l1') :
            logRight.classList.remove('l1')
            logRight.classList.add('l5')
        break
        case logRight.classList.contains('l2') :
            logRight.classList.remove('l2')
            logRight.classList.add('l1')
        break
        case logRight.classList.contains('l3') :
            logRight.classList.remove('l3')
            logRight.classList.add('l2')
        break
        case logRight.classList.contains('l4') :
            logRight.classList.remove('l4')
            logRight.classList.add('l3')
        break
        case logRight.classList.contains('l5') :
            logRight.classList.remove('l5')
            logRight.classList.add('l4')
        break
    }
}

function moveCarRight(carRight) {
    switch(true) {
        case carRight.classList.contains('r1') :
            carRight.classList.remove('r1')
            carRight.classList.add('r3')
        break
        case carRight.classList.contains('r3') :
            carRight.classList.remove('r3')
            carRight.classList.add('r2')
        break
        case carRight.classList.contains('r2') :
            carRight.classList.remove('r2')
            carRight.classList.add('r1')
        break
    }
}

function moveCarLeft(carLeft) {
    switch(true) {
        case carLeft.classList.contains('r1') :
            carLeft.classList.remove('r1')
            carLeft.classList.add('r2')
        break
        case carLeft.classList.contains('r2') :
            carLeft.classList.remove('r2')
            carLeft.classList.add('r3')
        break
        case carLeft.classList.contains('r3') :
            carLeft.classList.remove('r3')
            carLeft.classList.add('r1')
        break
    }
}

function lose() {
    if (
        squares[currentIndex].classList.contains('r1') ||
        squares[currentIndex].classList.contains('l4') ||
        squares[currentIndex].classList.contains('l5') ||
        currentTime <= 0
        ) {
        resultDisplay.textContent = 'You Lose!'
        clearInterval(timerId)
        squares[currentIndex].classList.remove('frog')
        document.removeEventListener('keyup', moveFrog)
        spButtonDisplay.textContent = "Restart ?"
    }
}

function win() {
    if (
        squares[currentIndex].classList.contains('ending-block')
        ) {
        resultDisplay.textContent = 'You Win!'
        clearInterval(timerId)
        document.removeEventListener('keyup', moveFrog)
        spButtonDisplay.textContent = "Restart ?"
    }
}

startPauseButton.addEventListener('click', () => {
    console.log('timerId', timerId)
    if (timerId) {
        clearInterval(timerId)
        timerId = null
        document.removeEventListener('keyup' , moveFrog)
    } else {
        timerId = setInterval(autoMoveElements, 1000)
        document.addEventListener('keyup', moveFrog)
    }

    if (resultDisplay.textContent == 'You Win!' || resultDisplay.textContent == 'You Lose!') {
        location.reload()
    }

})

setInterval(checkGameCondition, 50)













