import React from 'react'
import Square from './square'

const GameBoard = ({ board, handelClick }) => {
  return (
    <div className='grid grid-cols-3 gap-2'>
      {board.map((val, i) => (
        <Square key={i} value={val} onClick={() => handelClick(i)} />
      ))}
    </div>
  )
}

export default GameBoard
