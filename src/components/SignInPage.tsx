import React, { useState } from 'react';
import Button from './Button'; 
import logo from '../assets/logo.png'; 
import librarySign from '../assets/library-sign.jpg'; 

// กำหนด Type ของ Props สำหรับ SignInPage (อัปเดตตาม App.tsx ล่าสุด)
interface SignInPageProps {
    onGoBack: () => void; // ฟังก์ชันสำหรับกลับหน้าหลัก
    onGoToSignUp: () => void; // ฟังก์ชันสำหรับไปหน้า Sign Up
    onSignInSuccess: () => void; // ฟังก์ชันเมื่อเข้าสู่ระบบสำเร็จ (ไปหน้า Service)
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

const SignInPage: React.FC<SignInPageProps> = ({ onGoBack, onGoToSignUp, onSignInSuccess }) => {
    // 1. State สำหรับเก็บค่า Input และ Message
    const [studentId, setStudentId] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState<{ text: string, color: string }>({ text: '', color: 'transparent' });
    const [isLoading, setIsLoading] = useState(false);

    const handleInputFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        e.target.style.borderColor = 'var(--color-primary)';
    };

    const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        e.target.style.borderColor = 'var(--color-border)';
    };

    const handleCreateAccount = onGoToSignUp; // ใช้ Prop ที่ส่งมาจาก App.tsx

    // 3. ฟังก์ชันสำหรับ Sign In และเรียก API
    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault(); // ป้องกันการ reload หน้าจอ

        if (!studentId || !password) {
            setMessage({ text: "กรุณากรอก ID Card และ Password ให้ครบถ้วน", color: "red" });
            return;
        }

        setIsLoading(true);
        setMessage({ text: "กำลังเข้าสู่ระบบ...", color: "var(--color-primary)" });

        try {
            const response = await fetch("https://library-project-01.onrender.com/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ studentId, password })
            });

            const data = await response.json();

            if (response.ok) {
                // 4. บันทึกข้อมูลและเปลี่ยนหน้าเมื่อสำเร็จ
                localStorage.setItem("token", data.token);
                localStorage.setItem("studentId", studentId);

                setMessage({ text: "เข้าสู่ระบบสำเร็จ กำลังเข้าสู่หน้าบริการ...", color: "green" });

                // หน่วงเวลา 1 วินาที ก่อนเปลี่ยนหน้า
                setTimeout(() => {
                    onSignInSuccess(); // เปลี่ยนไปหน้า Service Page
                }, 1000);
            } else {
                setMessage({ text: data.message || "รหัสนักศึกษาหรือรหัสผ่านไม่ถูกต้อง", color: "red" });
            }
        } catch (error) {
            console.error("Login error:", error);
            setMessage({ text: "เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์", color: "red" });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{
            display: 'flex',
            minHeight: '100vh',
            backgroundColor: 'var(--color-background)', 
        }}>
            {/* ส่วนซ้าย: แบบฟอร์ม Sign In */}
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
                    // ... styles ...
                    style={{ 
                      position: 'absolute', top: '20px', left: '20px',
                      background: 'none', border: '1px solid white', color: 'white',
                      padding: '8px 15px', borderRadius: '6px', cursor: 'pointer',
                      fontSize: '0.9rem', fontWeight: '600', transition: 'all 0.2s'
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
                    maxWidth: '400px', 
                    width: '100%',
                    textAlign: 'center',
                    position: 'relative', 
                    zIndex: 1, 
                }}>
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
                    }}>Sign In To Library</h2>

                    {/* ฟอร์ม: ผูก onSubmit เข้ากับ handleSignIn */}
                    <form onSubmit={handleSignIn}> 
                        <div style={{ marginBottom: '20px' }}>
                            <input
                                type="text"
                                placeholder="ID Card"
                                value={studentId} // <<<--- ผูกกับ State
                                onChange={(e) => setStudentId(e.target.value)} // <<<--- อัปเดต State
                                style={inputStyle}
                                onFocus={handleInputFocus}
                                onBlur={handleInputBlur}
                                disabled={isLoading}
                            />
                            <input
                                type="password"
                                placeholder="Password"
                                value={password} // <<<--- ผูกกับ State
                                onChange={(e) => setPassword(e.target.value)} // <<<--- อัปเดต State
                                style={{ ...inputStyle, marginBottom: '0' }}
                                onFocus={handleInputFocus}
                                onBlur={handleInputBlur}
                                disabled={isLoading}
                            />
                        </div>

                        {/* Message Box */}
                        <div style={{ 
                            marginBottom: '15px', 
                            height: '20px', 
                            fontSize: '0.9rem', 
                            color: message.color,
                            fontWeight: '500' 
                        }}>
                            {message.text}
                        </div>

                        {/* Sign In Button (ใช้ type="submit" เพื่อให้ฟอร์มทำงาน) */}
                        <Button text={isLoading ? "Loading..." : "SIGN IN"} onClick={() => {}} /> 
                    </form>

                    {/* Create New Account Button */}
                    <button
                        onClick={handleCreateAccount}
                        style={{
                            marginTop: '25px',
                            padding: '12px 25px',
                            backgroundColor: 'transparent',
                            color: 'var(--color-primary)',
                            border: '1px solid var(--color-primary)',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            width: '100%',
                            transition: 'all 0.2s',
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.backgroundColor = 'var(--color-primary)';
                            e.currentTarget.style.color = 'white';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = 'var(--color-primary)';
                        }}
                        disabled={isLoading}
                    >
                        Create new account
                    </button>
                </div>
            </div>

            {/* ส่วนขวา: รูปภาพพื้นหลัง (โค้ดเดิม) */}
            <div style={{
                flex: 1.5, backgroundImage: `url(${librarySign})`, backgroundSize: 'cover',
                backgroundPosition: 'center', display: 'flex', flexDirection: 'column',
                justifyContent: 'center', alignItems: 'center', padding: '2rem',
                textAlign: 'center', color: 'white', textShadow: '0 2px 4px rgba(0, 0, 0, 0.4)',
                position: 'relative',
            }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.4)' }}></div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '20px', lineHeight: '1.2', fontWeight: 'bold' }}>Easy Study Space Reservation</h1>
                    <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>An easy way to book a library seat or room, making studying simple & organized.</p>
                </div>
            </div>
        </div>
    );
};

export default SignInPage;