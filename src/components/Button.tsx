// กำหนด Type ของ Props ที่ Component นี้จะรับเข้ามา
interface ButtonProps {
  text: string;
  onClick: () => void; // ฟังก์ชันที่ไม่มีการรับค่าและส่งค่าคืน
}

const Button: React.FC<ButtonProps> = ({ text, onClick }) => {
  return (
    <button 
      onClick={onClick} 
      // ปรับ style ให้เข้ากับดีไซน์ใหม่
      style={{ 
        margin: '5px', 
        padding: '12px 30px', /* เพิ่มขนาด */
        cursor: 'pointer',
        backgroundColor: '#007bff', /* primary blue */
        color: 'white', 
        border: 'none', 
        borderRadius: '6px', /* โค้งมนเล็กน้อย */
        fontSize: '1rem',
        fontWeight: '600',
        transition: 'background-color 0.2s'
      }}
      onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#0056b3'}
      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#007bff'}
    >
      {text}
    </button>
  );
};

export default Button;