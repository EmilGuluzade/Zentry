import React from 'react'

const Button = ({ id, title, lefticon, rightIcon, containerClass }) => {
  return (
    <div >
     <button id={id} className={`group relative z-10 w-fit cursor-pointer overflow-hidden rounded-full bg-violet-50 px-7 py-3 text-black ${containerClass}`}>{lefticon}


     <span className='relative inline-flex overflow-hidden font-general text-xs text-uppercase'>

<div>{title}</div>

     </span>
{rightIcon}
     </button> 
    </div>
  )
}

export default Button
