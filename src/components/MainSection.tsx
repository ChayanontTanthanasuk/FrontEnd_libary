import React from 'react';
import librarySpace from '../assets/library-space.jpg'; 

// กำหนด Type ของ Props ใหม่
interface MainSectionProps {
  onSignInClick: () => void;
  onSignUpClick: () => void; // <<<--- เพิ่ม handler สำหรับ Sign Up
}

// รับ handler ทั้งสองเข้ามา
const MainSection: React.FC<MainSectionProps> = ({ onSignInClick, onSignUpClick }) => {
  return (
    <section className="main-reservation-section">
      <div className="main-left">
        <h1>Easy Study Space Reservation</h1>
        <p>
          An easy way to book a library seat or room, making studying simple & organized.
        </p>
        {/* ผูก SIGN IN กับ onSignInClick */}
        <button className="sign-in-btn" onClick={onSignInClick}>SIGN IN</button>
        {/* ผูก SIGN UP กับ onSignUpClick */}
        <button className="sign-up-btn" onClick={onSignUpClick}>SIGN UP</button>
      </div>
      
      <div className="main-image-container">
        <img src={librarySpace} alt="Library Study Space" />
      </div>
    </section>
  );
};

export default MainSection;