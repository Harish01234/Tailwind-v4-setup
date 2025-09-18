'use client'
import React, { useState } from 'react'

function homepage() {
const [mode, setMode] = useState("dark");

const changeMode = () => {
  // Check if dark mode is already applied
  if (document.body.classList.contains("dark")) {
    // If dark mode is active, remove it and set mode to 'light'
    document.body.classList.remove("dark");
    setMode("light");
  } else {
    // If dark mode is not active, add it and set mode to 'dark'
    document.body.classList.add("dark");
    setMode("dark");
  }
};

  return (
    <div className='w-full h-screen  bg-yellow-100 text-black dark:bg-black dark:text-yellow-100 flex flex-col sm:flex-row gap-2'>
      <h1>boxes</h1>
      <h2>let see dark mode</h2>
 <button
    onClick={changeMode}
    className="relative inline-flex items-center cursor-pointer w-12 h-6 bg-gray-200 rounded-full transition-colors duration-300"
  >
    <span
      className={`${
        mode === "dark" ? "translate-x-6" : "translate-x-0"
      } inline-block w-6 h-6 bg-white rounded-full transition-transform duration-300 transform`}
    ></span>
  </button>      <div className='w-16 h-16 bg-black  text-yellow-100 dark:bg-yellow-100 dark:text-black'>1</div>
       <div className='w-16 h-16 text-yellow-100 bg-black dark:bg-yellow-100 dark:text-black'>1</div>
        <div className='w-16 h-16 bg-black  text-yellow-100 dark:bg-yellow-100 dark:text-black'>1</div>
         <div className='w-16 h-16 bg-black  text-yellow-100 dark:bg-yellow-100 dark:text-black'>1</div>
          <div className='w-16 h-16 bg-black  text-yellow-100 dark:bg-yellow-100 dark:text-black'>1</div>
           <div className='w-16 h-16 bg-black  text-yellow-100 dark:bg-yellow-100 dark:text-black'>1</div>
            <div className='w-16 h-16 bg-black  text-yellow-100 dark:bg-yellow-100 dark:text-black'>1</div>
     
    </div>
  )
}

export default homepage