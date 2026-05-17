import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export function LoginModal() {
  const { showLoginModal, setShowLoginModal } = useAuth();
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');

  if (!showLoginModal) return null;

  const openNetlify = (mode: 'login' | 'signup') => {
    const ni = (window as any).netlifyIdentity;
    if (ni) {
      ni.open(mode);
      // netlifyIdentity handles closing via AuthContext's 'login' event
    }
  };

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-5"
      style={{ backgroundColor: 'rgba(25,26,35,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) setShowLoginModal(false); }}
    >
      <div className="w-full max-w-[420px] relative">
        {/* Close button */}
        <button
          onClick={() => setShowLoginModal(false)}
          className="absolute -top-4 -right-4 w-10 h-10 rounded-full font-black text-lg flex items-center justify-center z-10"
          style={{ backgroundColor: '#B9FF66', border: '3px solid #191a23', boxShadow: '2px 2px 0px #191a23' }}
        >
          ✕
        </button>

        <div
          className="bg-white p-8"
          style={{ border: '3px solid #191a23', boxShadow: '5px 5px 0px #191a23' }}
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-black leading-tight" style={{ color: '#191a23' }}>
              Zubayer's <span style={{ backgroundColor: '#B9FF66', padding: '0 4px' }}>Virtual Lab</span>
            </h1>
          </div>

          {/* Tabs */}
          <div className="flex mb-6" style={{ border: '3px solid #191a23', boxShadow: '3px 3px 0px #191a23' }}>
            <button
              onClick={() => setActiveTab('signin')}
              className="flex-1 py-3 font-black text-base transition-all"
              style={{
                backgroundColor: activeTab === 'signin' ? '#191a23' : 'white',
                color: activeTab === 'signin' ? 'white' : '#191a23',
                borderRight: '3px solid #191a23',
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className="flex-1 py-3 font-black text-base transition-all"
              style={{
                backgroundColor: activeTab === 'signup' ? '#191a23' : 'white',
                color: activeTab === 'signup' ? 'white' : '#191a23',
              }}
            >
              Sign Up
            </button>
          </div>

          {/* Sign In */}
          {activeTab === 'signin' && (
            <div>
              <div className="mb-5">
                <label className="block font-black text-sm uppercase mb-2" style={{ letterSpacing: '0.5px' }}>Email</label>
                <input type="email" className="w-full py-3 px-4 text-base" style={{ border: '3px solid #191a23', boxShadow: '2px 2px 0px #191a23', backgroundColor: 'white' }} />
              </div>
              <div className="mb-5">
                <label className="block font-black text-sm uppercase mb-2" style={{ letterSpacing: '0.5px' }}>Password</label>
                <input type="password" className="w-full py-3 px-4 text-base" style={{ border: '3px solid #191a23', boxShadow: '2px 2px 0px #191a23', backgroundColor: 'white' }} />
              </div>
              <div className="text-right -mt-3 mb-5">
                <button onClick={() => openNetlify('login')} className="text-sm font-bold underline" style={{ color: '#191a23' }}>
                  Forgot Password?
                </button>
              </div>
              <button
                onClick={() => openNetlify('login')}
                className="w-full py-3.5 font-black text-base uppercase"
                style={{ backgroundColor: '#191a23', color: 'white', border: '3px solid #191a23', boxShadow: '3px 3px 0px #191a23', letterSpacing: '1px' }}
              >
                Sign In
              </button>
            </div>
          )}

          {/* Sign Up */}
          {activeTab === 'signup' && (
            <div>
              <div className="mb-5">
                <label className="block font-black text-sm uppercase mb-2" style={{ letterSpacing: '0.5px' }}>Name</label>
                <input type="text" className="w-full py-3 px-4 text-base" style={{ border: '3px solid #191a23', boxShadow: '2px 2px 0px #191a23', backgroundColor: 'white' }} />
              </div>
              <div className="mb-5">
                <label className="block font-black text-sm uppercase mb-2" style={{ letterSpacing: '0.5px' }}>Email</label>
                <input type="email" className="w-full py-3 px-4 text-base" style={{ border: '3px solid #191a23', boxShadow: '2px 2px 0px #191a23', backgroundColor: 'white' }} />
              </div>
              <div className="mb-5">
                <label className="block font-black text-sm uppercase mb-2" style={{ letterSpacing: '0.5px' }}>Password</label>
                <input type="password" minLength={6} className="w-full py-3 px-4 text-base" style={{ border: '3px solid #191a23', boxShadow: '2px 2px 0px #191a23', backgroundColor: 'white' }} />
              </div>
              <button
                onClick={() => openNetlify('signup')}
                className="w-full py-3.5 font-black text-base uppercase"
                style={{ backgroundColor: '#191a23', color: 'white', border: '3px solid #191a23', boxShadow: '3px 3px 0px #191a23', letterSpacing: '1px' }}
              >
                Sign Up
              </button>
            </div>
          )}

          <div className="flex items-center my-6 gap-4">
            <div className="flex-1 h-0.5" style={{ backgroundColor: '#191a23' }}></div>
            <span className="font-black text-sm uppercase">or</span>
            <div className="flex-1 h-0.5" style={{ backgroundColor: '#191a23' }}></div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {[
              {
                label: 'Google',
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                ),
              },
              {
                label: 'Facebook',
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                ),
              },
            ].map(({ label, icon }) => (
              <button
                key={label}
                onClick={() => openNetlify('login')}
                className="flex-1 py-3 font-black text-sm flex items-center justify-center gap-2"
                style={{ backgroundColor: 'white', border: '3px solid #191a23', boxShadow: '2px 2px 0px #191a23' }}
              >
                {icon}
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
