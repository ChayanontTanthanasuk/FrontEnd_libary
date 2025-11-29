import React from 'react';
import Button from './Button'; 
import logo from '../assets/logo.png'; 
import librarySign from '../assets/library-sign.jpg'; 

// กำหนด Type ของ Props
interface SignUpPageProps {
    onGoBack: () => void; // สำหรับปุ่ม Back to Home
}

const inputStyle: React.CSSProperties = {
    width: 'calc(100% - 24px)', 
    padding: '14px 12px',
    marginBottom: '15px',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s',
};

const SignUpPage: React.FC<SignUpPageProps> = ({ onGoBack }) => {
  const handleSignUp = () => {
    alert('Sign Up button clicked! (ดำเนินการสมัครสมาชิก)');
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      e.target.style.borderColor = 'var(--color-primary)';
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      e.target.style.borderColor = 'var(--color-border)';
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: 'var(--color-background)', 
    }}>
      {/* ส่วนซ้าย: แบบฟอร์ม Sign Up (ใช้สีฟ้าอ่อนๆ เพื่อให้เข้ากับธีม) */}
      <div style={{
        flex: 1,
        backgroundColor: 'var(--color-primary)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem',
        position: 'relative',
      }}>
        {/* ปุ่ม Go Back */}
        <button 
            onClick={onGoBack} 
            style={{ 
                position: 'absolute', 
                top: '20px', 
                left: '20px',
                background: 'none',
                border: '1px solid white',
                color: 'white',
                padding: '8px 15px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: '600',
                transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'none'}
        >
            ← Back to Home
        </button>
        
        {/* White Box สำหรับ Form */}
        <div style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '12px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
          maxWidth: '450px', 
          width: '100%',
          textAlign: 'center',
          position: 'relative', 
          zIndex: 1, 
        }}>
          {/* Logo */}
          <div style={{ marginBottom: '25px' }}>
            <img src={logo} alt="SRIPATUM LIBRALY Logo" style={{ height: '45px', marginBottom: '8px' }} />
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-primary)', display: 'block' }}>SRIPATUM LIBRALY</span>
          </div>

          <h2 style={{
            fontSize: '1.8rem',
            color: 'var(--color-text-dark)',
            marginBottom: '30px',
            marginTop: '0',
            fontWeight: '600'
          }}>Create New Library Account</h2>

          {/* Input Fields */}
          <div style={{ marginBottom: '20px' }}>
            <input
              type="text"
              placeholder="Full Name (ชื่อ-นามสกุล)"
              style={inputStyle}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
            />
            <input
              type="text"
              placeholder="Student ID / ID Card (รหัสนักศึกษา/บัตรประชาชน)"
              style={inputStyle}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
            />
            <input
              type="email"
              placeholder="Email (อีเมล)"
              style={inputStyle}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
            />
            <input
              type="password"
              placeholder="Password (รหัสผ่าน)"
              style={inputStyle}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
            />
            <input
              type="password"
              placeholder="Confirm Password (ยืนยันรหัสผ่าน)"
              style={inputStyle}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
            />
          </div>

          {/* Sign Up Button */}
          <Button text="SIGN UP" onClick={handleSignUp} />
        </div>
      </div>

      {/* ส่วนขวา: รูปภาพพื้นหลัง (เหมือนเดิม) */}
      <div style={{
        flex: 1.5,
        backgroundImage: `url(${librarySign})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem',
        textAlign: 'center',
        color: 'white',
        textShadow: '0 2px 4px rgba(0, 0, 0, 0.4)',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
        }}></div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '20px', lineHeight: '1.2', fontWeight: 'bold' }}>
            Join Our Digital Library Today!
          </h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Access all study resources, book your spot, and manage your library activities seamlessly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;