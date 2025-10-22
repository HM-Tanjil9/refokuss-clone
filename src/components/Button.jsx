import React from 'react'
import { IoIosReturnRight } from "react-icons/io";

function Button() {
  return (
    <div className='min-w-36 px-3 bg-zinc-100 text-black rounded-full py-2 text-sm font-medium hover:scale-105 hover: transition-all duration-300 flex items-center justify-between cursor-pointer'>
        <span>Get Started</span>
        <IoIosReturnRight className='ml-2'/>
    </div>
  )
}

export default Button;