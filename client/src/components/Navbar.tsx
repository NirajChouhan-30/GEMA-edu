import React from 'react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  showLinks?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ showLinks = true }) => {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm h-20 transition-all duration-300">
      <div className="flex justify-between items-center px-base md:px-section-padding-desktop max-w-container-max-width mx-auto h-full">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: '"FILL" 1' }}>smart_toy</span>
          <span className="font-headline-md text-headline-md font-black tracking-tighter text-primary">ROBO-CAMP</span>
        </div>
        {showLinks && (
          <nav className="hidden md:flex items-center gap-gutter">
            <a className="text-on-surface-variant font-medium hover:text-secondary transition-colors duration-300" href="#curriculum">Curriculum</a>
            <a className="text-on-surface-variant font-medium hover:text-secondary transition-colors duration-300" href="#outcomes">Outcomes</a>
            <a className="text-on-surface-variant font-medium hover:text-secondary transition-colors duration-300" href="#faq">FAQ</a>
            <Link className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-bold btn-shadow active:scale-95 transform transition-all hover:bg-primary-container" to="/register">Enroll Now</Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
