import React, { useState } from "react";
import axios from "axios"; // You missed this import

const AddDepartment = () => {
  const [department, setDepartment] = useState({
    dep_name: '',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDepartment({ ...department, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:5000/api/department/add',
        department,
        {
          headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        alert("Department added successfully");
        setDepartment({ dep_name: "", description: "" }); 
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error);
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96">
      <h2 className="text-2xl font-bold mb-6 text-center">Add New Department</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="dep_name" className="text-sm font-medium text-gray-700 block mb-1">
            Department Name
          </label>
          <input
            type="text"
            name="dep_name"
            id="dep_name"
            value={department.dep_name}
            onChange={handleChange}
            placeholder="Department Name"
            required
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="description" className="text-sm font-medium text-gray-700 block mb-1">
            Description
          </label>
          <textarea
            name="description"
            id="description"
            value={department.description}
            onChange={handleChange}
            placeholder="Description"
            required
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 h-40"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-teal-600 text-white py-2 rounded-md hover:bg-teal-700 transition duration-200"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddDepartment;
