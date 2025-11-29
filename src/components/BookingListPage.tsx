import React, { useState, useEffect } from 'react';

const API_BOOKINGS_URL = "https://library-project-lybd.onrender.com/api/bookings";
const API_STUDENT_URL = "https://library-project-01.onrender.com/api/student";

// Helper Functions (แปลงจาก JS เดิม)
const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
};

const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
};


// Component สำหรับเมนูด้านซ้าย (ใช้ร่วมกันกับหน้าจอง)
const ServiceMenu: React.FC<{ activeItem: string, onLogout: () => void, onNavigate: (page: 'reservation' | 'list') => void }> = ({ activeItem, onLogout, onNavigate }) => (
    <aside className="sidebar" style={{ 
        width: '250px', padding: '20px 0', borderRight: '1px solid var(--color-border)', 
        backgroundColor: 'var(--color-surface)', flexShrink: 0, borderRadius: '8px 0 0 8px'
    }}>
        <h3 style={{ color: 'var(--color-primary)', padding: '0 20px', margin: '0 0 20px 0', fontSize: '1.5rem', fontWeight: '600' }}>SRIPATUM LIBRALY</h3>
        <div style={{ padding: '0 20px' }}>
            <h4 style={{ color: 'var(--color-text-dark)', margin: '0 0 10px 0', fontSize: '1.1rem' }}>Service</h4>
            {/* Navigations */}
            <div 
                onClick={() => onNavigate('reservation')}
                className={activeItem === 'การจองห้อง' ? 'active-menu' : ''}
                style={{ ...menuItemStyle, backgroundColor: activeItem === 'การจองห้อง' ? 'var(--color-primary)' : 'transparent', color: activeItem === 'การจองห้อง' ? 'white' : 'var(--color-text-dark)' }}
            >
                การจองห้อง
            </div>
            <div 
                onClick={() => onNavigate('list')}
                className={activeItem === 'รายการจองห้อง' ? 'active-menu' : ''}
                style={{ ...menuItemStyle, backgroundColor: activeItem === 'รายการจองห้อง' ? 'var(--color-primary)' : 'transparent', color: activeItem === 'รายการจองห้อง' ? 'white' : 'var(--color-text-dark)' }}
            >
                รายการจองห้อง
            </div>
            {/* Logout Button */}
            <div 
                onClick={onLogout}
                style={{ ...menuItemStyle, marginTop: '20px', color: '#dc3545', border: '1px solid #dc3545', textAlign: 'center' }}
            >
                ออกจากระบบ
            </div>
        </div>
    </aside>
);

const menuItemStyle: React.CSSProperties = {
    padding: '10px 15px',
    marginBottom: '5px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'all 0.2s',
};


interface Booking {
    id: number;
    roomName: string;
    startTime: string;
    endTime: string;
    participants: { student: { name: string } }[];
}

interface UserInfo {
    studentId: string;
    name: string;
}

interface BookingListPageProps {
    onLogout: () => void;
    onNavigate: (page: 'reservation' | 'list') => void; // ใช้สำหรับสลับเมนู
}

