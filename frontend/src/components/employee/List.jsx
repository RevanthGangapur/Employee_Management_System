import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import DataTable from 'react-data-table-component';

const List = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [employees, setEmployees] = useState([]);
  const [filteredEmp, setFilteredEmp] = useState([]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        const response = await axios.delete(`http://localhost:5000/api/employees/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
  
        if (response.data.success) {
          alert("Employee deleted successfully.");
          setEmployees(prev => prev.filter(emp => emp._id !== id));
          setFilteredEmp(prev => prev.filter(emp => emp._id !== id));
        }
      } catch (error) {
        console.error("Delete error:", error);
        alert("Failed to delete employee.");
      }
    }
  };
  

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/employees', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });

        if (response.data.success) {
          const data = response.data.employees.map((emp, index) => ({
            _id: emp._id,
            sno: index + 1,
            image: emp.userId?.profileImage || null,
            name: emp.userId?.name || 'N/A',
            dob: emp.dob ? new Date(emp.dob).toLocaleDateString() : 'N/A',
            dep_name: emp.department?.dep_name || 'N/A',
            action: (

              <div className="flex gap-2">
              <Link to={`/admin-dashboard/employee/view/${emp._id}`} className="bg-green-500 text-white px-3 py-1 rounded text-sm">View</Link>
              <Link to={`/admin-dashboard/employee/edit/${emp._id}`} className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm">Edit</Link>

                <button
                  onClick={() => handleDelete(emp._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                >
                  Delete
                </button>
              </div>
            )
            ,
          }));

          setEmployees(data);
          setFilteredEmp(data);
        }
      } catch (error) {
        if (error.response?.status === 401) {
          alert('Session expired. Please login again.');
          localStorage.removeItem('token');
          window.location.href = '/login';
        } else {
          alert('Failed to fetch employees.');
          console.error(error);
        }
      }
    };

    fetchEmployees();
  }, []);

  useEffect(() => {
    const results = employees.filter((emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEmp(results);
  }, [searchTerm, employees]);

  const columns = [
    { name: 'S No', selector: (row) => row.sno, width: '70px' },
    {
      name: 'Image',
      selector: (row) => row.image,
      cell: (row) =>
        row.image ? (
          <img
            src={`http://localhost:5000/uploads/${row.image}`}
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xs text-white">
            N/A
          </div>
        ),
      width: '80px',
    },
    { name: 'Name', selector: (row) => row.name, sortable: true },
    { name: 'DOB', selector: (row) => row.dob },
    { name: 'Department', selector: (row) => row.dep_name, sortable: true },
    { name: 'Action', selector: (row) => row.action },
  ];



  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="text-center mb-6">
        <h3 className="text-3xl font-bold text-gray-800">Manage Employees</h3>
      </div>

      <div className="flex justify-between items-center bg-white p-4 rounded shadow-md mb-4">
        <input
          type="text"
          placeholder="Search By Employee Name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500 w-full max-w-md"
        />
        <Link
          to="/admin-dashboard/add-employee"
          className="ml-4 bg-teal-600 text-white px-5 py-2 rounded hover:bg-teal-700 transition duration-200"
        >
          Add New Employee
        </Link>
      </div>

      <div className="bg-white rounded shadow-md">
        <DataTable
          columns={columns}
          data={filteredEmp}
          pagination
          highlightOnHover
          pointerOnHover
          striped
          responsive
          noDataComponent="No employees found"
        />
      </div>
    </div>
  );
};

export default List;
