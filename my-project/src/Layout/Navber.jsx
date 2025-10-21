import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { CiSearch } from "react-icons/ci";
import { ImLocation } from "react-icons/im";
import { RiAccountCircleFill } from "react-icons/ri";
import { FaRegHeart } from "react-icons/fa";
import { BsBagFill, BsThreeDots } from "react-icons/bs";
import { GiHamburgerMenu } from "react-icons/gi";

const Navber = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="w-full shadow-md bg-white sticky top-0 z-50">
            <div className="flex justify-between items-center px-4 py-3 md:px-8">

                {/* Left - Logo and Brand */}
                <div className="flex items-center gap-4">
                    <img
                        src="https://play-lh.googleusercontent.com/YVuZXLIPgfD-U5XsQJYclEFeP8JwDb_cTm9IFsGJt4j7b3Mav0q6qaa5S6jQ-oG8Ics"
                        alt="Logo"
                        className="w-14 h-14 md:w-20 md:h-20"
                    />
                    <div className="hidden md:flex gap-6 text-lg">
                        <h1>TAAGA</h1>
                        <h1>TAAGA MAN</h1>
                        <h1>HERSTORY</h1>
                        <h1>
                            <span className='font-bold'>Aarong</span><br />
                            <span className='text-xl font-bold'>earth</span>
                        </h1>
                    </div>
                </div>

                {/* Hamburger Menu for Mobile */}
                <div className="md:hidden">
                    <button onClick={() => setMenuOpen(!menuOpen)}>
                        <GiHamburgerMenu className="text-2xl" />
                    </button>
                </div>

                {/* Right - Icons and Search */}
                <ul className="hidden md:flex items-center gap-6 list-none">
                    <li className='flex items-center border-b w-48'>
                        <CiSearch />
                        <input
                            type="text"
                            placeholder='search items'
                            className='ml-2 outline-none w-full'
                        />
                    </li>
                    <li className='text-2xl'><ImLocation /></li>
                    <NavLink to="login">
                    
                    <li className='text-2xl'><RiAccountCircleFill /></li>

                    </NavLink>
                    <li className='text-2xl'><FaRegHeart /></li>
                    <li className='text-2xl'><BsBagFill /></li>
                    <li className='text-2xl'><BsThreeDots /></li>
                </ul>
            </div>

            {/* Navigation Links */}
            <div className={`md:flex justify-center gap-8 py-2 transition-all duration-300 ${menuOpen ? 'block' : 'hidden'}`}>
                <NavLink to="/" className="block py-1 px-2 text-center md:inline-block">Home</NavLink>
                <NavLink to="/about" className="block py-1 px-2 text-center md:inline-block">About</NavLink>
                <NavLink to="/autumnsale" className="block py-1 px-2 text-center md:inline-block">Autumn Sale</NavLink>
                <NavLink to="/jewellery" className="block py-1 px-2 text-center md:inline-block">Jewellery</NavLink>
                <NavLink to="/kids" className="block py-1 px-2 text-center md:inline-block">Kids</NavLink>
                <NavLink to="/man" className="block py-1 px-2 text-center md:inline-block">Man</NavLink>
                <NavLink to="/skinandhair" className="block py-1 px-2 text-center md:inline-block">Skin & Hair</NavLink>
                <NavLink to="/wedding" className="block py-1 px-2 text-center md:inline-block">Wedding</NavLink>
                <NavLink to="/woman" className="block py-1 px-2 text-center md:inline-block">Woman</NavLink>
            </div>
        </div>
    );
};

export default Navber;
