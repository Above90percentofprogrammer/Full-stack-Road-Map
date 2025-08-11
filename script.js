let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");

let turnO = true;
let gameOver = false;

let winingCond = [
    [0 , 1 , 2],
    [0 , 3 , 6],
    [0 , 4 , 8],
    [1 , 4 , 7],
    [2 , 5 , 8],
    [2 , 4 , 6],
    [3 , 4 ,5],
    [6 , 7 ,8],
];
const checkWinner = () => {
    for(pat of winingCond) {
        let a = boxes[pat[0]].innerText;
        let b = boxes[pat[1]].innerText;
        let c = boxes[pat[2]].innerText;
        if ( a != "" && a === b && b ==c) {
            console.log("Winner is" + a);
            console.log("game ended");
            alert(`${a} is the winner`);
            gameOver = true;
        }
        }
    }

boxes.forEach( (box) => {
    box.addEventListener("click" ,() => {
    if (gameOver || box.innerText != "") return;
        console.log("box was clicked");
    if(turnO == true) {
        box.innerText = "O";
        turnO = false;
    } else {
        box.innerText = "X";
        turnO = true
    }
        box.disabled = true;
        checkWinner()
    })
})
reset.addEventListener("click" , () => {
    boxes.forEach( (box) => {
        box.innerText ="";
        box.disabled = false;
    })
    turnO = true;
    gameOver = false;
})