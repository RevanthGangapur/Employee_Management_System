import React from 'react'
import { Link } from 'react-router-dom'
import ManageLeaves from './ManageLeaves.jsx'
const LeaveList = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="text-center mb-6">
        <h3 className="text-3xl font-bold text-gray-800">Manage Leaves</h3>
      </div>

      <div className="flex justify-between items-center bg-white p-4 rounded shadow-md mb-4">
        <input
          type="text"
          placeholder="Search By Leave Discribtion"
          
          className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500 w-full max-w-md"
        />
        <Link
          to="/employee-dashboard/add-leave"
          className="ml-4 bg-teal-600 text-white px-5 py-2 rounded hover:bg-teal-700 transition duration-200"
        >
          Add New Leave
        </Link>
      </div>
      <ManageLeaves></ManageLeaves>
      </div>


  )
}

export default LeaveList