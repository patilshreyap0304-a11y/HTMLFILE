import React, { useState,useEffect } from "react";
import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi2";
import { IoSearchSharp } from "react-icons/io5";
import { TbMenu2 } from "react-icons/tb";

const Navbar = () => {

  // Menu state
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setScrolled] = useState(false);

    const toggleMenu = () => {

      setShowMenu = () =>{

      }
    }

    useEffect(()=>{

      const handleScroll = ()=> {

        setIsScrolled(window.scrollY > 10)
      }

      window.addEventListener('scroll',handleScroll)
      return ()=> window.removeEventListener('scroll', handleScroll)
  
  
    }, [])

  return (
    <header className={`bg-pink-300 fixed top-0 left-0 right-0 z-50 ${isScrolled ? ' drop-shadow-[0_4px_25px_rgba(0,0,0,.9]' : ''}`}>

      <nav className="max-w-[1400px] mx-auto px-6 h-[14vh] flex justify-between items-center">

        {/* Logo */}
        <a href="/" className="text-3xl font-bold text-white">
          Gr<span className="text-yellow-300">O</span>cify
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">

          <li>
            <a
              href="#"
              className="font-semibold text-orange-500"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold text-zinc-900 hover:text-orange-500"
            >
              About Us
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold text-zinc-800 hover:text-orange-500"
            >
              Process
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold text-zinc-800 hover:text-orange-500"
            >
              Contact Us
            </a>
          </li>

        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-5">

          {/* Search Box */}
          <div className="hidden md:flex items-center bg-white rounded-md overflow-hidden">

            <input
              type="text"
              placeholder="Search..."
              className="px-3 py-2 outline-none"
            />

            <button className="bg-gradient-to-b from-red-600 to-orange-500 text-white w-10 h-10 flex justify-center items-center">
              <IoSearchSharp />
            </button>

          </div>

          {/* Wishlist */}
          <a href="#" className="text-2xl text-zinc-800">
            <GoHeartFill />
          </a>

          {/* Cart */}
          <a href="#" className="text-2xl text-zinc-800">
            <HiShoppingBag />
          </a>

          {/* Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-3xl text-zinc-800"
          >
            <TbMenu2 />
          </button>

        </div>
      </nav>

      {/* Mobile Menu */}
      {
        menuOpen && (
          <div className="bg-white shadow-lg">

            <ul className="flex flex-col items-center gap-6 py-6">

              <li>
                <a
                  href="#"
                  className="font-semibold text-orange-500"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="font-semibold text-zinc-800 hover:text-orange-500"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="font-semibold text-zinc-800 hover:text-orange-500"
                >
                  Process
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="font-semibold text-zinc-800 hover:text-orange-500"
                >
                  Contact Us
                </a>
              </li>

            </ul>

          </div>
        )
      }

    </header>
  );
};

export default Navbar;