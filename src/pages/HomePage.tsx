import Button from '../components/Button';

// กำหนด Type ของ Props (ในตัวอย่างนี้ไม่มี props)
// interface HomePageProps {} 

const HomePage: React.FC = () => {
  return (
    <div>
      <h1>🏠 ยินดีต้อนรับสู่ระบบจองห้องสมุด</h1>
      <p>ค้นหาสถานที่ที่คุณต้องการอ่านหนังสือ</p>
      
      {/* ใช้ Component ย่อย */}
      <Button text="เข้าสู่ระบบ" onClick={() => alert('ไปหน้า Login')} />
      <Button text="ลงทะเบียน" onClick={() => alert('ไปหน้า Register')} />
    </div>
  );
};

export default HomePage;