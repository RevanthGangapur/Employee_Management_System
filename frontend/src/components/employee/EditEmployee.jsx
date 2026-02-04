import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    gender: "",
    maritalStatus: "",
    department: "",
    salary: "",
    profileImage: null,
  });

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/employees/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        const emp = res.data.employee;
        setEmployee(emp);
        setFormData({
          name: emp.userId.name,
          dob: emp.dob.split("T")[0],
          gender: emp.gender,
          maritalStatus: emp.maritalStatus,
          department: emp.department._id,
          salary: emp.salary,
          profileImage: null,
        });
      } catch (err) {
        console.error("Error fetching employee:", err);
      }
    };

    fetchEmployee();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profileImage") {
      setFormData({ ...formData, profileImage: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedData = new FormData();
    updatedData.append("name", formData.name);
    updatedData.append("dob", formData.dob);
    updatedData.append("gender", formData.gender);
    updatedData.append("maritalStatus", formData.maritalStatus);
    updatedData.append("department", formData.department);
    updatedData.append("salary", formData.salary);
    if (formData.profileImage) {
      updatedData.append("profileImage", formData.profileImage);
    }

    try {
      await axios.put(
        `http://localhost:5000/api/employees/${id}`,
        updatedData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      navigate("/admin-dashboard/employees");
    } catch (err) {
      console.error("Error updating employee:", err);
    }
  };

  if (!employee) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Edit Employee</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          className="border p-2 w-full"
        />
        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <select name="gender" value={formData.gender} onChange={handleChange} className="border p-2 w-full">
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <select name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} className="border p-2 w-full">
          <option value="">Select Marital Status</option>
          <option value="single">Single</option>
          <option value="married">Married</option>
        </select>
        <select name="department" value={formData.department} onChange={handleChange} className="border p-2 w-full">
          <option value="661a0665a38408c60fe8a593">Frontend Development</option>
          <option value="661a0665a38408c60fe8a594">Backend Development</option>
        </select>
        <input
          type="number"
          name="salary"
          value={formData.salary}
          onChange={handleChange}
          placeholder="Salary"
          className="border p-2 w-full"
        />
        <input type="file" name="profileImage" onChange={handleChange} className="border p-2 w-full" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Update Employee
        </button>
      </form>
    </div>
  );
};

export default EditEmployee;
