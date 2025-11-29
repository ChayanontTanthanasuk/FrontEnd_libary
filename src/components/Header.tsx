import React from 'react';
import logo from '../assets/logo.png'; 

const Header: React.FC = () => {
  return (
    <header className="header-container">
      <img src={logo} alt="SRIPATUM LIBRALY Logo" style={{ height: '40px' }} />
      <span>SRIPATUM LIBRALY</span>
    </header>
  );
};

export default Header;