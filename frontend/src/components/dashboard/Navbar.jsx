import React from "react";
import { useAuth } from "../../context/authContext.jsx";
const Navbar = () => {
  const { user,logout } = useAuth(); // ✅ Include logout
  
  return (
    <div className='flex justify-between items-center px-4 h-12 bg-teal-600 text-white'>
      <p>Welcome {user ? user.name : "Guest"}</p>
      {user && <button onClick={logout} className='bg-red-500 px-3 py-1 rounded'>Logout</button>}
    </div>
  );
};

export default Navbar;
