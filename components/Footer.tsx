import React from 'react';
import { APP_NAME } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white py-6 px-4 md:px-8 mt-10">
      <div className="container mx-auto text-center">
        <p className="text-lg font-semibold">&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
        <p className="text-sm mt-2">Made with ❤️ for students everywhere.</p>
        <div className="flex justify-center space-x-4 mt-4">
          <a href="#" className="hover:underline text-white/80 transition-colors duration-200">Privacy Policy</a>
          <a href="#" className="hover:underline text-white/80 transition-colors duration-200">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
