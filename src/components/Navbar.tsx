'use client';

import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi'; 

interface NavbarProps {
  onLinkClick: (cardName: string) => void;
}

const Navbar = ({ onLinkClick }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMobileLinkClick = (cardName: string) => {
    onLinkClick(cardName);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#0A0A0A]/80 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <a href="/" className="text-xl sm:text-2xl font-bold text-gray-100 hover:text-white transition-colors">
            EncurtaAí
          </a>

          <nav className="hidden sm:flex">
            <ul className="flex items-center space-x-6 text-sm text-gray-400">
              <li>
                <button onClick={() => onLinkClick('about')} className="hover:text-white transition-colors">
                  Sobre
                </button>
              </li>
              <li>
                <button onClick={() => onLinkClick('contact')} className="hover:text-white transition-colors">
                  Contato
                </button>
              </li>
              <li>
                <button onClick={() => onLinkClick('coffee')} className="hover:text-white transition-colors">
                  Me pague um café ☕
                </button>
              </li>
            </ul>
          </nav>
          
          <div className="sm:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Abrir menu"
              className="p-2 rounded-md text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
            >
              <FiMenu size={24} />
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#0A0A0A] flex flex-col sm:hidden animate-fade-in">
          <div className="flex items-center justify-between h-16 border-b border-gray-800 px-4">
            <span className="text-xl font-bold text-gray-100">Menu</span>
            <button
              onClick={() => setIsMenuOpen(false)}
              aria-label="Fechar menu"
              className="p-2 rounded-md text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
            >
              <FiX size={24} />
            </button>
          </div>
          
          <nav className="flex flex-col items-center justify-center flex-grow">
            <ul className="flex flex-col space-y-8 text-2xl text-gray-300">
              <li>
                <button onClick={() => handleMobileLinkClick('about')} className="hover:text-white transition-colors">
                  Sobre
                </button>
              </li>
              <li>
                <button onClick={() => handleMobileLinkClick('contact')} className="hover:text-white transition-colors">
                  Contato
                </button>
              </li>
              <li>
                <button onClick={() => handleMobileLinkClick('coffee')} className="hover:text-white transition-colors">
                  Me pague um café
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </>
  );
};

export default Navbar;