import React from 'react'
import { motion } from 'framer-motion'

const Square = ({ value, onClick }) => {
  return (
    <motion.button
      className='w-20 h-20 bg-gray-800 text-white text-4xl font-bold'
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
    >
      {value}
    </motion.button>
  )
}

export default Square
