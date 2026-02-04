import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaBuilding,
  FaCalendarAlt,
  FaTachometerAlt,
  FaCog,
  FaUser,
} from 'react-icons/fa';
import { useAuth } from '../../context/authContext';

const AdminSidebar = () => {
  const { user } = useAuth();

  return (
    <div className="bg-gray-800 text-white h-screen fixed left-0 top-0 bottom-0 w-64">
      <div className="bg-teal-600 h-12 flex items-center justify-center">
        <h3 className="text-2xl font-pacific">Employee MS</h3>
      </div>
      <div className="flex flex-col p-4 space-y-4">
        <NavLink
          to="/employee-dashboard"
          className={({ isActive }) =>
            `flex items-center space-x-3 p-2 rounded ${
              isActive ? 'bg-teal-700 text-white' : 'hover:bg-teal-700'
            }`
          }
          end
        >
          <FaTachometerAlt />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to={`/employee-dashboard/profile/${user._id}`}
          className={({ isActive }) =>
            `flex items-center space-x-3 p-2 rounded ${
              isActive ? 'bg-teal-700 text-white' : 'hover:bg-teal-700'
            }`
          }
          end
        >
          <FaUser />
          <span>Profile</span>
        </NavLink>

        <NavLink
          to="/employee-dashboard/department"
          className={({ isActive }) =>
            `flex items-center space-x-3 p-2 rounded ${
              isActive ? 'bg-teal-700 text-white' : 'hover:bg-teal-700'
            }`
          }
          end
        >
          <FaBuilding />
          <span>Department</span>
        </NavLink>

        <NavLink
          to="/employee-dashboard/leaves"
          className={({ isActive }) =>
            `flex items-center space-x-3 p-2 rounded ${
              isActive ? 'bg-teal-700 text-white' : 'hover:bg-teal-700'
            }`
          }
          end
        >
          <FaCalendarAlt />
          <span>Leave</span>
        </NavLink>

        <NavLink
          to="/employee-dashboard/settings"
          className={({ isActive }) =>
            `flex items-center space-x-3 p-2 rounded ${
              isActive ? 'bg-teal-700 text-white' : 'hover:bg-teal-700'
            }`
          }
          end
        >
          <FaCog />
          <span>Settings</span>
        </NavLink>

      </div>
    </div>
  );
};

export default AdminSidebar;
