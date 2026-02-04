import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/authContext';
import axios from 'axios';

const ManageLeaves = () => {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/leaves/employee/${user._id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (res.data.success) {
          setLeaves(res.data.leaves);
        }
      } catch (error) {
        console.error("Error fetching leaves", error);
      }
    };

    fetchLeaves();
  }, [user._id]);

  const filteredLeaves = leaves.filter(leave =>
    leave.status?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      

      <table className="w-full border-collapse border text-left">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">SNO</th>
            <th className="p-2 border">LEAVE TYPE</th>
            <th className="p-2 border">FROM</th>
            <th className="p-2 border">TO</th>
            <th className="p-2 border">DESCRIPTION</th>
            <th className="p-2 border">APPLIED DATE</th>
            <th className="p-2 border">STATUS</th>
          </tr>
        </thead>
        <tbody>
          {filteredLeaves.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center py-4">No leaves found.</td>
            </tr>
          ) : (
            filteredLeaves.map((leave, index) => (
              <tr key={leave._id} className="hover:bg-gray-100">
                <td className="p-2 border">{index + 1}</td>
                <td className="p-2 border capitalize">{leave.leaveType}</td>
                <td className="p-2 border">{new Date(leave.startDate).toLocaleDateString()}</td>
                <td className="p-2 border">{new Date(leave.endDate).toLocaleDateString()}</td>
                <td className="p-2 border">{leave.reason}</td>
                <td className="p-2 border">{new Date(leave.createdAt).toLocaleDateString()}</td>
                <td className="p-2 border">{leave.status || "Pending"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageLeaves;
