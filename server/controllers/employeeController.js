import Employee from "../models/Employee.js";
import User from "../models/User.js";
import bcrypt from 'bcrypt'
import multer from "multer";
import path from "path";
import mongoose from "mongoose";

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, "public/uploads")
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + path.extname(file.originalname))
    }
  });
  
  const upload = multer({ storage: storage });


const addEmployee = async (req, res) => {
  const {
    name,
    email,
    employeeId,
    dob,
    gender,
    maritalStatus,
    designation,
    department, 
    salary,
    password,
    role,
  } = req.body;

  const user = await User.findOne({email})

  if (user) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    name,
    email,
    password: hashedPassword,
    role,
    profileImage:req.file?req.file.filename:""
  });

  await newUser.save();

  const newEmployee = new Employee({
    userId: newUser._id,
    employeeId,
    dob,
    gender,
    maritalStatus,
    designation,
    department,
    salary,
  });

  await newEmployee.save();

  return res.status(200).json({ success:true,message: "Employee added successfully" });
};

const getEmployees=async(req,res)=>{
    try {
        const employees = await Employee.find().populate('userId').populate('department')
        return res.status(200).json({ success: true, employees });
      } catch (error) {
        return res.status(500).json({ success: false, error: "get employees server error" });
      }
}


const getEmployeeById = async (req, res) => {
  const { id } = req.params;

  console.log("Received ID:", id); // Log to check what ID is being received

  try {
    let employee = null;

    const isValidObjectId = mongoose.Types.ObjectId.isValid(id);

    if (isValidObjectId) {
      employee = await Employee.findById(id)
        .populate("userId", { password: 0 })
        .populate("department");
    }

    if (!employee && isValidObjectId) {
      employee = await Employee.findOne({ userId: new mongoose.Types.ObjectId(id) })
        .populate("userId", { password: 0 })
        .populate("department");
    }

    if (!employee) {
      return res.status(404).json({ success: false, message: "Employee not found" });
    }

    return res.status(200).json({ success: true, employee });
  } catch (error) {
    console.error("Error fetching employee:", error.message);
    return res.status(500).json({ success: false, error: error.message });
  }
};



const updateEmployee = async (req, res) => {
  try {
    const employeeId = req.params.id;
    const updateData = req.body;

    const employee = await Employee.findById(employeeId).populate("userId");
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // Update employee fields
    employee.dob = updateData.dob || employee.dob;
    employee.gender = updateData.gender || employee.gender;
    employee.maritalStatus = updateData.maritalStatus || employee.maritalStatus;
    employee.department = updateData.department || employee.department;
    employee.salary = updateData.salary || employee.salary;

    await employee.save();

    // Update user fields
    employee.userId.name = updateData.name || employee.userId.name;

    if (req.file) {
      employee.userId.profileImage = req.file.filename;
    }

    await employee.userId.save();

    return res.status(200).json({ success: true, employee });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Failed to update employee", error: err });
  }
};

const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const employeeId = req.params.id;

    const employee = await Employee.findById(employeeId).populate('userId');
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }

    const user = employee.userId; // user object
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, error: "Old password is incorrect" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    res.status(200).json({ success: true, message: "Password updated successfully" });
  } catch (error) {
    console.error("Error changing password:", error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};




export {addEmployee,upload,getEmployees,getEmployeeById,updateEmployee,changePassword};