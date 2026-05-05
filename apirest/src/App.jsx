import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Users from './pages/Users';
import Settings from './pages/Settings';
import Chat from './pages/Chat';

function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
      const theme = localStorage.getItem('theme');
      if (theme === 'dark') {
          document.documentElement.classList.add('dark');
          setDark(true);
      }
  }, [])

  const toggleDark = () => {
      if (dark) {
          document.documentElement.classList.remove('dark');
          localStorage.setItem('theme', 'light');
      } else {
          document.documentElement.classList.add('dark');
          localStorage.setItem('theme', 'dark');
      }
      setDark(!dark);
  };
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition"> 
        <Navbar toggleDark={toggleDark} dark={dark} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;