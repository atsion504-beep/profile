import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800 py-8">
      <div className="container-custom text-center">
        <p className="text-gray-600 dark:text-gray-400 flex items-center justify-center">
          Made with <Heart size={16} className="mx-1 text-red-500 fill-current" /> by Tsion Anemaw
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;