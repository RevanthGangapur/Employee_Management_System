import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const userContext = createContext();

const AuthContext = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isVerifying, setIsVerifying] = useState(true);
  

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const response = await axios.get('http://localhost:5000/api/auth/verify', {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          if (response.data.success) {
            setUser(response.data.user);
          } else {
            setUser(null);
            
          }
        } else {
          setIsVerifying(false);
        }
      } catch (error) {
        // Handle specific error cases, e.g., invalid token
        if (error.response?.status === 401) {
          setUser(null);
          
        } else {
          // Handle other errors (e.g., network error, server error)
          console.error('Verification error:', error);
          setUser(null); // Consider if you want to set user to null on other errors
        }
      } finally {
        setIsVerifying(false);
      }
    };

    verifyUser();
  }, []);
  
  


  const login = (user) => {
    setUser(user)
  };

  const logout = () => {
    setUser(null)
    localStorage.removeItem("token")
  };

  return (
    <userContext.Provider value={{ user, login, logout,isVerifying }}>
      {children}
    </userContext.Provider>
  );
};

export const useAuth=()=> useContext(userContext)

export default AuthContext