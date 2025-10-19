import React, { useEffect, useState } from 'react'
import ScoreBoard from './components/scoreBoard';
import GameBoard from './components/gameBoard';
import { getAIMoverFromOpenRouter } from './utils/aiOpenrouter';

const App = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [score, setScore] = useState({ X: 0, O: 0 });

  const checkWinner = (board) => {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
    for (let [a,b,c] of lines){
      if(board[a] && board[a] === board[b] && board[a] === board[c]){
        return board[a];
      }
    }
    return null;
  }

  const handelClick = (i) => {
    if(!isPlayerTurn || board[i] || winner) return;

    const newBoard = [...board];
    newBoard[i] = "X";
    setBoard(newBoard);
    setIsPlayerTurn(false);
  }

  useEffect(() => {
    const currentWinner = checkWinner(board);
    if(currentWinner){
      setWinner(currentWinner);
      setScore(prev => ({...prev, [currentWinner]: prev[currentWinner] + 1}));
      return;
    }

    if(!board.includes(null)) {
      setWinner('Draw');
      return;
    }

    if(!isPlayerTurn && !winner){
      const aiTurn = async () => {
        const move = await getAIMoverFromOpenRouter(board);
        if(move !== undefined && board[move] === null){
          const newBoard = [...board];
          newBoard[move] = "O";
          setBoard(newBoard);
          setIsPlayerTurn(true);
        }
      }

      const timeout = setTimeout(aiTurn, 600);
      return () => clearTimeout(timeout);
    }
  }, [board, isPlayerTurn, winner])

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsPlayerTurn(true);
  }

  return (
    <div className='min-h-screen bg-[#0F172A] text-white flex flex-col items-center justify-center'>
       <h1 className='text-3xl font-bold mb-4'>Tic Tac Toe 🤖</h1>
       <ScoreBoard score={score}/>
       <GameBoard board={board} handelClick={handelClick}/>
       {winner && (
         <div className='mt-4 text-xl'>
           {winner === 'Draw' ? "It's a Draw!" : `${winner} Wins!`}
           <button 
             className='ml-4 px-4 py-2 bg-blue-600 rounded'
             onClick={resetGame}
           >Play Again</button>
         </div>
       )}
    </div>
  )
}

export default App
