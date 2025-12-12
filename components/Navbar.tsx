import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User } from 'lucide-react';
import { APP_NAME, NAVIGATION_PATHS } from '../constants';
import { Button } from './Button';
import { useAuth } from '../App';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { session, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  return (
    <nav className="bg-surface shadow-md py-4 px-4 md:px-8 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center text-2xl font-bold text-primary hover:text-primary/80 transition-colors duration-200">
          <img src="https://picsum.photos/40/40" alt="Edu Buddy AI Logo" className="mr-2 rounded-full" />
          {APP_NAME}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {session && NAVIGATION_PATHS.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="text-textSecondary hover:text-primary font-medium transition-colors duration-200"
            >
              {item.name}
            </Link>
          ))}
          {session ? (
            <Button onClick={handleSignOut} variant="outline" size="sm" className="flex items-center gap-1">
              <LogOut size={18} /> Sign Out
            </Button>
          ) : (
            <div className="flex space-x-2">
              <Button onClick={() => navigate('/auth')} variant="primary" size="sm">
                Login / Signup
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button variant="ghost" onClick={() => setIsOpen(!isOpen)} className="text-primary">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 space-y-2 bg-surface p-4 border-t border-gray-200">
          {session && NAVIGATION_PATHS.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="block text-textSecondary hover:text-primary font-medium transition-colors duration-200 p-2 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          {session ? (
            <Button onClick={() => { handleSignOut(); setIsOpen(false); }} variant="outline" className="w-full mt-2">
              <LogOut size={18} className="mr-2" /> Sign Out
            </Button>
          ) : (
            <div className="flex flex-col space-y-2 mt-2">
              <Button onClick={() => { navigate('/auth'); setIsOpen(false); }} variant="primary" className="w-full">
                Login / Signup
              </Button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};
