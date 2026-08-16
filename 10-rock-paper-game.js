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