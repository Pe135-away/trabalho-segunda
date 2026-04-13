const readlineSync = require('readline-sync');


let board = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

let currentPlayer = 'X';
let gameActive = true;


function displayBoard() {
  console.log('\nTabuleiro atual:');
  console.log(board);
  console.log(); 
}


function isValidMove(position) {
  
  if (position < 1 || position > 9) {
    return false;
  }
  
 
  const row = Math.floor((position - 1) / 3);
  const col = (position - 1) % 3;
  
 
  return board[row][col] !== 'X' && board[row][col] !== 'O';
}


function makeMove(position, player) {
  const row = Math.floor((position - 1) / 3);
  const col = (position - 1) % 3;
  board[row][col] = player;
}


function checkWin(player) {

  for (let i = 0; i < 3; i++) {
    if (board[i][0] === player && board[i][1] === player && board[i][2] === player) {
      return true;
    }
  }
  

  for (let i = 0; i < 3; i++) {
    if (board[0][i] === player && board[1][i] === player && board[2][i] === player) {
      return true;
    }
  }
  

  if (board[0][0] === player && board[1][1] === player && board[2][2] === player) {
    return true;
  }
  
  if (board[0][2] === player && board[1][1] === player && board[2][0] === player) {
    return true;
  }
  
  return false;
}


function isBoardFull() {
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i][j] !== 'X' && board[i][j] !== 'O') {
        return false;
      }
    }
  }
  return true;
}


function getAvailablePositions() {
  const available = [];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i][j] !== 'X' && board[i][j] !== 'O') {
        available.push(board[i][j]);
      }
    }
  }
  return available;
}

// Loop principal do jogo
console.log('=== JOGO DA VELHA ===');
console.log('Posições disponíveis: 1 a 9');
console.log(' 1 | 2 | 3 ');
console.log('---+---+---');
console.log(' 4 | 5 | 6 ');
console.log('---+---+---');
console.log(' 7 | 8 | 9 ');
console.log('\nJogador 1: X');
console.log('Jogador 2: O\n');

while (gameActive) {
  displayBoard();
  

  const available = getAvailablePositions();
  console.log(`Posições disponíveis: [${available.join(', ')}]`);
  

  let validMove = false;
  while (!validMove) {
    const position = readlineSync.questionInt(`Jogador 1 (X), informe a posição (1-9): `);
    
    if (isValidMove(position)) {
      makeMove(position, 'X');
      validMove = true;
      

      if (checkWin('X')) {
        displayBoard();
        console.log('🎉 PARABÉNS! Jogador 1 (X) venceu! 🎉');
        gameActive = false;
        break;
      }
      

      if (isBoardFull()) {
        displayBoard();
        console.log('😮 O jogo terminou em velha! 😮');
        gameActive = false;
        break;
      }
    } else {
      console.log('❌ Posição inválida! Escolha um número entre 1-9 que ainda não foi ocupado.');
    }
  }
  
  if (!gameActive) break;
  
  displayBoard();
  

  const availableAfterPlayer1 = getAvailablePositions();
  console.log(`Posições disponíveis: [${availableAfterPlayer1.join(', ')}]`);
  

  validMove = false;
  while (!validMove) {
    const position = readlineSync.questionInt(`Jogador 2 (O), informe a posição (1-9): `);
    
    if (isValidMove(position)) {
      makeMove(position, 'O');
      validMove = true;
      

      if (checkWin('O')) {
        displayBoard();
        console.log('🎉 PARABÉNS! Jogador 2 (O) venceu! 🎉');
        gameActive = false;
        break;
      }
      

      if (isBoardFull()) {
        displayBoard();
        console.log('😮 O jogo terminou em velha! 😮');
        gameActive = false;
        break;
      }
    } else {
      console.log('❌ Posição inválida! Escolha um número entre 1-9 que ainda não foi ocupado.');
    }
  }
}

console.log('\n=== FIM DO JOGO ===');