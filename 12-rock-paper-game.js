const scores =JSON.parse(localStorage.getItem('score')) || {
    wins : 0,
    losses : 0,
    tie : 0
  };
  
    /*if (!scores) {
        scores = { 
            wins : 0,
            losses : 0,
            tie : 0
        }
 } */

document.querySelector('.js-rock-button').addEventListener('click', () => { playGame('Rock')});

document.querySelector('.js-paper-button').addEventListener('click', () => { playGame('Paper')});

document.querySelector('.js-scissor-button').addEventListener('click', () => { playGame('Scissor')});

document.body.addEventListener('keydown', (event) => {

  if (event.key === 'r') {
    playGame('Rock');
  }
  else if (event.key === 'p') {
    playGame('Paper');
  }
  else if (event.key === 's') {
    playGame('Scissor');
  }
})

document.querySelector('.js-reset-button').addEventListener('click', () => {
  showConformation();
})


  function score () {
    const scoreElement = document.querySelector('.js-score');
    scoreElement.innerHTML = `Wins:${scores.wins},Losses:${scores.losses},Tie:${scores.tie}`;

  };
  score();

  function resultScore (playerMove,computermove) {
    const resultElement = document.querySelector('.js-result');
    resultElement.innerHTML = `You ${result}.`
    const moveElement = document.querySelector('.js-move');
    moveElement.innerHTML = `You 
      <img class="move-icon" src="images/${playerMove}-emoji.png">
      <img class="move-icon" src="images/${computermove}-emoji.png">
      Computer`;
}
  
  let result='';
  
  function PickComputerMove() {
    let random=Math.random()*10;
    random=Math.round(random);
    let computermove='';
      
    if (random>=0 && random<=3) {
        computermove='Rock';
      }
    else if (random>3 && random<=6) {
        computermove='Paper';
      }
    else if (random>6 && random<=10) {
        computermove='Scissor';
      }
    return computermove;
  }
   
  function playGame(playerMove) {
    let computermove = PickComputerMove();
   
    if (playerMove === 'Scissor') {
      if (computermove==='Rock') {
            result='Lose'
      }
      else if (computermove==='Paper') {
            result='Win'
      }  
      else if (computermove==='Scissor') {
            result='Tie'
      }
    }
    else if (playerMove === 'Rock') {
      if (computermove ==='Rock') {
          result='Tie'

      }
      else if (computermove==='Paper') {
          result='Lose'
      }
      else if (computermove==='Scissor') {
          result='Win'
      }
    }
    else if (playerMove === 'Paper') {
      if (computermove==='Rock') {
          result='Win'
      }
      else if (computermove==='Paper') {
          result='Tie'
      }
      else if(computermove==='Scissor'){
          result='Lose'
      }
    }
    if (result === 'Win') {
        scores.wins += 1;
    }
    else if (result === 'Lose') {
        scores.losses += 1;
    }
    else if (result === 'Tie') {
        scores.tie += 1;
    }
    score();
    resultScore(playerMove,computermove);

    localStorage.setItem('score',JSON.stringify(scores));
}
let autoPlayON = false;
let interaval;
function autoPlay() {
 
    if (!autoPlayON) {
        interaval = setInterval(() => {
            let playerMove = PickComputerMove();
            playGame(playerMove);
        },4000)
        autoPlayON = true;
    }
    else {
        clearInterval(interaval);
        autoPlayON =false;
    }
   
}
function showConformation () {
  document.querySelector('.js-show-conformation-button').innerHTML = `Are you rest the score 
  <button class="js-conformation-yes">Yes</button>
  <button class = "js-conformation-no">No</button> `


document.querySelector('.js-conformation-yes').addEventListener('click', () => {
  scores.wins = 0; scores.losses = 0; scores.tie = 0;
    // localStorage.removeItem('score');this line also works 
  localStorage.setItem('score',JSON.stringify(scores)); 
    hideConformation();

})

document.querySelector('.js-conformation-no').addEventListener('click', () => {
  hideConformation();
  score();
})}

function hideConformation () {
  document.querySelector('.js-show-conformation-button').innerHTML = '';
  score();
}