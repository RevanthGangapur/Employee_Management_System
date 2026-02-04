import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ViewEmployee = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/employees/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setEmployee(res.data.employee);
      } catch (err) {
        console.error("Failed to fetch employee", err);
        setEmployee(null); 
      }
    };

    fetchEmployee();
  }, [id]);

  if (employee === null) {
    return <div className="text-center mt-10 text-xl">Failed to load employee data.</div>;
  }

  if (!employee || !employee.userId) return <div className="text-center mt-10 text-xl">Loading...</div>;

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white rounded-lg shadow-md p-8 w-[600px] flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-6">Employee Details</h2>
        <img
          src={employee?.userId?.profileImage ? `http://localhost:5000/uploads/${employee.userId.profileImage}` : '/path/to/default-image.jpg'}
          alt="Profile"
          className="w-40 h-40 rounded-full object-cover mb-6 border-4 border-blue-400"
        />
        <div className="text-left w-full space-y-3">
          <p><span className="font-semibold">Name:</span> {employee.userId.name}</p>
          <p><span className="font-semibold">Employee ID:</span> {employee.employeeId}</p>
          <p><span className="font-semibold">Date of Birth:</span> {new Date(employee.dob).toLocaleDateString()}</p>
          <p><span className="font-semibold">Department:</span> {employee.department.dep_name}</p>
          <p><span className="font-semibold">Salary:</span> ₹{employee.salary}</p>
        </div>
      </div>
    </div>
  );
};

export default ViewEmployee;
