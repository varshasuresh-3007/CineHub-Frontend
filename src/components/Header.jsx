import React, { useState } from 'react';
import logo from '../assets/main-icon.png';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-[#1B1F3B]">
        <div className="flex items-center justify-between h-20 px-4 md:px-10">
          
          {/* Logo */}
          <div className="flex gap-2 items-center">
            <img src={logo} alt="CineHub Logo" className="w-10 h-10" />
            <p className="text-white text-2xl font-semibold pt-1">CineHub</p>
          </div>

          {/* Large Screen Menu */}
          <div className="hidden lg:flex gap-3">
            <p className="menu-item rounded-2xl font-semibold text-white bg-[#1B1F3B] shadow-[inset_0_-3px_12px_rgba(212,175,55,0.4)]
                transition-all duration-300 ease-out hover:bg-[#D4AF37] hover:text-[#1B1F3B]
                hover:shadow-[0_0_20px_rgba(212,175,55,0.7),inset_0_-4px_20px_rgba(27,31,59,0.6)]
                hover:scale-105 px-5 py-2 cursor-pointer text-center">Home</p>
            <p className="menu-item rounded-2xl font-semibold text-white bg-[#1B1F3B] shadow-[inset_0_-3px_12px_rgba(212,175,55,0.4)]
                transition-all duration-300 ease-out hover:bg-[#D4AF37] hover:text-[#1B1F3B]
                hover:shadow-[0_0_20px_rgba(212,175,55,0.7),inset_0_-4px_20px_rgba(27,31,59,0.6)]
                hover:scale-105 px-5 py-2 cursor-pointer">Creators</p>
            <p className="menu-item rounded-2xl font-semibold text-white bg-[#1B1F3B] shadow-[inset_0_-3px_12px_rgba(212,175,55,0.4)]
                transition-all duration-300 ease-out hover:bg-[#D4AF37] hover:text-[#1B1F3B]
                hover:shadow-[0_0_20px_rgba(212,175,55,0.7),inset_0_-4px_20px_rgba(27,31,59,0.6)]
                hover:scale-105 px-5 py-2 cursor-pointer">Contents</p>
            <p className="menu-item rounded-2xl font-semibold text-white bg-[#1B1F3B] shadow-[inset_0_-3px_12px_rgba(212,175,55,0.4)]
                transition-all duration-300 ease-out hover:bg-[#D4AF37] hover:text-[#1B1F3B]
                hover:shadow-[0_0_20px_rgba(212,175,55,0.7),inset_0_-4px_20px_rgba(27,31,59,0.6)]
                hover:scale-105 px-5 py-2 cursor-pointer">About</p>
          </div>

          {/* Auth Buttons */}
          <div className="flex gap-4 items-center">
            {/* Register hidden on md */}
            {/* Visible on small, hidden on md, visible on lg */}
            <Link to={'/register'}><p className="text-white text-[20px] cursor-pointer hidden sm:block md:hidden lg:block">Register</p></Link>


            <Link to={'/login'}><button className="text-white text-[20px] bg-[#D4AF37] border-2 border-[#D4AF37] hover:bg-transparent hover:text-[#D4AF37] transition-colors duration-300 px-4 py-1 rounded-2xl">Login</button></Link>

            {/* Mobile/Medium Menu Toggle */}
            <div className="lg:hidden text-white text-2xl cursor-pointer ml-2" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FaTimes /> : <FaBars />}
            </div>
          </div>
        </div>

        {/* Mobile / Medium Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-[#1B1F3B] px-4 py-5 flex flex-col gap-4">
            <p className=" menu-item rounded-2xl font-semibold text-white bg-[#1B1F3B] shadow-[inset_0_-3px_12px_rgba(212,175,55,0.4)]
                transition-all duration-300 ease-out hover:bg-[#D4AF37] hover:text-[#1B1F3B]
                hover:shadow-[0_0_20px_rgba(212,175,55,0.7),inset_0_-4px_20px_rgba(27,31,59,0.6)]
                hover:scale-105 px-5 py-2 cursor-pointer">Home</p>
            <p className="menu-item rounded-2xl font-semibold text-white bg-[#1B1F3B] shadow-[inset_0_-3px_12px_rgba(212,175,55,0.4)]
                transition-all duration-300 ease-out hover:bg-[#D4AF37] hover:text-[#1B1F3B]
                hover:shadow-[0_0_20px_rgba(212,175,55,0.7),inset_0_-4px_20px_rgba(27,31,59,0.6)]
                hover:scale-105 px-5 py-2 cursor-pointer">Creators</p>
            <p className="menu-item rounded-2xl font-semibold text-white bg-[#1B1F3B] shadow-[inset_0_-3px_12px_rgba(212,175,55,0.4)]
                transition-all duration-300 ease-out hover:bg-[#D4AF37] hover:text-[#1B1F3B]
                hover:shadow-[0_0_20px_rgba(212,175,55,0.7),inset_0_-4px_20px_rgba(27,31,59,0.6)]
                hover:scale-105 px-5 py-2 cursor-pointer">Contents</p>
            <p className="menu-item rounded-2xl font-semibold text-white bg-[#1B1F3B] shadow-[inset_0_-3px_12px_rgba(212,175,55,0.4)]
                transition-all duration-300 ease-out hover:bg-[#D4AF37] hover:text-[#1B1F3B]
                hover:shadow-[0_0_20px_rgba(212,175,55,0.7),inset_0_-4px_20px_rgba(27,31,59,0.6)]
                hover:scale-105 px-5 py-2 cursor-pointer">About</p>
          </div>
        )}
      </div>

      {/* Bottom Strip */}
      <div className="h-1 bg-[#D4AF37]"></div>
    </>
  );
};

export default Header;
