import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, setShowLoginModal, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getUserInitial = () => {
    if (!user) return '';
    const name = user.user_metadata?.full_name || user.email;
    return name.charAt(0).toUpperCase();
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-[#fafafa] transition-shadow duration-300 ${isScrolled ? 'shadow-md' : ''}`}
      style={{ height: '70px' }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="font-black text-lg md:text-2xl text-black">Zubayer's</span>
          <span className="font-black text-lg md:text-2xl" style={{ color: '#B9FF66' }}>Virtual Lab</span>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <a href="#home" className="hidden sm:block text-black hover:opacity-70 transition-opacity font-medium">Home</a>

          {user ? (
            <div className="flex items-center gap-2 md:gap-3">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-xs font-black text-black leading-tight">
                  {user.user_metadata?.full_name || 'User'}
                </span>
                <span className="text-xs text-gray-500 leading-tight">{user.email}</span>
              </div>
              <div className="relative group">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-black text-base cursor-pointer"
                  style={{
                    backgroundColor: '#B9FF66',
                    border: '3px solid #191a23',
                    boxShadow: '2px 2px 0px #191a23',
                    color: '#191a23',
                  }}
                >
                  {getUserInitial()}
                </div>
                <div className="absolute right-0 top-12 hidden group-hover:block z-50">
                  <div
                    className="bg-white py-1 min-w-[140px]"
                    style={{ border: '3px solid #191a23', boxShadow: '3px 3px 0px #191a23' }}
                  >
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 font-black text-sm hover:bg-[#fafafa] transition-colors"
                      style={{ color: '#191a23' }}
                    >
                      🚪 Logout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowLoginModal(true)}
              className="px-4 md:px-6 py-2 border-2 border-black rounded-full bg-transparent text-black hover:bg-black hover:text-white transition-all duration-300 text-sm md:text-base font-bold"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
