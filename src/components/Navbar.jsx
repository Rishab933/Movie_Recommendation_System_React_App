import React, { useState } from 'react' // Import useState
import { Link } from 'react-router-dom'
import logo from '../assets/icons/android-chrome-192x192.png'
import { Menu, X } from 'lucide-react'; // Added X for the close icon

const Navbar = () => {
  // State to track if mobile menu is open
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className='relative'> {/* Added relative and background */}
      <div className='flex justify-between px-5 py-5 items-center'>
        
        <Link to='/popular' onClick={() => setIsOpen(false)}>
          <div className='flex gap-5 items-center'>
            <img src={logo} alt="Logo" className='w-10 h-10 object-contain rounded-lg' />
            <h1 className='md:text-xl text-[#ffe400] font-montserrat font-bold uppercase tracking-wider'>
              MovieManiac
            </h1>
          </div>
        </Link>

        {/* MOBILE BUTTON: Toggles state */}
        <div className='lg:hidden'>
          <button onClick={toggleMenu} className='text-white p-2 hover:bg-gray-800 focus:outline-none rounded-xl'>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* DESKTOP LINKS */}
        <div className='hidden lg:flex gap-8 items-center text-lg font-medium text-white'>
          <Link to='/popular' className='hover:text-[#ffe400] transition-colors'>Popular 🔥</Link>
          <Link to='/toprated' className='hover:text-[#ffe400] transition-colors'>Top Rated 🌟</Link>
          <Link to='/upcoming' className='hover:text-[#ffe400] transition-colors'>Upcoming 🥳</Link>
          <Link to='/viewed' className='hover:text-[#ffe400] transition-colors'>Viewed 👁️</Link>
          <Link to='/recommended' className='hover:text-[#ffe400] transition-colors'>For You ✨</Link>
        </div>
      </div>

      {/* MOBILE DROPDOWN: Only shows when isOpen is true */}
      {isOpen && (
        <div className='lg:hidden absolute top-full left-0 w-full bg-zinc-900 border-t border-gray-800 z-50 flex flex-col p-5 gap-4 text-white text-xl animate-in fade-in slide-in-from-top-5'>
          <Link to='/popular' onClick={toggleMenu} className='hover:text-[#ffe400]'>Popular 🔥</Link>
          <Link to='/toprated' onClick={toggleMenu} className='hover:text-[#ffe400]'>Top Rated 🌟</Link>
          <Link to='/upcoming' onClick={toggleMenu} className='hover:text-[#ffe400]'>Upcoming 🥳</Link>
          <Link to='/viewed' onClick={toggleMenu} className='hover:text-[#ffe400]'>Viewed 👁️</Link>
          <Link to='/recommended' onClick={toggleMenu} className='hover:text-[#ffe400]'>For You ✨</Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar