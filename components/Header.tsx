
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MenuIcon } from './icons/MenuIcon';
import { CloseIcon } from './icons/CloseIcon';

const NavLinks = ({ isMobile, closeMobileMenu }: { isMobile: boolean; closeMobileMenu?: () => void; }) => {
  const linkClass = "py-2 px-4 rounded-md text-lg hover:bg-vc-teal hover:text-white transition-colors duration-300";
  const activeLinkClass = "bg-vc-teal text-white";

  return (
    <>
      <NavLink to="/" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`} onClick={closeMobileMenu}>Home</NavLink>
      <NavLink to="/about" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`} onClick={closeMobileMenu}>About</NavLink>
      <NavLink to="/services" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`} onClick={closeMobileMenu}>Services</NavLink>
      <NavLink to="/volunteering" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`} onClick={closeMobileMenu}>Volunteering</NavLink>
      <NavLink to="/testimonials" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`} onClick={closeMobileMenu}>Testimonials</NavLink>
      <NavLink to="/contact" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`} onClick={closeMobileMenu}>Contact</NavLink>
      <NavLink to="/profile" className="ml-0 lg:ml-4 mt-4 lg:mt-0 py-2 px-6 bg-white text-vc-teal border-2 border-vc-teal rounded-full hover:bg-vc-teal hover:text-white transition-all duration-300 font-semibold" onClick={closeMobileMenu}>
        Login
      </NavLink>
    </>
  );
};


const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="text-3xl font-bold text-vc-dark-green">
                    Voice<span className="text-vc-teal">City</span>
                </Link>
                <nav className="hidden lg:flex items-center space-x-2">
                    <NavLinks isMobile={false} />
                </nav>
                <div className="lg:hidden">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
                        {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                </div>
            </div>
            {isMenuOpen && (
                <div className="lg:hidden bg-white absolute w-full left-0 shadow-xl">
                    <nav className="flex flex-col items-center p-6 space-y-4">
                        <NavLinks isMobile={true} closeMobileMenu={() => setIsMenuOpen(false)} />
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
