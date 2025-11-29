import React, { useState, useEffect } from 'react';

// --- Global Constants & Theme ---

const TODAY_DATE = new Date().toISOString().split('T')[0];
import StudyRoomImage1 from '../assets/Study1.jpg';
import StudyRoomImage2 from '../assets/Study2.jpg';
import StudyRoomImage3 from '../assets/Study3.jpg';

const THEME = {
    PRIMARY: '#4A90E2',
    FULL_BG: '#0A0A0A', 
    BACKGROUND: '#121212',
    SURFACE: '#1E1E1E',
    TEXT_LIGHT: '#E0E0E0',
    TEXT_DARK: '#A0A0A0',
    BORDER: '#363636',
    SUCCESS: '#66bb6a',
    DANGER: '#ef5350',
    INPUT_BG: '#2A2A2A',
};

const styles = {
    menuItem: {
        padding: '12px 20px',
        marginBottom: '8px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'all 0.3s ease',
    } as React.CSSProperties,

    input: {
        padding: '10px',
        borderRadius: '6px',
        border: `1px solid ${THEME.BORDER}`,
        width: '100%',
        boxSizing: 'border-box',
        backgroundColor: THEME.INPUT_BG,
        color: THEME.TEXT_LIGHT,
    } as React.CSSProperties,

    // **********************************************
    // 💥 ส่วนที่แก้ไขเพื่อแก้ปัญหา Scrollbar ออกข้าง 
    // **********************************************
    fullScreenContainer: {
        backgroundColor: THEME.FULL_BG,
        width: '100%', // 👈 เปลี่ยนจาก '100vw' เป็น '100%'
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'stretch',
        // อาจเพิ่ม overflowX: 'hidden' ในองค์ประกอบที่ใหญ่ที่สุดเพื่อป้องกัน Scrollbar
        overflowX: 'hidden' as 'hidden', 
    } as React.CSSProperties,

    appShell: {
        display: 'flex',
        width: '100%',
        height: '100vh',
        overflow: 'hidden', 
        backgroundColor: THEME.BACKGROUND,
    } as React.CSSProperties
    // **********************************************
};

// --- MOCK DATA, TYPES, & SUB-COMPONENTS (ใช้โค้ดเดิม) ---
const ALL_ROOMS_MOCK = [
    // --- ชั้น 1 ---
    // ID 1 (จากเดิม: false) -> เปลี่ยนเป็น true
    { id: 1, name: "Study Room 1A", capacity: 4, floor: 1, equipments: ["TV", "สาย HDMI"], isAvailable: true },
    { id: 2, name: "Study Room 1B", capacity: 6, floor: 1, equipments: ["โปรเจคเตอร์", "ชุดเครื่องเขียน"], isAvailable: true },
    // ID 3 (จากเดิม: false) -> เปลี่ยนเป็น true
    { id: 3, name: "Study Room 1C", capacity: 3, floor: 1, equipments: ["สาย VGA"], isAvailable: true },
    { id: 4, name: "Study Room 1D", capacity: 8, floor: 1, equipments: ["TV", "ชุดเครื่องเขียน"], isAvailable: true },
    { id: 5, name: "Study Room 1E", capacity: 4, floor: 1, equipments: ["สาย HDMI"], isAvailable: true },
    
    // --- ชั้น 2 (ปรับให้ว่างเกือบทั้งหมด) ---
    { id: 6, name: "Study Room 2A", capacity: 10, floor: 2, equipments: ["โปรเจคเตอร์", "TV", "ชุดเครื่องเขียน"], isAvailable: true },
    // ID 7 (จากเดิม: false) -> เปลี่ยนเป็น true
    { id: 7, name: "Study Room 2B", capacity: 5, floor: 2, equipments: ["สาย HDMI"], isAvailable: true },
    { id: 8, name: "Study Room 2C", capacity: 3, floor: 2, equipments: ["TV"], isAvailable: true },
    // ID 9 (จากเดิม: false) -> เปลี่ยนเป็น true
    { id: 9, name: "Study Room 2D", capacity: 7, floor: 2, equipments: ["โปรเจคเตอร์"], isAvailable: true },
    { id: 10, name: "Study Room 2E", capacity: 5, floor: 2, equipments: ["สาย VGA", "ชุดเครื่องเขียน"], isAvailable: true },
    
    // --- ชั้น 3 ---
    { id: 11, name: "Study Room 3A", capacity: 4, floor: 3, equipments: ["TV", "สาย HDMI"], isAvailable: true },
    // ID 12 (จากเดิม: false) -> เปลี่ยนเป็น true
    { id: 12, name: "Study Room 3B", capacity: 8, floor: 3, equipments: ["โปรเจคเตอร์"], isAvailable: true },
    // ID 13 (จากเดิม: false) -> เปลี่ยนเป็น true
    { id: 13, name: "Study Room 3C", capacity: 5, floor: 3, equipments: ["สาย HDMI"], isAvailable: true },
    { id: 14, name: "Study Room 3D", capacity: 3, floor: 3, equipments: ["TV"], isAvailable: true },
    { id: 15, name: "Study Room 3E", capacity: 10, floor: 3, equipments: ["โปรเจคเตอร์", "TV", "สาย VGA", "ชุดเครื่องเขียน"], isAvailable: true }
];

