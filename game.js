let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#userScore");
const compScorePara = document.querySelector("#compScore");

const userScoreText=document.querySelector("#user-name");
const compScoreText=document.querySelector("#comp-name");

const getComChoice = () => {
       const options =["rock" , "paper" , "Scissors"];
       const randomidx =Math.floor(Math.random() * 3);
       return options[randomidx];
}

const drawGame=() =>{
    msg.innerText = "The game was draw,Play again.";

}

const showWinner = (userWin) => {
    if(userWin){
        msg.innerText = "You Win!";        
        userScore++;
        userScorePara.innerText = userScore;
    }else{
        msg.innerText = "You Lose.";
        compScore++;
        compScorePara.innerText = compScore;
    }
}

const playGame = (userChoice) => {
        //Generate computer choice -> modular
        const compChoice = getComChoice();

        if(userChoice === compChoice){
            //Draw Game
            drawGame();
        }else{
            let userWin =true;
            if(userChoice ==="rock"){
                //paper, scissors
                userWin = compChoice === "paper" ? false : true;
            }else if(userChoice ==="paper"){
                //rock,scissors
                userWin = compChoice ==="Scissors" ? false :true;
            }else{
                //rock,paper
                userWin=compChoice === "rock" ? false : true;
            }
            showWinner(userWin);
        }
}

choices.forEach((choice) => {
    choice.addEventListener("click",() => {
         const userChoice=choice.getAttribute("id");
         playGame(userChoice);
    });
});