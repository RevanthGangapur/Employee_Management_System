import React, { useEffect, useState } from 'react';
import axios from 'axios';

// Approve/Reject Buttons
const LeaveButtons = ({ Id, refreshData }) => {
  const updateStatus = async (status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/leaves/update-status/${Id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      refreshData(); // refresh after update
    } catch (error) {
      alert('Failed to update status.');
      console.error(error);
    }
  };

  return (
    <div className="flex gap-2">
      <button
        className="bg-green-500 text-white px-2 py-1 rounded text-xs"
        onClick={() => updateStatus('Approved')}
      >
        Approve
      </button>
      <button
        className="bg-red-500 text-white px-2 py-1 rounded text-xs"
        onClick={() => updateStatus('Rejected')}
      >
        Reject
      </button>
    </div>
  );
};

const Table = () => {
  const [leaves, setLeaves] = useState([]);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const fetchLeaves = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/leaves/all', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.data.success) {
        let sno = 1;
        const data = response.data.leaves.map((leave) => {
          return {
            _id: leave._id,
            sno: sno++,
            employeeId: leave.employeeId?.employeeId || 'N/A',
            name: leave.employeeName || 'N/A',
            leaveType: leave.leaveType || 'N/A',
            department: leave.departmentName || 'N/A',
            from: new Date(leave.startDate).toLocaleDateString(), // Format start date
            to: new Date(leave.endDate).toLocaleDateString(),     // Format end date
            status: leave.status || 'Pending',
            action: (
              <LeaveButtons
                Id={leave._id}
                refreshData={fetchLeaves}
                currentStatus={leave.status}
              />
            ),
          };
        });
        setLeaves(data);
      }
    } catch (error) {
      console.error("Error fetching leaves:", error);
      alert('Failed to fetch Leaves. Check console for details.');
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const filteredLeaves = leaves.filter((leave) => {
    return (
      leave.department.toLowerCase().includes(search.toLowerCase()) &&
      (filterStatus ? leave.status === filterStatus : true)
    );
  });

  return (
    <div className="p-6">
      <div className="text-center mb-4">
        <h3 className="text-2xl font-bold">Manage Leaves</h3>
      </div>

      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search by Department"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-1 border rounded"
        />
        <div className="flex gap-2">
          <button
            className="bg-orange-500 text-white px-3 py-1 rounded text-sm"
            onClick={() => setFilterStatus('Pending')}
          >
            Pending
          </button>
          <button
            className="bg-green-500 text-white px-3 py-1 rounded text-sm"
            onClick={() => setFilterStatus('Approved')}
          >
            Approved
          </button>
          <button
            className="bg-red-500 text-white px-3 py-1 rounded text-sm"
            onClick={() => setFilterStatus('Rejected')}
          >
            Rejected
          </button>
          <button
            className="bg-gray-300 px-3 py-1 rounded text-sm"
            onClick={() => setFilterStatus('')}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="overflow-auto rounded shadow border">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gray-100 text-sm text-left">
              <th className="p-2">#</th>
              <th className="p-2">Employee ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Leave Type</th>
              <th className="p-2">Department</th>
              <th className="p-2">From</th>
              <th className="p-2">To</th>
              <th className="p-2">Status</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeaves.length > 0 ? (
              filteredLeaves.map((leave) => (
                <tr key={leave._id} className="text-sm border-t">
                  <td className="p-2">{leave.sno}</td>
                  <td className="p-2">{leave.employeeId}</td>
                  <td className="p-2">{leave.name}</td>
                  <td className="p-2">{leave.leaveType}</td>
                  <td className="p-2">{leave.department}</td>
                  <td className="p-2">{leave.from}</td>
                  <td className="p-2">{leave.to}</td>
                  <td
                    className={`p-2 font-semibold ${
                      leave.status === 'Approved'
                        ? 'text-green-600'
                        : leave.status === 'Rejected'
                        ? 'text-red-600'
                        : 'text-yellow-600'
                    }`}
                  >
                    {leave.status}
                  </td>
                  <td className="p-2">{leave.action}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center p-4 text-gray-500">
                  No leave requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;