const ALL_MOCK_BOOKINGS = ALL_ROOMS_MOCK
    .filter(room => !room.isAvailable)
    .map((room, index) => ({
        bookingId: 1000 + index,
        roomName: room.name,
        floor: room.floor,
        date: '2025-01-12',
        time: index % 2 === 0 ? '09:00 - 11:00' : '13:00 - 15:00',
        status: index < 3 ? 'Active' : 'Completed',
    }));

const ROOM_IMAGES: { [key: number]: string } = {
    1: StudyRoomImage1, 
    2: StudyRoomImage2, 
    3: StudyRoomImage3, 
};

interface Room { id: number; name: string; capacity: number; floor: number; equipments: string[]; isAvailable: boolean; }
interface Booking { bookingId: number; roomName: string; floor: number; date: string; time: string; status: 'Active' | 'Completed' | 'Cancelled'; }
interface RoomItemProps { room: Room; onBook: (roomId: number, date: string, time: string) => void; selectedDate: string; selectedStartTime: string; selectedEndTime: string; }
interface ReservationServicePageProps { onLogout: () => void; }
type Page = 'reservation' | 'list';

const RoomItem: React.FC<RoomItemProps> = ({ room, onBook, selectedDate, selectedStartTime, selectedEndTime }) => {
    const imageUrl = ROOM_IMAGES[room.floor] || 'https://via.placeholder.com/150x100?text=Library';
    const isBookable = room.isAvailable;
    
    const handleBookClick = () => {
        if (isBookable) {
            onBook(room.id, selectedDate, `${selectedStartTime} - ${selectedEndTime}`);
        }
    }

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '20px',
            border: `1px solid ${THEME.BORDER}`,
            borderRadius: '12px',
            marginBottom: '15px',
            backgroundColor: THEME.SURFACE,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
            transition: 'transform 0.2s',
        }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
            
            {/* Image */}
            <div style={{ width: '150px', height: '100px', borderRadius: '8px', overflow: 'hidden', marginRight: '20px', flexShrink: 0 }}>
                <img src={imageUrl} alt={room.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            
            {/* Details */}
            <div style={{ flexGrow: 1, textAlign: 'left', color: THEME.TEXT_LIGHT }}>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '1.2rem', color: THEME.TEXT_LIGHT, fontWeight: '700' }}>{room.name} (ชั้น {room.floor})</h4>
                <p style={{ margin: '0 0 5px 0', fontSize: '0.95rem', color: THEME.TEXT_DARK }}>
                    จำนวนที่นั่ง: **{room.capacity}** คน
                </p>
                <p style={{ margin: '0', fontSize: '0.9rem', color: THEME.TEXT_DARK }}>
                    อุปกรณ์: **{room.equipments?.join(' / ') || 'ไม่มีอุปกรณ์พิเศษ'}**
                </p>
            </div>
            
            {/* Status & Action */}
            <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: '20px' }}>
                <div style={{ 
                    marginBottom: '10px', 
                    padding: '5px 10px', 
                    borderRadius: '4px', 
                    backgroundColor: isBookable ? 'rgba(102, 187, 106, 0.2)' : 'rgba(239, 83, 80, 0.2)', 
                    color: isBookable ? THEME.SUCCESS : THEME.DANGER, 
                    fontWeight: '600', 
                    fontSize: '0.9rem' 
                }}>
                    สถานะ: **{isBookable ? 'ว่าง' : 'ถูกจอง'}**
                </div>
                <button
                    style={{
                        backgroundColor: isBookable ? THEME.PRIMARY : THEME.BORDER, 
                        color: 'white',
                        padding: '10px 25px',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: isBookable ? 'pointer' : 'not-allowed',
                        fontSize: '1rem',
                        fontWeight: '600',
                        transition: 'background-color 0.2s',
                    }}
                    disabled={!isBookable}
                    onClick={handleBookClick}
                >
                    จองห้องนี้
                </button>
            </div>
        </div>
    );
};

