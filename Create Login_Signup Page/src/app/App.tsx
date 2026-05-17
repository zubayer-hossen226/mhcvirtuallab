import { useState, useEffect } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Load Netlify Identity script
    const script = document.createElement('script');
    script.src = 'https://identity.netlify.com/v1/netlify-identity-widget.js';
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      if ((window as any).netlifyIdentity) {
        const netlifyIdentity = (window as any).netlifyIdentity;
        netlifyIdentity.init();
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    // Check if Netlify Identity is available
    if (typeof window !== 'undefined' && (window as any).netlifyIdentity) {
      const netlifyIdentity = (window as any).netlifyIdentity;

      // Check current user
      const currentUser = netlifyIdentity.currentUser();
      if (currentUser) {
        setUser(currentUser);
      }

      // Listen for login
      netlifyIdentity.on('login', (user: any) => {
        setUser(user);
        setTimeout(() => {
          window.location.href = '/';
        }, 500);
      });

      // Listen for logout
      netlifyIdentity.on('logout', () => {
        setUser(null);
      });
    }
  }, []);

  const handleSignIn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if ((window as any).netlifyIdentity) {
      (window as any).netlifyIdentity.open('login');
    }
  };

  const handleSignUp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if ((window as any).netlifyIdentity) {
      (window as any).netlifyIdentity.open('signup');
    }
  };

  const handleSocialLogin = () => {
    if ((window as any).netlifyIdentity) {
      (window as any).netlifyIdentity.open('login');
    }
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to log out?')) {
      if ((window as any).netlifyIdentity) {
        (window as any).netlifyIdentity.logout();
      }
    }
  };

  const getUserInitial = () => {
    if (!user) return '';
    const name = user.user_metadata?.full_name || user.email;
    return name.charAt(0).toUpperCase();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5" style={{ backgroundColor: '#fafafa' }}>
      {/* User Badge */}
      {user && (
        <div
          onClick={handleLogout}
          className="fixed top-5 right-5 w-12 h-12 rounded-full flex items-center justify-center font-black text-xl cursor-pointer z-50"
          style={{
            backgroundColor: '#B9FF66',
            border: '3px solid #191a23',
            boxShadow: '3px 3px 0px rgba(25, 26, 35, 1)',
            color: '#191a23'
          }}
        >
          {getUserInitial()}
        </div>
      )}

      {/* Login Card */}
      <div className="w-full max-w-[420px]">
        <div
          className="bg-white p-10 md:p-8"
          style={{
            border: '3px solid #191a23',
            boxShadow: '3px 3px 0px rgba(25, 26, 35, 1)'
          }}
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-black leading-tight" style={{ color: '#191a23' }}>
              Zubayer's <span style={{ backgroundColor: '#B9FF66', padding: '0 4px' }}>Virtual Lab</span>
            </h1>
          </div>

          {/* Tabs */}
          <div
            className="flex mb-6"
            style={{
              border: '3px solid #191a23',
              boxShadow: '3px 3px 0px rgba(25, 26, 35, 1)'
            }}
          >
            <button
              onClick={() => setActiveTab('signin')}
              className="flex-1 py-3 font-black text-base transition-all"
              style={{
                backgroundColor: activeTab === 'signin' ? '#191a23' : 'white',
                color: activeTab === 'signin' ? 'white' : '#191a23',
                borderRight: '3px solid #191a23'
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className="flex-1 py-3 font-black text-base transition-all"
              style={{
                backgroundColor: activeTab === 'signup' ? '#191a23' : 'white',
                color: activeTab === 'signup' ? 'white' : '#191a23'
              }}
            >
              Sign Up
            </button>
          </div>

          {/* Sign In Form */}
          {activeTab === 'signin' && (
            <form onSubmit={handleSignIn}>
              <div className="mb-5">
                <label className="block font-black text-sm uppercase mb-2" style={{ letterSpacing: '0.5px' }}>
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full py-3 px-4 text-base font-normal"
                  style={{
                    border: '3px solid #191a23',
                    boxShadow: '2px 2px 0px rgba(25, 26, 35, 1)',
                    backgroundColor: 'white'
                  }}
                />
              </div>
              <div className="mb-5">
                <label className="block font-black text-sm uppercase mb-2" style={{ letterSpacing: '0.5px' }}>
                  Password
                </label>
                <input
                  type="password"
                  required
                  className="w-full py-3 px-4 text-base font-normal"
                  style={{
                    border: '3px solid #191a23',
                    boxShadow: '2px 2px 0px rgba(25, 26, 35, 1)',
                    backgroundColor: 'white'
                  }}
                />
              </div>
              <div className="text-right -mt-3 mb-5">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if ((window as any).netlifyIdentity) {
                      (window as any).netlifyIdentity.open('login');
                    }
                  }}
                  className="text-sm font-bold underline"
                  style={{ color: '#191a23' }}
                >
                  Forgot Password?
                </a>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 font-black text-base uppercase transition-all hover:translate-x-[-2px] hover:translate-y-[-2px]"
                style={{
                  backgroundColor: '#191a23',
                  color: 'white',
                  border: '3px solid #191a23',
                  boxShadow: '3px 3px 0px rgba(25, 26, 35, 1)',
                  letterSpacing: '1px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = '#191a23';
                  e.currentTarget.style.boxShadow = '5px 5px 0px rgba(25, 26, 35, 1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#191a23';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.boxShadow = '3px 3px 0px rgba(25, 26, 35, 1)';
                }}
              >
                Sign In
              </button>
            </form>
          )}

          {/* Sign Up Form */}
          {activeTab === 'signup' && (
            <form onSubmit={handleSignUp}>
              <div className="mb-5">
                <label className="block font-black text-sm uppercase mb-2" style={{ letterSpacing: '0.5px' }}>
                  Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full py-3 px-4 text-base font-normal"
                  style={{
                    border: '3px solid #191a23',
                    boxShadow: '2px 2px 0px rgba(25, 26, 35, 1)',
                    backgroundColor: 'white'
                  }}
                />
              </div>
              <div className="mb-5">
                <label className="block font-black text-sm uppercase mb-2" style={{ letterSpacing: '0.5px' }}>
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full py-3 px-4 text-base font-normal"
                  style={{
                    border: '3px solid #191a23',
                    boxShadow: '2px 2px 0px rgba(25, 26, 35, 1)',
                    backgroundColor: 'white'
                  }}
                />
              </div>
              <div className="mb-5">
                <label className="block font-black text-sm uppercase mb-2" style={{ letterSpacing: '0.5px' }}>
                  Password
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  className="w-full py-3 px-4 text-base font-normal"
                  style={{
                    border: '3px solid #191a23',
                    boxShadow: '2px 2px 0px rgba(25, 26, 35, 1)',
                    backgroundColor: 'white'
                  }}
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 font-black text-base uppercase transition-all hover:translate-x-[-2px] hover:translate-y-[-2px]"
                style={{
                  backgroundColor: '#191a23',
                  color: 'white',
                  border: '3px solid #191a23',
                  boxShadow: '3px 3px 0px rgba(25, 26, 35, 1)',
                  letterSpacing: '1px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = '#191a23';
                  e.currentTarget.style.boxShadow = '5px 5px 0px rgba(25, 26, 35, 1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#191a23';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.boxShadow = '3px 3px 0px rgba(25, 26, 35, 1)';
                }}
              >
                Sign Up
              </button>
            </form>
          )}

          {/* Divider */}
          <div className="flex items-center my-6 gap-4">
            <div className="flex-1 h-0.5" style={{ backgroundColor: '#191a23' }}></div>
            <span className="font-black text-sm uppercase">or</span>
            <div className="flex-1 h-0.5" style={{ backgroundColor: '#191a23' }}></div>
          </div>

          {/* Social Buttons */}
          <div className="flex flex-col md:flex-row gap-3">
            <button
              onClick={handleSocialLogin}
              className="flex-1 py-3 font-black text-sm flex items-center justify-center gap-2 transition-all hover:translate-x-[-1px] hover:translate-y-[-1px]"
              style={{
                backgroundColor: 'white',
                border: '3px solid #191a23',
                boxShadow: '2px 2px 0px rgba(25, 26, 35, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#fafafa';
                e.currentTarget.style.boxShadow = '3px 3px 0px rgba(25, 26, 35, 1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.boxShadow = '2px 2px 0px rgba(25, 26, 35, 1)';
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button
              onClick={handleSocialLogin}
              className="flex-1 py-3 font-black text-sm flex items-center justify-center gap-2 transition-all hover:translate-x-[-1px] hover:translate-y-[-1px]"
              style={{
                backgroundColor: 'white',
                border: '3px solid #191a23',
                boxShadow: '2px 2px 0px rgba(25, 26, 35, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#fafafa';
                e.currentTarget.style.boxShadow = '3px 3px 0px rgba(25, 26, 35, 1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.boxShadow = '2px 2px 0px rgba(25, 26, 35, 1)';
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}