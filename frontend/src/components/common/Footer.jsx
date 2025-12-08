import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <p>
        Made with <Heart size={16} className="heart-icon" /> for fitness enthusiasts
      </p>
      <p className="copyright">
        © {new Date().getFullYear()} Gym Management System. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;