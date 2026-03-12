let buttons = document.querySelectorAll('.main_box button');
let turn = true;

let game = document.querySelector('.game');
let player1, player2;
let winner;

let winnername = document.querySelector('.winnername');

let winningPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
]

game.addEventListener('click', () => {
    if (game.innerText == "Start Game") {
        player1 = prompt("Enter the name of first player 'X' ");
        player2 = prompt("Enter the name of Second player 'O' ");
        game.innerText = "New Game";
        resetGame();
        gamestart();
    }

    else {
        resetGame();
        winnername.innerText = '';
        game.innerText = "Start Game";
    }
});

function gamestart() {
    buttons.forEach(function (btn) {
        btn.removeEventListener('click',handlegame);
        btn.addEventListener('click', handlegame);
});
}

function handlegame(event){
    const btn = event.target;
    if (turn == true) {
        btn.innerHTML = 'x';
        turn = false;
    }
    else {
        btn.innerHTML = 'o';
        turn = true;
    }
    btn.disabled = true;
    checkWinner();
    if(isDraw()){
        winnername.innerText=`The game draw between the ${player1} and ${player2}`
    }
}

function checkWinner() {
    for (let pattern of winningPatterns) {
        let position1val = buttons[pattern[0]].innerText;
        let position2val = buttons[pattern[1]].innerText;
        let position3val = buttons[pattern[2]].innerText;

        if (position1val != "" && position2val != "" && position3val != "") {
            if (position1val == position2val && position2val == position3val) {
                winner = position1val;
                if (winner == 'x') {
                    winnername.innerText = `${player1} wins the game`;
                }
                else {
                    winnername.innerText = `${player2} wins the game`;
                }
                buttonDisabled();
            }
        }
    }
}

function buttonDisabled() {
    for (let btn of buttons) {
        btn.disabled = true;
    }
}

function resetGame() {
    buttons.forEach(btn => {
        btn.disabled = false;
        btn.innerText = "";
        btn.removeEventListener('click', handlegame);
    });
    winner = null;
    turn = true; 
}

function isDraw() {
    return [...buttons].every(btn => btn.disabled) && !winner;
}