import React from 'react';
import { useAuth } from '../context/authContext.jsx';
import AdminSidebar from '../components/dashboard/AdminSideBar.jsx';
import Navbar from '../components/dashboard/Navbar.jsx';
import AdminSummary from '../components/dashboard/AdminSummary.jsx';
import EmployeeSideBar from '../components/dashboard/EmployeeSideBar.jsx'
import { Outlet } from 'react-router-dom';


const EmployeeDashboard = () => {
  return (
    <div className='flex'>
      <EmployeeSideBar />
      <div className='flex-1 ml-64 bg-gray-100 h-screen'>
        <Navbar />
        <Outlet/>
      </div>
    </div>
  )
}

export default EmployeeDashboard