const BookingListPage: React.FC<{ bookings: Booking[] }> = ({ bookings }) => {
    const getStatusStyle = (status: Booking['status']): React.CSSProperties => {
        switch (status) {
            case 'Active': return { backgroundColor: 'rgba(102, 187, 106, 0.2)', color: THEME.SUCCESS };
            case 'Completed': return { backgroundColor: 'rgba(160, 160, 160, 0.2)', color: THEME.TEXT_DARK };
            case 'Cancelled': return { backgroundColor: 'rgba(239, 83, 80, 0.2)', color: THEME.DANGER };
            default: return { backgroundColor: 'rgba(160, 160, 160, 0.2)', color: THEME.TEXT_DARK };
        }
    };

    return (
        <div style={{ textAlign: 'left', color: THEME.TEXT_LIGHT }}>
            <h2 style={{ color: THEME.PRIMARY, marginBottom: '25px', fontWeight: '700' }}>📚 รายการจองห้องเรียน (Booking History)</h2>
            
            {bookings.length === 0 ? (
                <p style={{ color: THEME.TEXT_DARK, fontSize: '1.1rem' }}>คุณยังไม่มีรายการจองในระบบ</p>
            ) : (
                <div style={{ 
                    display: 'grid', 
                    gap: '20px', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' 
                }}>
                    {bookings.map(booking => (
                        <div key={booking.bookingId} style={{
                            padding: '20px',
                            border: `1px solid ${THEME.BORDER}`,
                            borderRadius: '12px',
                            backgroundColor: THEME.SURFACE,
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                <h4 style={{ margin: 0, color: THEME.TEXT_LIGHT }}>**{booking.roomName}**</h4>
                                <div style={{ ...getStatusStyle(booking.status), padding: '5px 10px', borderRadius: '6px', fontWeight: '600', fontSize: '0.85rem' }}>
                                    {booking.status === 'Active' ? 'กำลังใช้งาน' : booking.status === 'Completed' ? 'เสร็จสิ้น' : 'ยกเลิก'}
                                </div>
                            </div>
                            <p style={{ margin: '0 0 5px 0', fontSize: '0.95rem', color: THEME.TEXT_DARK }}>**รหัสการจอง:** #{booking.bookingId}</p>
                            <p style={{ margin: '0 0 5px 0', fontSize: '0.95rem', color: THEME.TEXT_DARK }}>**ชั้น:** {booking.floor}</p>
                            <p style={{ margin: '0 0 5px 0', fontSize: '0.95rem', color: THEME.TEXT_DARK }}>**วันที่:** {booking.date}</p>
                            <p style={{ margin: '0', fontSize: '0.95rem', color: THEME.TEXT_DARK }}>**เวลา:** {booking.time}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};


interface RoomReservationTabProps {
    onBook: (roomId: number, date: string, time: string) => void;
}

const RoomReservationTab: React.FC<RoomReservationTabProps> = ({ onBook }) => {
    const [filteredRooms, setFilteredRooms] = useState<Room[] | null>(null);
    const [message, setMessage] = useState<{ text: string, color: string }>({ text: '', color: 'transparent' });
    const [isSearching, setIsSearching] = useState(false);

    // Form Inputs
    const [floor, setFloor] = useState('2');
    const [date, setDate] = useState(TODAY_DATE); 
    const [startTime, setStartTime] = useState('09:00');
    const [endTime, setEndTime] = useState('11:00');
    const [hour, setHour] = useState('2.0');
    const [selectedEquipment, setSelectedEquipment] = useState('สาย HDMI');

    // คำนวณชั่วโมงอัตโนมัติ
    useEffect(() => {
        const [sh, sm] = startTime.split(":").map(Number);
        const [eh, em] = endTime.split(":").map(Number);
        
        const startMinutes = sh * 60 + sm;
        const endMinutes = eh * 60 + em;
        const durationMinutes = endMinutes - startMinutes;
        
        let calculatedHour = durationMinutes / 60;
        calculatedHour = Math.max(calculatedHour, 0); 
        calculatedHour = Math.min(calculatedHour, 4); 

        setHour(calculatedHour.toFixed(1)); 
        setFilteredRooms(null);
        setMessage({ text: '', color: 'transparent' });
    }, [startTime, endTime]);
    
    useEffect(() => {
        setDate(TODAY_DATE);
    }, []);

    // Logic การค้นหา/กรองห้อง 
    const handleSearch = () => {
        if (parseFloat(hour) <= 0) {
            setMessage({ text: "กรุณาเลือกช่วงเวลาการจองที่ถูกต้อง", color: THEME.DANGER });
            setFilteredRooms([]);
            return;
        }
        
        setMessage({ text: '', color: 'transparent' });
        setIsSearching(true);
        
        const currentFloor = parseInt(floor);
        const selectedEquip = selectedEquipment;
        
        let results = ALL_ROOMS_MOCK.filter(room => room.floor === currentFloor);

        if (selectedEquip) {
            results = results.filter(room => room.equipments.includes(selectedEquip));
        }
        
        results = results.filter(room => room.isAvailable);

        setTimeout(() => {
            setIsSearching(false);
            setFilteredRooms(results);
            if (results.length === 0) {
                setMessage({ text: "ไม่พบห้องว่างตามเงื่อนไขที่เลือก (อาจถูกจองในช่วงเวลานี้)", color: THEME.DANGER });
            } else {
                setMessage({ text: `พบห้องว่าง ${results.length} ห้อง`, color: THEME.SUCCESS });
            }
        }, 800);
    };

    const searchButtonStyle: React.CSSProperties = {
        backgroundColor: THEME.PRIMARY, 
        color: 'white', 
        padding: '12px 30px', 
        border: 'none', 
        borderRadius: '8px', 
        cursor: isSearching ? 'not-allowed' : 'pointer',
        fontSize: '1rem',
        fontWeight: '700',
        transition: 'background-color 0.2s',
        opacity: isSearching ? 0.7 : 1,
        boxShadow: '0 4px 10px rgba(74, 144, 226, 0.2)',
    };

    const handleFilterChange = () => {
        setFilteredRooms(null);
        setMessage({ text: '', color: 'transparent' });
    }

    return (
        <div style={{ textAlign: 'left', color: THEME.TEXT_LIGHT }}>
            <h2 style={{ color: THEME.PRIMARY, marginBottom: '25px', fontWeight: '700' }}>🔍 ค้นหาและจองห้องเรียน</h2>
            
            {/* Reservation Form / Filter */}
            <div style={{ padding: '25px', backgroundColor: THEME.SURFACE, borderRadius: '12px', marginBottom: '30px', boxShadow: '0 6px 20px rgba(0, 0, 0, 0.2)' }}>
                <h4 style={{ margin: '0 0 20px 0', color: THEME.TEXT_LIGHT, borderBottom: `1px solid ${THEME.BORDER}`, paddingBottom: '10px' }}>กำหนดเงื่อนไขการค้นหา</h4>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', alignItems: 'flex-end', marginBottom: '20px' }}>
                    
                    {/* ชั้น */}
                    <div className="form-group">
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>ชั้นที่ต้องการ</label>
                        <select value={floor} onChange={(e) => {setFloor(e.target.value); handleFilterChange();}} style={styles.input}>
                            {['1', '2', '3'].map(f => <option key={f} value={f}>ชั้น {f}</option>)}
                        </select>
                    </div>

                    {/* วันที่ */}
                    <div className="form-group">
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>วันที่</label>
                        <input type="date" value={date} onChange={(e) => {setDate(e.target.value); handleFilterChange();}} style={styles.input} />
                    </div>
                    
                    {/* เวลา */}
                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>ช่วงเวลา ({hour} ชั่วโมง)</label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} style={{ ...styles.input, width: 'calc(50% - 5px)' }} />
                            <span style={{color: THEME.TEXT_LIGHT}}>ถึง</span>
                            <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} style={{ ...styles.input, width: 'calc(50% - 5px)' }} />
                        </div>
                    </div>
                </div>

                {/* Equipment Radio Buttons and Search Button */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    
                    {/* Equipment Filter */}
                    <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <label style={{ fontWeight: '600', flexShrink: 0 }}>อุปกรณ์ที่ต้องการ:</label>
                        {['TV', 'สาย VGA', 'สาย HDMI', 'ชุดเครื่องเขียน', 'โปรเจคเตอร์'].map(eq => (
                            <label key={eq} style={{ cursor: 'pointer', fontSize: '0.95rem' }}>
                                <input 
                                    type="radio" 
                                    name="equipment" 
                                    value={eq} 
                                    checked={selectedEquipment === eq}
                                    onChange={(e) => {setSelectedEquipment(e.target.value); handleFilterChange();}}
                                    style={{marginRight: '5px'}}
                                /> {eq}
                            </label>
                        ))}
                        {/* "ไม่ระบุ" */}
                        <label key="none" style={{ cursor: 'pointer', fontSize: '0.95rem' }}>
                                <input 
                                    type="radio" 
                                    name="equipment" 
                                    value="" 
                                    checked={selectedEquipment === ''}
                                    onChange={(e) => {setSelectedEquipment(e.target.value); handleFilterChange();}}
                                    style={{marginRight: '5px'}}
                                /> **ไม่ระบุ**
                        </label>
                    </div>

                    {/* Search Button */}
                    <button 
                        style={searchButtonStyle} 
                        onClick={handleSearch}
                        disabled={isSearching}
                    >
                        {isSearching ? 'กำลังค้นหา...' : 'ค้นหาห้องว่าง'}
                    </button>
                </div>
            </div>
            
            {/* Room List Header & Message */}
            <h3 style={{ margin: '0 0 10px 0', color: THEME.TEXT_LIGHT, fontWeight: '600' }}>
                ✅ ผลการค้นหาห้องว่าง
                {filteredRooms && ` (${filteredRooms.length} ห้อง)`}
            </h3>
            <p style={{ minHeight: '20px', color: message.color, fontWeight: '500', marginBottom: '20px' }}>{message.text}</p>

            {/* Room List */}
            <div id="roomList">
                
                {isSearching && <p style={{ color: THEME.TEXT_DARK, fontSize: '1.1rem', padding: '20px', border: `1px dashed ${THEME.BORDER}`, borderRadius: '8px', textAlign: 'center' }}>⚙️ กำลังประมวลผลการค้นหา...</p>}

                {filteredRooms === null && !isSearching && 
                    <p style={{color: THEME.TEXT_DARK, fontSize: '1.1rem', padding: '20px', border: `1px dashed ${THEME.BORDER}`, borderRadius: '8px'}}>👆 กรุณากดปุ่ม **"ค้นหาห้องว่าง"** เพื่อแสดงรายการห้องตามเงื่อนไขที่เลือก</p>
                }

                {filteredRooms && filteredRooms.map(room => (
                    <RoomItem 
                        key={room.id}
                        room={room}
                        onBook={onBook}
                        selectedDate={date}
                        selectedStartTime={startTime}
                        selectedEndTime={endTime}
                    />
                ))}
            </div>
        </div>
    );
}

// ----------------------------------------------------------------------
// 🏛️ Main Component: ReservationServicePage (แก้ไข Full-Screen)
// ----------------------------------------------------------------------

const ReservationServicePage: React.FC<ReservationServicePageProps> = ({ onLogout }) => {
    const [activePage, setActivePage] = useState<Page>('reservation');
    const [userInfo, setUserInfo] = useState({ studentId: '789123', name: 'โชคุน' }); 
    const [bookings, setBookings] = useState<Booking[]>(ALL_MOCK_BOOKINGS);

    useEffect(() => {
        const storedStudentId = localStorage.getItem('studentId');
        if (storedStudentId) {
            setUserInfo({ studentId: storedStudentId, name: 'ผู้ใช้งานจริง' });
        } else {
            setUserInfo({ studentId: '789123', name: 'โชคุน' });
        }
    }, []);
    
    const handleBooking = (roomId: number, date: string, time: string) => {
        const room = ALL_ROOMS_MOCK.find(r => r.id === roomId);
        if (!room) return;

        const newBooking: Booking = {
            bookingId: Date.now(), 
            roomName: room.name,
            floor: room.floor,
            date: date,
            time: time,
            status: 'Active',
        };

        setBookings(prevBookings => [newBooking, ...prevBookings]);

        alert(`✅ จองห้อง ${room.name} วันที่ ${date} เวลา ${time} สำเร็จ!`);
        setActivePage('list');
    };

    return (
        // 1. Container หลัก: Full-Screen Cover (ใช้ 100% และซ่อน overflowX)
        <div style={styles.fullScreenContainer}>
            {/* 2. App Shell: จัด Layout Sidebar + Main Content */}
            <div style={styles.appShell}>
                
                {/* 1. Service Menu (ซ้าย) */}
                <aside className="sidebar" style={{ 
                    width: '280px', 
                    padding: '30px 0', 
                    backgroundColor: THEME.SURFACE, 
                    flexShrink: 0, 
                    borderRight: `1px solid ${THEME.BORDER}`,
                    overflowY: 'auto',
                }}>
                    <div style={{ padding: '0 25px', color: THEME.TEXT_LIGHT }}>
                        <h3 style={{ color: THEME.PRIMARY, margin: '0 0 5px 0', fontSize: '1.6rem', fontWeight: '800' }}>
                            SRIPATUM <span style={{ color: THEME.TEXT_LIGHT, fontWeight: '300' }}>Library</span>
                        </h3>
                        <p style={{ margin: '0 0 30px 0', fontSize: '0.9rem', color: THEME.TEXT_DARK }}>Student Study Room Service</p>
                        
                        {/* User Info */}
                        <div style={{ marginBottom: '30px', padding: '15px', backgroundColor: THEME.INPUT_BG, borderRadius: '8px' }}>
                            <p style={{ margin: 0, fontSize: '1.0rem', color: THEME.TEXT_LIGHT, fontWeight: '600' }}>
                                🧑🏻 **{userInfo.name}**
                            </p>
                            <p style={{ margin: '5px 0 0 0', fontSize: '0.9rem', color: THEME.TEXT_DARK }}>
                                ID: {userInfo.studentId}
                            </p>
                        </div>

                        <h4 style={{ color: THEME.TEXT_LIGHT, margin: '0 0 15px 0', fontSize: '1.2rem', fontWeight: '700' }}>เมนูบริการ</h4>
                        
                        {/* Navigations */}
                        <div 
                            onClick={() => setActivePage('reservation')}
                            style={{ 
                                ...styles.menuItem, 
                                backgroundColor: activePage === 'reservation' ? THEME.PRIMARY : 'transparent', 
                                color: activePage === 'reservation' ? 'white' : THEME.TEXT_LIGHT,
                            }}
                        >
                            📅 การจองห้อง
                        </div>
                        <div 
                            onClick={() => setActivePage('list')}
                            style={{ 
                                ...styles.menuItem, 
                                backgroundColor: activePage === 'list' ? THEME.PRIMARY : 'transparent', 
                                color: activePage === 'list' ? 'white' : THEME.TEXT_LIGHT 
                            }}
                        >
                            📜 รายการจองห้อง
                        </div>
                        
                        {/* Logout Button */}
                        <div 
                            onClick={onLogout}
                            style={{ 
                                ...styles.menuItem, 
                                marginTop: '40px', 
                                color: THEME.DANGER, 
                                border: `2px solid ${THEME.DANGER}`, 
                                textAlign: 'center',
                                backgroundColor: 'transparent'
                            }}
                        >
                            🚪 ออกจากระบบ
                        </div>
                    </div>
                </aside>

                {/* 2. Main Content (ขวา) */}
                <main style={{ flex: 1, padding: '40px', backgroundColor: THEME.BACKGROUND, overflowY: 'auto' }}>
                    
                    {activePage === 'reservation' && (
                        <RoomReservationTab onBook={handleBooking} />
                    )}

                    {activePage === 'list' && (
                        <BookingListPage bookings={bookings} />
                    )}

                </main>
            </div>
        </div>
    );
};

export default ReservationServicePage;