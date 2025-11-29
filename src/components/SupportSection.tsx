import React from 'react';

// Component ย่อยสำหรับกล่องบริการ (ใช้ class ใน index.css)
const SupportBox: React.FC<{ title: string, subtitle: string, className: string }> = ({ title, subtitle, className }) => (
    <div className={`support-box ${className}`}>
        <h4>{title}</h4>
        <p>{subtitle}</p>
    </div>
);

const SupportSection: React.FC = () => {
  return (
    <section className="support-section">
      <div className="support-content-container">
        {/* Left Content */}
        <div className="support-left">
          <h5>What We Offer</h5>
          <h2>We help you choose the best space for your study.</h2>
          <p>
            Finding the right study space can make your library time more productive and focused. Our system helps you locate and reserve seats or rooms that fit your learning style. Whether you prefer a quiet corner, a group room, or a private cubicle, we make sure you stay organized and make the most of every study session.
          </p>
        </div>

        {/* Right Grid of Services */}
        <div className="support-grid">
          <SupportBox 
              title="Room & Seat Booking" 
              subtitle="ระบบจองห้องและที่นั่งแบบออนไลน์ง่ายๆ" 
              className="box-blue" 
          />
          <SupportBox 
              title="Group & Individual Spaces" 
              subtitle="มีพื้นที่สำหรับกลุ่มและส่วนตัว" 
              className="box-gray" 
          />
          <SupportBox 
              title="Support & Assistance" 
              subtitle="มีทีมงานคอยให้ความช่วยเหลือ" 
              className="box-light-blue" 
          />
          {/* ปรับ title และ subtitle ของกล่องนี้ให้แตกต่างจากอันบน เพื่อความสมบูรณ์ */}
          <SupportBox 
              title="Real-Time Availability" 
              subtitle="ตรวจสอบสถานะการใช้งานแบบทันที" 
              className="box-gray" 
          />
        </div>
      </div>
    </section>
  );
};

export default SupportSection;