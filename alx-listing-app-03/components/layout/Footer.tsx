import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-200 text-center py-4 mt-8">
      <p>&copy; {new Date().getFullYear()} ALX Listings. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
