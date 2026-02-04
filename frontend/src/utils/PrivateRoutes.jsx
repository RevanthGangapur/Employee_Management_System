import React from 'react';
import { useAuth } from '../context/authContext.jsx';
import { Navigate } from 'react-router-dom';
const PrivateRoutes = ({ children }) => {
  const { user, isVerifying } = useAuth();

  if (isVerifying) {
    <div>Loading .....</div>;
  }

  return user ? children : <Navigate to="/login" />;
};

export default PrivateRoutes;