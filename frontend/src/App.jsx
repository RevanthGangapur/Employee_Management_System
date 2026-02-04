import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import EmployeeDashboard from "./pages/EmployeeDashboard.jsx";
import PrivateRoutes from "./utils/PrivateRoutes.jsx";
import RoleBaseRoutes from "./utils/RoleBasedRoutes.jsx";
import AdminSummary from "./components/dashboard/AdminSummary.jsx";
import EmployeeSummary from "./components/dashboard/EmployeeSummary.jsx";
import Department from "./components/department/Department.jsx";
import AddDepartment from "./components/department/AddDepartment.jsx";
import List from "./components/employee/List.jsx";
import Add from "./components/employee/Add.jsx";
import ViewEmployee from "./components/employee/ViewEmployee.jsx";
import EditEmployee from "./components/employee/EditEmployee.jsx";
import LeaveList from "./leave/LeaveList.jsx";
import LeaveRequest from "./leave/LeaveRequest.jsx";
import Settings from "./components/employee/Settings.jsx";
import Table from "./leave/Table.jsx";
import MyProfile from "./components/employee/MyProfile.jsx";
import SalaryTable from "./components/Salary/Salary.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} /> {/* Redirect root to /login */}
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin-dashboard/*" // Use * to match nested routes
          element={
            <PrivateRoutes>
              <RoleBaseRoutes requiredRole={["admin"]}>
                <AdminDashboard />
              </RoleBaseRoutes>
            </PrivateRoutes>
          }
        >
          <Route index element={<AdminSummary />} /> {/* Index route for /admin-dashboard */}
          <Route path="departments" element={<Department />} /> {/* Correct path for Department */}
          <Route path="add-department" element={<AddDepartment />} />
          <Route path="employees" element={<List />} />
          <Route path="salary" element={<SalaryTable/>}></Route>
          <Route path="add-employee" element={<Add />} />
         
          <Route path="employee/view/:id" element={<ViewEmployee />} />
          <Route path="employee/edit/:id" element={<EditEmployee />} />

          <Route path="leaves" element={<Table/>}></Route>

          </Route>
        
          <Route path="/employee-dashboard" element={
            <PrivateRoutes>
              <RoleBaseRoutes requiredRole={["admin", "employee"]}>
                <EmployeeDashboard />
              </RoleBaseRoutes>
            </PrivateRoutes>
          }>
             <Route index element={<EmployeeSummary />} />
             <Route path="profile/:id" element={<ViewEmployee />} />
             <Route path="leaves" element={<LeaveList />} />
             <Route path="add-leave" element={<LeaveRequest />} />
             <Route path="settings" element={<Settings />} />

          </Route>
       
      </Routes>
    </BrowserRouter>
  );
}

export default App;