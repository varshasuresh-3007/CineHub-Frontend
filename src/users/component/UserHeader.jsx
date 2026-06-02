import React, { useState } from 'react';
import logo from '../../assets/main-icon.png';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

const UserHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/login');
  };

  // 🔹 MENU CONFIG (name + route)
  const menuItems = [
    { name: 'Home', path: '/userhome' },
    { name: 'Creators', path: '/creators' },
    { name: 'Contents', path: '/allworks' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <div className="bg-[#1B1F3B]">
        <div className="flex items-center justify-between h-20 px-4 md:px-8 lg:px-10 no-underline">

          {/* LOGO */}
          <div className="flex items-center gap-2">
            <img src={logo} alt="CineHub Logo" className="w-9 h-9 md:w-10 md:h-10" />
            <p className="text-white text-xl md:text-2xl font-semibold">
              CineHub
            </p>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex gap-3 no-underline">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="rounded-2xl font-semibold text-white bg-[#1B1F3B] no-underline
                shadow-[inset_0_-3px_12px_rgba(212,175,55,0.4)]
                transition-all duration-300 ease-out
                hover:bg-[#D4AF37] hover:text-[#1B1F3B]
                hover:shadow-[0_0_20px_rgba(212,175,55,0.7),inset_0_-4px_20px_rgba(27,31,59,0.6)]
                hover:scale-105 px-5 py-2 text-center"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-2 md:gap-3 lg:gap-4">

            <button
              onClick={handleLogout}
              className="text-white bg-[#D4AF37]
              border-2 border-[#D4AF37] hover:bg-transparent hover:text-[#D4AF37]
              transition-colors duration-300 px-4 py-1 rounded-2xl"
            >
              Log Out
            </button>

            <Link to="/profile">
              <img
                src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg"
                alt="User"
                className="w-9 h-9 md:w-11 md:h-11 lg:w-[60px] lg:h-[60px] rounded-full"
              />
            </Link>

            {/* MOBILE MENU ICON */}
            <div
              className="lg:hidden text-white text-2xl cursor-pointer ml-1"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="lg:hidden bg-[#1B1F3B] px-4 py-5 flex flex-col gap-4">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl font-semibold text-white bg-[#1B1F3B]
                shadow-[inset_0_-3px_12px_rgba(212,175,55,0.4)]
                transition-all duration-300 ease-out
                hover:bg-[#D4AF37] hover:text-[#1B1F3B]
                hover:shadow-[0_0_20px_rgba(212,175,55,0.7)]
                hover:scale-105 px-5 py-2"
              >
                {item.name}
              </Link>
            ))}

           

            <button
              onClick={handleLogout}
              className="w-full text-white bg-[#D4AF37]
              border-2 border-[#D4AF37] hover:bg-transparent hover:text-[#D4AF37]
              transition-colors duration-300 py-2 rounded-2xl"
            >
              Log Out
            </button>
          </div>
        )}
      </div>

      {/* GOLD DIVIDER */}
      <div className="h-1 bg-[#D4AF37]" />
    </>
  );
};

export default UserHeader;
