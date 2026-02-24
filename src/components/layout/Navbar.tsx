import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Terminal as TerminalIcon } from 'lucide-react';
import { NAV_ITEMS } from '../../constants';
import { Container } from '../ui/Container';
import { Modal } from '../ui/Modal';
import Terminal from '../features/Terminal';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const location = useLocation();

  return (
    <>
      <nav className="fixed w-full z-50 bg-space-900/80 backdrop-blur-md border-b border-white/10">
        <Container>
          <div className="flex items-center justify-center h-20 relative">
            {/* Grouped Logo and Nav Items */}
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center space-x-3 text-white hover:text-space-accent transition-all group">
                <img src="/hspicon.png" alt="HSP Logo" className="h-6 w-6 group-hover:rotate-12 transition-transform duration-500" />
                <span className="font-logo font-black text-xl tracking-tighter uppercase">HSP</span>
              </Link>

              <div className="hidden md:flex items-center">
                <div className="h-6 w-px bg-white/10 mx-4"></div>
                <div className="flex items-center space-x-1">
                  {NAV_ITEMS.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`px-5 py-3 rounded-lg text-lg font-bold transition-all duration-300 flex items-center gap-2 group ${
                        location.pathname === item.path
                          ? 'text-space-accent bg-space-accent/10'
                          : 'text-gray-500 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span className="font-display uppercase tracking-widest">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="absolute right-0 flex items-center gap-4">
              <button
                onClick={() => setShowTerminal(true)}
                className="hidden md:flex p-2 text-gray-500 hover:text-space-accent transition-colors"
                title="Open Terminal"
              >
                <TerminalIcon className="w-5 h-5" />
              </button>

              {/* Mobile Menu Button */}
              <div className="flex items-center md:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  type="button"
                  className="inline-flex items-center justify-center p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300"
                >
                  {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>
          </div>
        </Container>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden bg-space-900 border-b border-white/5 animate-in slide-in-from-top duration-300">
            <div className="px-4 pt-4 pb-8 space-y-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-4 px-5 py-4 rounded-xl text-base font-bold transition-all duration-300 ${
                    location.pathname === item.path
                      ? 'text-white bg-space-accent/20 border border-space-accent/20'
                      : 'text-gray-500 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <span className="text-space-accent">{item.icon}</span>
                  <span className="font-display uppercase tracking-widest text-[12px]">{item.label}</span>
                </Link>
              ))}
              <button
                onClick={() => { setShowTerminal(true); setIsOpen(false); }}
                className="w-full flex items-center gap-4 px-5 py-4 rounded-xl text-base font-bold text-gray-500 hover:text-white hover:bg-white/5 border border-transparent transition-all duration-300"
              >
                <span className="text-space-accent"><TerminalIcon className="w-4 h-4" /></span>
                <span className="font-display uppercase tracking-widest text-[12px]">Terminal</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      <Modal
        isOpen={showTerminal}
        onClose={() => setShowTerminal(false)}
        title="Mission Control Terminal"
      >
        <div className="h-[400px]">
          <Terminal />
        </div>
      </Modal>
    </>
  );
};

export default Navbar;
