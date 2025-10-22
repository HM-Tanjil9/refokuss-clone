import React from 'react'
import Button from './Button.jsx'

function Navbar() {
  return (
    <div className='max-w-screen-xl py-6 mx-auto flex items-center justify-between border-b-2 border-zinc-700'>
        <div className="nav-left flex items-center">
          <img src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg" alt="Logo" srcset="" />
          <div className='links flex gap-16 ml-24'>
              {["Home", "Work", "Culture", "", "News"].map((elem, index) => (
                  elem.length === 0 ? (<span className='w-[2px] h-5 bg-zinc-700'></span>) : 
                    (<a key={index} href="#" className='text-sm font-regular flex items-center gap-1'>
                        {index === 1 && (<span style={{boxShadow: "0 0 .30em #00FF19"}} className='inline-block w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5'></span>)}
                        {elem}
                    </a>)
              ))}
          </div>
        </div>
        <Button/>
    </div>
  )
}

export default Navbar