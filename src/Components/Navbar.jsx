import React from 'react'

const Navbar = () => {
  return (
    <nav className='  bg-slate-800 w-full h-14 flex items-center justify-around'>
      <div className="  font-bold text-xl text-white">
        <span className='text-green-600'> &lt;</span>
        Pass 
        <span className='text-green-500'>OP</span>
        <span className='text-green-600'> /&gt;</span></div>
      <ul className='  hidden md:flex  gap-12 text-white'>
        <li className='hover:cursor-pointer hover:font-bold  hover:transition duration-300 ease-in-out'><a href="/"></a>Home</li>
        <li className='hover:cursor-pointer hover:font-bold  hover:transition duration-300 ease-in-out'><a href="/"></a>About</li>
        <li className='hover:cursor-pointer hover:font-bold  hover:transition duration-300 ease-in-out'><a href="/">Contact</a></li>
      </ul>

    </nav>

  )
}

export default Navbar
