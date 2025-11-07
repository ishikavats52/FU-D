import { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isGuest, setIsGuest] = useState(false);
  const navigate = useNavigate();

  const initializeAuth = async () => {
    setLoading(true);
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    const storedIsGuest = localStorage.getItem('isGuest');
    const storedGuestToken = localStorage.getItem('guestToken');
    
    if (storedIsGuest === 'true') {
      setIsGuest(true);
      setUser(null);
      if (!storedGuestToken) {
        const newGuestToken = generateGuestToken();
        setToken(newGuestToken);
        localStorage.setItem('guestToken', newGuestToken);
      } else {
        setToken(storedGuestToken);
      }
    } else if (storedToken && storedUser) {
      try {
        const decoded = jwtDecode(storedToken);
        
        if (decoded.exp * 1000 > Date.now()) {
          setToken(storedToken);
          try {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            setIsGuest(false);
          } catch (parseError) {
            console.error('Failed to parse user data', parseError);
            logout();
          }
        } else {
          logout();
        }
      } catch (error) {
        console.error('Token validation error:', error);
        logout();
      }
    } else {
      setUser(null);
      setToken(null);
      setIsGuest(false);
    }
    setLoading(false);
  };

  useEffect(() => {
    initializeAuth();
    
    const handleStorageChange = (e) => {
      if (e.key === 'token' || e.key === 'user') {
        initializeAuth();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const login = (newToken, userData) => {
    try {
      const decoded = jwtDecode(newToken);

      if (decoded.exp * 1000 > Date.now()) {
        localStorage.setItem('token', newToken);
        localStorage.setItem('user', JSON.stringify(userData));
        setToken(newToken);
        setUser(userData);
        
        // Check for pending checkout
        const checkoutData = localStorage.getItem('checkoutData');
        if (checkoutData) {
          localStorage.removeItem('checkoutData');
          navigate('/checkout');
        } else {
          navigate('/');
        }
      } else {
        throw new Error('Token is expired');
      }
    } catch (error) {
      console.error('Login error:', error);
      logout();
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('isGuest');
    setToken(null);
    setUser(null);
    setIsGuest(false);
    navigate('/login');
  };

  const generateGuestToken = () => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2);
    return `guest_${timestamp}_${random}`;
  };

  const continueAsGuest = () => {
    const guestToken = generateGuestToken();
    setIsGuest(true);
    setUser(null);
    setToken(guestToken);
    // Save the guest status and token
    localStorage.setItem('isGuest', 'true');
    localStorage.setItem('guestToken', guestToken);
    // Clear any existing auth data
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const isAuthenticated = () => {
    if (isGuest) {
      return !!localStorage.getItem('guestToken');
    }
    return !!user && !!token;
  };

  const getAuthHeaders = () => {
    if (isGuest) {
      const guestToken = localStorage.getItem('guestToken');
      return guestToken ? { 'Authorization': `Guest ${guestToken}` } : {};
    }
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      loading, 
      login, 
      logout, 
      initializeAuth,
      continueAsGuest,
      isGuest,
      isAuthenticated,
      getAuthHeaders
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};