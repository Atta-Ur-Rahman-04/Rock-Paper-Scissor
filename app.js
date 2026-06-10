// 1 ---> we will use variable which will start the score of the user and the bot and also we will track that konse vale element ko select or click kiya ja raha hai
// 2 ---> we will add event on the all choice btn and also get the id of that choice divs so that we track which one is clicked
// 3 ---> as we extract the user choice but the bot has also to make a choice so lets create it (play game) , ham comp sai random choice ko generate karenge aur pi compare hoga k user jiteega ya comp and os hesaab sai score update hoga
// aur ye sara kaam hamare liye play game vala fnx karega , every step we done was divided into fnx in programming language it is called  MODULAR WAY OF PROGRAMING (modular means ap har kaam k liye ek fnx banao jis sai hamre chote tokre ban jayenge jo reuseable components hote hai)
// 4 ---> rock paper scissors  ,, n mai sai hamara comp randomly kuch bhi generate karega , so ham apne choices ko array k ander store kar sakte hai  and all this thing will done in gencompChoice fnx
// 5 ---> now comparison step that who will win bot or you for that we can use if else condition in the play game
// 6 ---> on the basic of condition we will take some action like for draw we create a funxtion who will handle the draw condition etc
// 7 ---> let move to else conditon inthe play game there we will make a variable called userWin which will be true initilally and it will track that does user wining or not
// 8 ---> as our winner get decided by ifelse condition then we will show winner using the fnx and call this fnx after the if else conditon , and we will pass the userWin to that fnx
// 9 ---> now ye wining vale messege hame button per display karna hai and as we want to change the meseege which is paragraph so access it and then we will use it
// 10 ---> now we will update our score so let see , as our user win so score should get updated userscore ++ and also to access the user-score and comp-score from html to here and let update it

let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"]; // we use store this in our array to extract the radom string for the comp choice using the math.random
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx]; // hamri choice vahi hogi jo random index create hova hoga aur os number k base pi ham nai array sai choice li hogi osko ham s function sai return karenge
  // and isko ham send karenge playgame ko
};

const drawGame = () => {
  msg.innerText = "Game Draw! Play Again";
  // as the game was draw so we will change the text to game draw
  msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    // if userWin is = true then user will win
    userScore++;
    userScorePara.innerText = userScore;
    // we update the score
    msg.innerText = `YOU Win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `YOU Lost! ${compChoice} beats Your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  // now to generate computer choice
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      // comp ki choice to ab rock nahi ho sakti cause agar hoti to game draw ho jati , so comp may be generate scissor or paper so let handle this
      userWin = compChoice === "paper" ? false : true;
      //   this line means agar comp paper ko select kar diya so user to rock hai to computer will win and userwin=false and if not then user win cause rock will beat the scissors so userwin=true
    } else if (userChoice === "paper") {
      // now agar user nai paper ko select kiya so still comp has two choice and in the two choice it not be paper cause the game will be draw then.
      // rock , scissors
      userWin = compChoice === "scissors" ? false : true;
      //   if computer choice is = scissors then user loss so we set false else user win so true
    } else {
      // user nai scissors ki choice li hogi so , comp k pass two choice either rock or paper not scissor cause it will be draw
      userWin = compChoice === "rock" ? false : true;
      //   agar comp ki choice rock hogi then user will loss so false else comp will chose paper so userwin cause it has the scissors so true
    }
    showWinner(userWin, userChoice, compChoice);
    // we give userchoice and computerchoice to it cause we want to show that who is beated by whom?
  }
};

choices.forEach((choice) => {
  // s foreach sai inidiviual fnx hamaare paas ajyega aur pir ham os per event ko add kar denge
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice); // as we track that user nai kiya select kar diya so oske baad ham os user ki choice ko playgame mai paas kardenge take playgame ko pata ho k user na kiya chose kiya hai
  });
});

// overview ----->
// ham nai user aur comp k score ko track kiya aur pir game ko start kiya now apne choices ko access kiya aur event ko add kiya
// k jaisi kisi choice ko select kiya jaye then hamare paas os choice ki id ajaye aur pir ham game ko play karna start karde so hamre
// pass user choice to hai but comp k choice k hom nai generate kiya using a fnx and choices pass in the array so that the comp shold select
// we return the comp choice and then the comp choice came to the playgame choice where we have the user choice and the comp choice then
// Then it will be fight so we use the conditons and pick our winner looser and draw
// and then when the fight is over we will show our winner so we pass the winner userchoice and compchoie and then in the show winner we show that who wins
// and then we will update our score
