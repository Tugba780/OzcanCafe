import { Search, User, ShoppingBag, Menu as MenuIcon, X, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthProvider';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Anasayfa', href: '/' },
    { name: 'Menü', href: '#' },
    { name: 'Hakkımızda', href: '#' },
    { name: 'Kariyer', href: '#' },
    { name: 'İletişim', href: '#' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-ozcan-green text-white border-b-4 border-ozcan-light-green h-20">
      <div className="max-w-[1024px] mx-auto h-full px-4 lg:px-[60px]">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-tight uppercase">
              ÖZCAN CAFE
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-[30px] items-center text-sm font-semibold uppercase">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="hover:opacity-80 transition-opacity"
              >
                {item.name}
              </Link>
            ))}
            {isAdmin && (
              <Link to="/admin" className="text-ozcan-light-green flex items-center gap-1 hover:opacity-80 transition-all">
                <ShieldCheck size={16} />
                Admin
              </Link>
            )}
          </nav>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-[20px]">
            <button className="w-6 h-6 border-[1.5px] border-white rounded-full flex items-center justify-center hover:bg-white hover:text-ozcan-green transition-all">
              <Search size={12} />
            </button>
            
            <div className="relative group">
              <button 
                onClick={() => !user && navigate('/auth')}
                className="w-6 h-6 border-[1.5px] border-white rounded-full flex items-center justify-center hover:bg-white hover:text-ozcan-green transition-all"
              >
                <User size={12} />
              </button>
              {user && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl py-2 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all">
                  <div className="px-4 py-2 border-b border-gray-100 mb-2">
                    <p className="text-ozcan-green text-xs font-bold truncate">{user.email}</p>
                    <p className="text-gray-400 text-[10px] uppercase">Müşteri</p>
                  </div>
                  <button 
                    onClick={() => signOut()}
                    className="w-full text-left px-4 py-2 text-xs text-red-500 hover:bg-red-50 font-bold transition-colors"
                  >
                    ÇIKIŞ YAP
                  </button>
                </div>
              )}
            </div>

            <button className="relative w-6 h-6 border-[1.5px] border-white rounded-full flex items-center justify-center hover:bg-white hover:text-ozcan-green transition-all">
              <ShoppingBag size={12} />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <button className="hover:text-ozcan-gold"><Search size={20} /></button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md hover:text-ozcan-gold focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-ozcan-green overflow-hidden border-t border-ozcan-light-green/20"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-4 text-base font-bold uppercase tracking-widest hover:text-ozcan-light-green transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="block py-4 text-base font-bold uppercase tracking-widest text-ozcan-light-green"
                >
                  Admin Paneli
                </Link>
              )}

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                {user ? (
                  <div className="flex items-center justify-between w-full">
                    <span className="text-xs font-bold opacity-60 truncate mr-4">{user.email}</span>
                    <button 
                      onClick={() => { signOut(); setIsOpen(false); }}
                      className="px-4 py-2 bg-red-500/20 text-red-500 rounded-full text-xs font-bold"
                    >
                      ÇIKIŞ
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/auth"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2 font-bold uppercase tracking-widest text-sm"
                  >
                    <User size={18} />
                    Giriş Yap
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
