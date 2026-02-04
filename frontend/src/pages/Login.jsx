import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/authContext.jsx';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate(); // Initialize navigate

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                { email, password }
            );
            console.log(response);
            if (response.data.success) {
                login(response.data.user);
                localStorage.setItem("token", response.data.token);
                if (response.data.user.role === "admin") {
                    navigate('/admin-dashboard');
                } else {
                    navigate("/employee-dashboard");
                }
            } else if (response.data.error) {
                setError(response.data.error);
            }
        } catch (err) {
            console.log(err);
            const errorMsg = err.response?.data?.error || 'An unexpected error occurred';
            setError(errorMsg);
            console.log(errorMsg);
        }
    };

    return (
        <>
           <div
  className="flex flex-col items-center h-screen justify-center bg-[url('D:\Last\frontend\src\pages\it.webp')] bg-cover bg-center space-y-6"
>
                <h2 className="font-sevillana text-3xl text-white">
                    Employee Management System
                </h2>
                <div className="border shadow p-6 w-80 bg-white">
                    <h2 className="text-2xl font-bold mb-4">Login</h2>
                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div className="mb-4 text-red-600 text-sm font-semibold">
                                {error}
                            </div>
                        )}
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-gray-700">Email</label>
                            <input
                                type="email"
                                className="w-full px-3 py-2 border"
                                placeholder="Enter Email"
                                value={email} // Add value prop for controlled component
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="block text-gray-700">Password</label>
                            <input
                                type="password"
                                className="w-full px-3 py-2 border"
                                placeholder="Enter password"
                                value={password} // Add value prop for controlled component
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div className="mb-4 flex items-center justify-between">
                            <label className="inline-flex items-center">
                                <input type="checkbox" className="form-checkbox" />
                                <span className="ml-2 text-gray-700">Remember me</span>
                            </label>
                            <a href="#" className="text-teal-600">
                                Forgot password?
                            </a>
                        </div>
                        <div className="mb-4">
                            <button
                                type="submit"
                                className="w-full bg-teal-600 text-white py-2 "
                            >
                                Login
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Login;