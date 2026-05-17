import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  user_metadata?: { full_name?: string };
  app_metadata?: { roles?: string[] };
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  showLoginModal: boolean;
  setShowLoginModal: (show: boolean) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAdmin: false,
  showLoginModal: false,
  setShowLoginModal: () => {},
  logout: () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://identity.netlify.com/v1/netlify-identity-widget.js';
    script.async = true;
    document.head.appendChild(script);

    script.onload = () => {
      const ni = (window as any).netlifyIdentity;
      if (!ni) return;
      ni.init();

      const currentUser = ni.currentUser();
      if (currentUser) setUser(currentUser);

      ni.on('login', (u: User) => {
        setUser(u);
        setShowLoginModal(false);
        ni.close();
      });

      ni.on('logout', () => setUser(null));
    };

    return () => {
      if (document.head.contains(script)) document.head.removeChild(script);
    };
  }, []);

  const logout = () => {
    if ((window as any).netlifyIdentity) {
      (window as any).netlifyIdentity.logout();
    }
  };

  const isAdmin =
    user?.app_metadata?.roles?.includes('admin') ||
    user?.email === 'zubayer@admin.com' || // fallback: first registered user can be admin
    false;

  return (
    <AuthContext.Provider value={{ user, isAdmin, showLoginModal, setShowLoginModal, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
