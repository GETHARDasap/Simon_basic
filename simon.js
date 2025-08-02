let userSeq = [];
let gameSeq = [];

let btns = ["red", "green", "yellow", "purple"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

let startBtn = document.querySelector(".start-btn");
startBtn.addEventListener("click", function() {
    if (!started) {
        console.log("game was started");
        started = true;
        startBtn.remove();
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");

    setTimeout(function() {
        btn.classList.remove("flash");
    }, 300);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `LEVEL : ${level}`;
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randbtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);
    console.log(gameSeq);

    btnFlash(randbtn);
}

function userFlash(btn) {
    btn.classList.add("userflash");

    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 300);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 700);
        }
    } else {
        h2.innerHTML = `GAME OVER! <br> <b>YOUR SCORE WAS : ${level}</b> <br> press SPACE key or Start button to start again`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "#121212";
        } , 400 )
        reset();
    }
}

function btnPress() {
    console.log("btn was pressed");
    let btn = this;
    userFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    console.log(userSeq);
    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;

    if (!document.querySelector(".start-btn")) {
        startBtn = document.createElement("button");
        startBtn.classList.add("start-btn");
        startBtn.innerText = "Start";
        document.body.appendChild(startBtn);
        startBtn.addEventListener("click", function() {
            if (!started) {
                console.log("Game started");
                started = true;
                startBtn.remove();
                levelUp();
            }
        });
    }
}

document.addEventListener("keydown", function(event) {
    if (event.code === "Space" && !started) {
        reset();
        document.querySelector(".start-btn").click();
    }
});