const BookingListPage: React.FC<BookingListPageProps> = ({ onLogout, onNavigate }) => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [userInfo, setUserInfo] = useState<UserInfo>({ studentId: '-', name: '-' });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedBookingId, setSelectedBookingId] = useState<number | null>(null);

    const TOKEN = localStorage.getItem("token");

    // 1. Fetch User Info
    useEffect(() => {
        if (!TOKEN) {
            alert("กรุณาล็อกอินก่อน");
            onLogout();
            return;
        }

        const fetchUserInfo = async () => {
            try {
                const res = await fetch(API_STUDENT_URL, { headers: { "Authorization": `Bearer ${TOKEN}` } });
                if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
                const data = await res.json();
                setUserInfo({ studentId: data.student.studentId || '-', name: data.student.name || '-' });
            } catch (error) {
                console.error("Error fetching student info:", error);
            }
        };
        fetchUserInfo();
    }, [TOKEN, onLogout]);

    // 2. Fetch Bookings
    const fetchBookings = async () => {
        if (!TOKEN) return;
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(API_BOOKINGS_URL, { headers: { "Authorization": `Bearer ${TOKEN}` } });
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            
            const data = await response.json();
            // Assuming the API returns an array of bookings directly or nested within a property like 'bookings'
            const bookingArray = Array.isArray(data) ? data : (data.bookings || []); 

            setBookings(bookingArray);
        } catch (error) {
            console.error("Error fetching bookings:", error);
            setError("ไม่สามารถดึงข้อมูลการจองได้ (โปรดตรวจสอบสิทธิ์)");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, [TOKEN]);

    // 3. Cancel Booking Logic
    const handleCancel = async () => {
        if (!selectedBookingId || !TOKEN) return;

        try {
            const res = await fetch(`${API_BOOKINGS_URL}/${selectedBookingId}`, {
                method: "DELETE",
                headers: { "Authorization": `Bearer ${TOKEN}` }
            });

            if (!res.ok) throw new Error("ไม่สามารถยกเลิกการจองได้");

            alert("ยกเลิกการจองสำเร็จ");
            setModalOpen(false);
            // รีเฟรชรายการ
            fetchBookings(); 
        } catch (error) {
            console.error("Error cancelling booking:", error);
            alert((error as Error).message);
            setModalOpen(false);
        }
    };

    const openCancelModal = (id: number) => {
        setSelectedBookingId(id);
        setModalOpen(true);
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', maxWidth: '1300px', margin: '40px auto', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)', borderRadius: '8px' }}>
            {/* Sidebar */}
            <ServiceMenu activeItem="รายการจองห้อง" onLogout={onLogout} onNavigate={onNavigate} />

            {/* Content */}
            <main style={{ flex: 1, padding: '30px', backgroundColor: 'var(--color-background)', borderRadius: '0 8px 8px 0', textAlign: 'left' }}>
                
                {/* User Info */}
                <div style={{ marginBottom: '30px', borderBottom: '1px solid var(--color-border)', paddingBottom: '15px' }}>
                    <p style={{ margin: 0 }}><strong>StudentID :</strong> <span id="idCard">{userInfo.studentId}</span></p>
                    <p style={{ margin: '5px 0 0 0' }}><strong>Username :</strong> <span id="username">{userInfo.name}</span></p>
                </div>

                <h3 style={{ marginTop: '0', marginBottom: '20px', color: 'var(--color-text-dark)' }}>รายการจองห้อง</h3>
                
                {/* Booking Table */}
                <table style={tableStyle}>
                    <thead>
                        <tr>
                            <th style={thStyle}>ชื่อห้อง</th>
                            <th style={thStyle}>ผู้จอง</th>
                            <th style={thStyle}>วันที่จอง</th>
                            <th style={thStyle}>เวลา</th>
                            <th style={thStyle}>แก้ไข</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading && (<tr><td colSpan={5} style={{ textAlign: 'center', padding: '15px' }}>กำลังโหลดข้อมูล...</td></tr>)}
                        {error && (<tr><td colSpan={5} style={{ textAlign: 'center', padding: '15px', color: 'red' }}>{error}</td></tr>)}
                        {!loading && !error && bookings.length === 0 && (
                            <tr><td colSpan={5} style={{ textAlign: 'center', padding: '15px', color: 'var(--color-text-light)' }}>ไม่พบรายการจอง</td></tr>
                        )}
                        {!loading && bookings.map(booking => {
                            const start = formatTime(booking.startTime);
                            const end = formatTime(booking.endTime);
                            const date = formatDate(booking.startTime);
                            const participantName = booking.participants?.[0]?.student?.name || "-";

                            return (
                                <tr key={booking.id}>
                                    <td style={tdStyle}>{booking.roomName}</td>
                                    <td style={tdStyle}>{participantName}</td>
                                    <td style={tdStyle}>{date}</td>
                                    <td style={tdStyle}>{start} - {end}</td>
                                    <td style={tdStyle}>
                                        <button 
                                            onClick={() => openCancelModal(booking.id)}
                                            style={cancelButtonStyle}
                                        >
                                            ยกเลิก
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </main>

            {/* Modal Overlay */}
            {modalOpen && (
                <div style={modalOverlayStyle}>
                    <div style={modalContentStyle}>
                        <span style={modalCloseStyle} onClick={() => setModalOpen(false)}>&times;</span>
                        <h3 style={{ marginTop: 0 }}>ยกเลิกการจอง?</h3>
                        <p>คุณต้องการยกเลิกการจองห้องนี้หรือไม่?</p>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                            <button 
                                onClick={handleCancel} 
                                style={{ ...cancelButtonStyle, backgroundColor: '#dc3545', color: 'white', border: 'none' }}
                            >
                                ยกเลิกการจอง
                            </button>
                            <button 
                                onClick={() => setModalOpen(false)} 
                                style={{ ...cancelButtonStyle, backgroundColor: 'var(--color-secondary)', color: 'white', border: 'none' }}
                            >
                                ปิด
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BookingListPage;

// --- Styles for Table/Modal (Inline for simplicity) ---
const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.05)',
    borderRadius: '8px',
    overflow: 'hidden',
};

const thStyle: React.CSSProperties = {
    backgroundColor: 'var(--color-primary)',
    color: 'white',
    padding: '12px 15px',
    textAlign: 'left',
};

const tdStyle: React.CSSProperties = {
    padding: '12px 15px',
    borderBottom: '1px solid var(--color-border)',
    backgroundColor: 'white',
};

const cancelButtonStyle: React.CSSProperties = {
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    backgroundColor: '#ffc107',
    color: 'var(--color-text-dark)',
    border: '1px solid #ffc107',
    fontSize: '0.9rem',
    transition: 'all 0.2s',
};

const modalOverlayStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
};

const modalContentStyle: React.CSSProperties = {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    width: '90%',
    maxWidth: '400px',
    position: 'relative',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
    textAlign: 'left'
};

const modalCloseStyle: React.CSSProperties = {
    position: 'absolute',
    top: '10px',
    right: '20px',
    fontSize: '24px',
    fontWeight: 'bold',
    cursor: 'pointer',
    color: '#aaa',
};