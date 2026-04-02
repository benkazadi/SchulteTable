//Collecting our elements
let grid = document.getElementById("grid");
let start = document.getElementById("start");
let clock = document.getElementById("clock");
let num = document.getElementById("number");
let menu = document.getElementById("menu");
let game = document.getElementById("game");

//creating our numbers
let numbers = [];
for (let i = 1; i <= 25; i++) {
    numbers.push(i);
}

let currentNum = 1;

//shuffle the array
function shuffle(list) {
    for (let i = numbers.length - 1; i > 0; i--) {
        j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
}

numbers = shuffle(numbers)

//adding the numbers to the screen
for (let j = 0; j < 25; j++) {
    let cell = document.createElement("div");
    cell.setAttribute("class", "cell");
    cell.innerHTML = numbers[j]
    grid.append(cell);
}

//start the game
function begin() {
    menu.style.display = "none";
    game.style.display = "flex";
    ms = 0;
    s = 0;
    m = 0;
    gameTime = setInterval(() => {
        ms++;
        ms = ms.toString().padStart(2, "0");
        if (ms >= 99) {
            ms = 0;
            s++;
            s = s.toString().padStart(2, "0");
            if (s >= 59) {
                s = 0;
                m++;
                m = m.toString().padStart(2, "0");
            }
        }
        clock.innerHTML = `<span>${m}</span> : <span>${s}</span> : <span>${ms}</span>`;
    }, 10);
}

//handle the game running
function checknum(el) {
    clickedNum = Number(el.innerHTML);
    if (currentNum == clickedNum && clickedNum < 25) {
        currentNum++;
        num.innerHTML = currentNum;
    } else if (currentNum >= 25) {
        clearInterval(gameTime);
        document.location.reload();
    }
    else {
        el.style.background = "#ff0000A0";
        setTimeout(() => {
            el.style.background = "#010011";
        }, 500);
    }
    
}

start.addEventListener("click", begin, false)


let cells = document.querySelectorAll(".cell");
cells.forEach((cell) => {
    cell.addEventListener("click", (e) => {
        checknum(e.target)
    }, false)
})