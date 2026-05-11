import { useState, useEffect } from "react";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/DashBoard";

function App() {
  const [user, setUser] = useState(null);

  // ใช้ useEffect เช็ค localStorage ทันทีที่เปิดหน้าเว็บ
  useEffect(() => {
    const savedEmail = localStorage.getItem("userEmail");
    if (savedEmail) {
      setUser(savedEmail); // ถ้ามีข้อมูล ให้ล็อคอินค้างไว้เลย
    }
  }, []);

  const handleLogin = (email) => {
    setUser(email);
    localStorage.setItem("userEmail", email); // เก็บลง storage
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("userEmail"); // เคลียร์ลิ้นชัก
  };

  return (
    <div className="min-h-screen bg-sky-100 flex items-center justify-center">
      {user ? (
        <Dashboard email={user} onLogout={handleLogout} />
      ) : (
        <LoginForm onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
