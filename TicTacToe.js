{
let turn = 'O';
let total_turn = 0;
let winner = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [2,4,6],[0,4,8]
];
let Board_Array = new Array(9).fill("E");
function CheckWinner(){
    for(let [index0,index1,index2] of winner){
        if(Board_Array[index0]!="E" && Board_Array[index0]==Board_Array[index1] && Board_Array[index1]==Board_Array[index2]){
            return 1;
        }
    }
}
const board = document.querySelector('.board');
const Printer = (event) => {
    const element = event.target;
    if(Board_Array[element.id]==="E") {
    total_turn++;
    if(turn=='O'){
        element.innerHTML = "O";
        Board_Array[element.id] = "O";
        if(CheckWinner()){
            document.getElementById('winningMessage').innerHTML = "Winner is O";
            board.removeEventListener('click',Printer);
            return;
        }
        turn = "X";
    }
    else{
        element.innerHTML = "X";
        Board_Array[element.id] = "X";
        if(CheckWinner()){
            document.getElementById('winningMessage').innerHTML = "Winner is X";
            board.removeEventListener('click',Printer);
            return;
        }
        turn = "O";
    }
    if(total_turn==9){
        document.getElementById('winningMessage').innerHTML = "Match Is Draw";
    }
}
}
board.addEventListener('click',Printer);
const Restart = document.getElementById("restartButton");
Restart.addEventListener('click',()=>{
    const cell = document.getElementsByClassName('cell');

    Array.from(cell).forEach((value)=>{
        value.innerHTML = "";
    })
    turn = "O";
    total_turn = 0 ;
    Board_Array = new Array(9).fill("E");
    document.getElementById('winningMessage').innerHTML = "";
    board.addEventListener('click',Printer);
})
}
