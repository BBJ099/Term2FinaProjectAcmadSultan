let shotsTaken = 0;
let basketsScored = 0;
const totalShots = 5;

const shotCountElement = document.getElementById('shot-count');
const scoreElement = document.getElementById('game-score');
const gameTitleElement = document.getElementById('game-title');
const gameFeedbackElement = document.getElementById('game-feedback');
const shootButton = document.getElementById('shoot-button');
const resetButton = document.getElementById('reset-game');

shootButton.addEventListener('click', () => {
  if (shotsTaken >= totalShots) return;

  shotsTaken += 1;
  const scored = Math.random() < 0.6;
  if (scored) basketsScored += 1;

  shotCountElement.textContent = `Shots: ${shotsTaken} of ${totalShots}`;
  scoreElement.textContent = basketsScored;
  gameFeedbackElement.textContent = scored ? 'Swish! Nice shot!' : 'Missed it! Take a breath for the next shot.';

  if (shotsTaken === totalShots) {
    gameTitleElement.textContent = 'Challenge complete!';
    gameFeedbackElement.textContent = `You scored ${basketsScored} out of ${totalShots}. ${basketsScored >= 3 ? 'Great shooting!' : 'Keep practicing!'}`;
    shootButton.hidden = true;
    resetButton.hidden = false;
  }
});

resetButton.addEventListener('click', () => {
  shotsTaken = 0;
  basketsScored = 0;
  shotCountElement.textContent = `Shots: 0 of ${totalShots}`;
  scoreElement.textContent = '0';
  gameTitleElement.textContent = 'Ready to shoot?';
  gameFeedbackElement.textContent = 'Aim for the hoop and take your first shot!';
  shootButton.hidden = false;
  resetButton.hidden = true;
});

document.getElementById('year').textContent = new Date().getFullYear();
