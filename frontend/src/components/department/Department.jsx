import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { column, DepartmentButton } from '../../utils/DepartmentHeler';
import axios from 'axios';

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [filteredDepartments, setFilteredDepartments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchDepartment = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/department', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.data.success) {
        let sno = 1;
        const data = response.data.departments.map((dep) => ({
          _id: dep._id,
          sno: sno++,
          dep_name: dep.dep_name,
          action: (
            <DepartmentButton
              onEdit={() => handleEdit(dep)}
              onDelete={() => handleDelete(dep._id)}
            />
          )
        }));

        setDepartments(data);
        setFilteredDepartments(data);
      }
    } catch (error) {
      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        window.location.href = "/login";
      } else {
        alert("Failed to fetch departments.");
      }
    }
  };

  const handleEdit = async (dep) => {
    const newName = prompt("Enter new department name:", dep.dep_name);
    if (newName) {
      try {
        await axios.put(`http://localhost:5000/api/department/${dep._id}`, {
          dep_name: newName,
          description: dep.description
        }, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        fetchDepartment();
      } catch (error) {
        if (error.response?.status === 401) {
          alert("Session expired. Please login again.");
          localStorage.removeItem("token");
          window.location.href = "/login";
        } else {
          alert("Failed to update department.");
        }
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      try {
        await axios.delete(`http://localhost:5000/api/department/${id}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        fetchDepartment();
      } catch (error) {
        if (error.response?.status === 401) {
          alert("Session expired. Please login again.");
          localStorage.removeItem("token");
          window.location.href = "/login";
        } else {
          alert("Failed to delete department.");
        }
      }
    }
  };

  useEffect(() => {
    fetchDepartment();
  }, []);

  useEffect(() => {
    const result = departments.filter((dep) =>
      dep.dep_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredDepartments(result);
  }, [searchTerm, departments]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="text-center mb-6">
        <h3 className="text-3xl font-bold text-gray-800">Manage Departments</h3>
      </div>

      <div className="flex justify-between items-center bg-white p-4 rounded shadow-md">
        <input
          type="text"
          placeholder="Search by Department Name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500 w-full max-w-md"
        />
        <Link
          to="/admin-dashboard/add-department"
          className="ml-4 bg-teal-600 text-white px-5 py-2 rounded hover:bg-teal-700 transition duration-200"
        >
          Add New Department
        </Link>
      </div>

      <div className="mt-4">
        <DataTable columns={column} data={filteredDepartments} />
      </div>
    </div>
  );
};

export default Departments;
