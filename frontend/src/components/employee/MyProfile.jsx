import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const Employee = () => {
  const { employeeId } = useParams(); 
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/employees/${employeeId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setEmployee(res.data.employee);
      } catch (err) {
        console.error("Failed to fetch employee", err);
      }
    };

    fetchEmployee();
  }, [employeeId]); 

  if (!employee) return <div className="text-center mt-10 text-xl">Loading...</div>;

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white rounded-lg shadow-md p-8 w-[600px] flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-6">Employee Details</h2>
        <img
          src={`http://localhost:5000/uploads/${employee.profileImage}`} 
          alt="Profile"
          className="w-40 h-40 rounded-full object-cover mb-6 border-4 border-blue-400"
        />
        <div className="text-left w-full space-y-3">
          <p><span className="font-semibold">Name:</span> {employee.name}</p>
          <p><span className="font-semibold">Employee ID:</span> {employee.employeeId}</p>
          <p><span className="font-semibold">Date of Birth:</span> {new Date(employee.dob).toLocaleDateString()}</p>
          <p><span className="font-semibold">Department:</span> {employee.department?.dep_name}</p>
          <p><span className="font-semibold">Salary:</span> ₹{employee.salary}</p>
        </div>
      </div>
    </div>
  );
};

export default Employee;

