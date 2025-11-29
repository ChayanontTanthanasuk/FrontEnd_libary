import React, { useState } from 'react';
import './App.css'; 

// Components ที่จำเป็นต้อง Import
import Header from './components/Header';
import MainSection from './components/MainSection';
import FeatureSection from './components/FeatureSection';
import Footer from './components/Footer';
import SignInPage from './components/SignInPage'; 
import SignUpPage from './components/SignUpPage'; 
import ReservationServicePage from './components/ReservationServicePage'; 
import BookingListPage from './components/BookingListPage'; 

const App: React.FC = () => {
    // State: จัดการการเปลี่ยนหน้าหลัก
    const [currentPage, setCurrentPage] = useState<'home' | 'signIn' | 'signUp' | 'reservation' | 'bookingList'>('home'); 

    // Functions:
    const goToSignIn = () => setCurrentPage('signIn');
    const goToSignUp = () => setCurrentPage('signUp');
    
    const goToHome = () => {
        // เมื่อออกจากระบบ หรือกลับหน้าหลัก ให้ลบ token และกลับไปหน้า 'home'
        localStorage.removeItem('token'); 
        setCurrentPage('home');
    };
    
    // ฟังก์ชันนำทางไปยังหน้า Service
    const goToReservation = () => setCurrentPage('reservation'); 
    const goToBookingList = () => setCurrentPage('bookingList'); 

    // ฟังก์ชันสำหรับสลับเมนู Service ภายใน (ใช้ใน ReservationServicePage และ BookingListPage)
    const handleServiceNavigate = (page: 'reservation' | 'list') => {
        if (page === 'reservation') {
            goToReservation();
        } else {
            goToBookingList();
        }
    };
    
    // Logic การแสดงผลตาม currentPage
    const renderPage = () => {
        if (currentPage === 'reservation') {
            // 1. หน้าการจองห้อง
            return <ReservationServicePage onLogout={goToHome} onNavigate={handleServiceNavigate} />;
        }
        
        if (currentPage === 'bookingList') {
            // 2. หน้า "รายการจองห้อง"
            return <BookingListPage onLogout={goToHome} onNavigate={handleServiceNavigate} />;
        }

        if (currentPage === 'signIn') {
            // 3. หน้า Sign In
            return <SignInPage 
                       onGoBack={goToHome} 
                       onGoToSignUp={goToSignUp}
                       onSignInSuccess={goToReservation} // เข้าสู่ระบบสำเร็จ ไปหน้าจอง
                    />; 
        }
        
        if (currentPage === 'signUp') {
            // 4. หน้า Sign Up
            return <SignUpPage 
                       onGoBack={goToHome} 
                       onSignUpSuccess={goToReservation} // สมัครสำเร็จ ไปหน้าจอง
                    />;
        }
        
        // 5. หน้า Home (Default)
        return (
            <>
                <Header /> 
                <MainSection 
                    onSignInClick={goToSignIn} 
                    onSignUpClick={goToSignUp} 
                /> 
                <FeatureSection />
                <Footer />
            </>
        );
    };

    return (
        <div className="library-app">
          {renderPage()}
        </div>
    );
};

export default App;