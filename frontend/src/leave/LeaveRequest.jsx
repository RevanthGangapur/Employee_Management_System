import React, { useState } from 'react';
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LeaveRequest = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [leave, setLeave] = useState({
    userId: user._id,
    leaveType: '',
    fromDate: '',
    toDate: '',
    reason: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLeave((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:5000/api/leaves/add',
        leave,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        navigate('/employee-dashboard/leaves');
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error);
      } else {
        alert("Server error while submitting leave.");
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Request for Leave</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-600 mb-1">Leave Type</label>
          <select
            name="leaveType"
            value={leave.leaveType}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="">Select Leave Type</option>
<option value="Sick Leave">Sick Leave</option>
<option value="Casual Leave">Casual Leave</option>
<option value="Earned Leave">Earned Leave</option>

          </select>
        </div>

        <div className="flex space-x-4">
          <div className="flex-1">
            <label className="block text-gray-600 mb-1">From Date</label>
            <input
              type="date"
              name="fromDate"
              value={leave.fromDate}
              onChange={handleChange}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <div className="flex-1">
            <label className="block text-gray-600 mb-1">To Date</label>
            <input
              type="date"
              name="toDate"
              value={leave.toDate}
              onChange={handleChange}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-600 mb-1">Reason</label>
          <textarea
            name="reason"
            rows="3"
            value={leave.reason}
            onChange={handleChange}
            placeholder="Enter reason for leave"
            className="w-full p-2 border rounded resize-none focus:outline-none focus:ring-2 focus:ring-teal-500"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-md transition-colors"
        >
          Submit Leave Request
        </button>
      </form>
    </div>
    
  );
};

export default LeaveRequest;
