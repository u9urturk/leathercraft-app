import { useState } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Scissors } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-amber-900/95 to-amber-950/95 backdrop-blur-md shadow-lg border-b border-amber-700/30">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="header" smooth={true} duration={500} className="flex items-center space-x-3 group">
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-700 to-amber-800 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <Scissors className="text-amber-50 w-6 h-6" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full animate-pulse"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-xl text-amber-50 group-hover:text-amber-200 transition-colors duration-300">
              HasimDeri
            </span>
            <span className="font-handwriting text-sm text-amber-200 -mt-1">
              el yapımı sanat
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-1">
          {[{
            to: 'header',
            label: 'Ana Sayfa',
          },
          {
            to: 'products',
            label: 'Koleksiyon',
          },
          {
            to: 'contact',
            label: 'Atölye',
          },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              smooth={true}
              duration={500}
              className="px-5 py-2.5 text-amber-100 hover:text-amber-50 font-medium transition-all duration-300 relative group rounded-lg hover:bg-amber-800/30"
            >
              {item.label}
              <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 group-hover:w-4/5 group-hover:left-2.5 transition-all duration-300 rounded-full"></span>
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-amber-50 px-5 py-2.5 rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
          >
            Özel Sipariş
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-amber-100 hover:text-amber-50 transition-colors duration-300 rounded-lg hover:bg-amber-800/30"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${
        isOpen 
          ? 'max-h-96 opacity-100' 
          : 'max-h-0 opacity-0 overflow-hidden'
      }`}>
        <div className="bg-gradient-to-b from-amber-800/80 to-amber-900/90 backdrop-blur-sm mx-4 mb-4 rounded-xl shadow-lg border border-amber-700/30">
          <nav className="flex flex-col p-4 space-y-1">
            {[{
              to: 'header',
              label: 'Ana Sayfa',
            },
            {
              to: 'products',
              label: 'Koleksiyon',
            },
            {
              to: 'contact',
              label: 'Atölye',
            },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                smooth={true}
                duration={500}
                className="px-4 py-3 text-amber-100 hover:text-amber-50 font-medium transition-all duration-300 rounded-lg hover:bg-amber-800/30 relative group"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
                <span className="absolute right-4 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Link>
            ))}
            <div className="pt-3 mt-3 border-t border-amber-700/30">
              <Link
                to="contact"
                smooth={true}
                duration={500}
                className="block w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-amber-50 text-center px-4 py-3 rounded-lg font-medium transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                Özel Sipariş
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}