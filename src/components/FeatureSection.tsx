import React from 'react';
import Button from './Button'; // **ต้อง import Button เข้ามาใช้**
// Path สำหรับรูปภาพ: C:\SPU\FrontEnd-Libary\libary\src\assets
import iconLive from '../assets/icon-live.png'; 
import iconSmart from '../assets/icon-smart.png'; 
import iconMobile from '../assets/icon-mobile.png'; 
import librarySmall from '../assets/library-small.jpg'; 

const FeatureBox: React.FC<{ icon: string, title: string, subtitle: string }> = ({ icon, title, subtitle }) => (
    <div 
      style={{ 
        padding: '30px 20px', /* เพิ่ม padding */
        border: '1px solid var(--color-border)', 
        borderRadius: '8px', 
        textAlign: 'center', 
        flex: 1, 
        margin: '0 10px',
        backgroundColor: 'var(--color-background)',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)', /* เพิ่มมิติ */
        transition: 'transform 0.3s'
      }}
      onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
      onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <img src={icon} alt={title} style={{ height: '40px', marginBottom: '15px' }} />
      <h4 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--color-text-dark)' }}>{title}</h4>
      <p style={{ fontSize: '0.9em', color: 'var(--color-text-light)', marginTop: '8px' }}>{subtitle}</p>
    </div>
);

const FeatureSection: React.FC = () => {
  // ฟังก์ชันจำลองสำหรับการคลิกปุ่ม JOINY/BOOK NOW
  const handleBookNow = () => {
    console.log('Book Now Clicked!');
    alert('Booking system integration needed!');
  };

  return (
    <section className="feature-and-info-section">
      
      {/* Feature Boxes */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        marginBottom: '60px', 
        maxWidth: '1200px', 
        margin: '0 auto 60px auto' 
      }}>
        <FeatureBox icon={iconLive} title="Live" subtitle="เช็คสถานะที่ว่างแบบเรียลไทม์" />
        <FeatureBox icon={iconSmart} title="Smart" subtitle="จองล่วงหน้าและจัดการเวลา" />
        <FeatureBox icon={iconMobile} title="Easy Mobile" subtitle="ใช้งานง่ายบนมือถือ" />
      </div>

      {/* Make the Most of Study Hours */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        maxWidth: '1200px',
        margin: '0 auto',
        textAlign: 'left'
      }}>
        {/* Left Image */}
        <div style={{ 
          flex: 1, 
          marginRight: '60px', 
          overflow: 'hidden', 
          borderRadius: '8px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)' /* เพิ่มมิติให้รูป */
        }}>
          <img src={librarySmall} alt="Library Interior" style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>
        
        {/* Right Content */}
        <div style={{ flex: 1 }}>
          <h5 style={{ color: 'var(--color-primary)', margin: 0, textTransform: 'uppercase' }}>Welcome To SRIPATUM LIBERLY</h5>
          <h2 style={{ fontSize: '2.5em', color: 'var(--color-text-dark)', marginBottom: '20px', marginTop: '10px', lineHeight: '1.2' }}>Make the Most of Study Hours</h2>
          <p style={{ color: 'var(--color-text-light)', fontSize: '1.05rem' }}>
            Take control of your study time with our simple library booking system. Check for all available rooms or seats that fit your preferences and plan efficiently.
          </p>
          <p style={{ color: 'var(--color-text-light)', fontSize: '1.05rem' }}>
            Reserve the space that suits your learning style and enjoy a focused environment. Whether you prefer a quiet corner, a room, or a comfortable seat, studying becomes easier and more productive.
          </p>
          
          {/* แทนที่ด้วย Button Component */}
          <Button text="BOOK NOW" onClick={handleBookNow} /> 

        </div>
      </div>
    </section>
  );
};

export default FeatureSection;