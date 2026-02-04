import React from 'react';
import { Bar, Line } from 'react-chartjs-2';
import 'chart.js/auto'; 
import company from './company.jpg'; 


const AdminSummary = () => {
  const productivityData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [
      {
        label: 'Productivity (%)',
        data: [75, 82, 78, 85, 90],
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 2,
      },
    ],
  };

  const productivityOptions = {
    responsive: true,
    scales: {
      y: { beginAtZero: true, max: 100 },
    },
  };

  const features = [
    'Real-time Employee Management',
    'Leave and Attendance Tracking',
    'Secure Role-based Access',
    'Integrated Department Oversight',
    'Performance Insights and Analytics',
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Welcome to the Admin Dashboard</h3>

      <div className="mb-6">
      <img src={company} alt="Company" className="w-full rounded-lg shadow-md" />

      </div>

      <div className="mb-10">
        <h4 className="text-xl font-semibold text-gray-700 mb-4">Company Productivity</h4>
        <div className="bg-white p-4 rounded-lg shadow">
          <Bar data={productivityData} options={productivityOptions} />
        </div>
      </div>

      <div>
        <h4 className="text-xl font-semibold text-gray-700 mb-4">Key Features</h4>
        <ul className="bg-white p-6 rounded-lg shadow space-y-3 list-disc pl-5">
          {features.map((feature, index) => (
            <li key={index} className="text-gray-600 text-base">
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminSummary;
