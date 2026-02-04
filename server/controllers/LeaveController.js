// controllers/LeaveController.js
import Leave from '../models/leave.js';
import Employee from '../models/Employee.js';

const addLeave = async (req, res) => {
  try {
    const { userId, leaveType, fromDate, toDate, reason } = req.body;

    // Log incoming data
    console.log("Leave Request Body:", req.body);

    const employee = await Employee.findOne({ userId });

    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found." });
    }

    const newLeave = new Leave({
      employeeId: employee._id,
      leaveType,
      startDate: fromDate,
      endDate: toDate,
      reason,
    });

    await newLeave.save();

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Leave Add Error:", error); // log full error
    return res.status(500).json({ success: false, error: "Server error while adding leave." });
  }
};


const getEmployeeLeaves = async (req, res) => {
  try {
    const userId = req.params.id;
    const employee = await Employee.findOne({ userId: userId });

    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found." });
    }

    const leaves = await Leave.find({ employeeId: employee._id }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, leaves });
  } catch (error) {
    console.error("Fetch leave error:", error);
    res.status(500).json({ success: false, error: "Server error fetching leaves." });
  }
};

const getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate({
        path: 'employeeId',
        select: 'employeeId department userId',
        populate: [
          {
            path: 'department',
            select: 'dep_name', // Note: using dep_name not name
            model: 'Department'
          },
          {
            path: 'userId',
            select: 'name',
            model: 'User'
          }
        ]
      })
      .sort({ createdAt: -1 });

    // Transform the data for cleaner frontend consumption
    const transformedLeaves = leaves.map(leave => ({
      ...leave.toObject(),
      employeeName: leave.employeeId?.userId?.name,
      departmentName: leave.employeeId?.department?.dep_name
    }));

    res.status(200).json({ success: true, leaves: transformedLeaves });
  } catch (error) {
    console.error("Error in getAllLeaves:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};



const updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { leaveId } = req.params;

    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ success: false, error: "Invalid status value" });
    }

    const leave = await Leave.findById(leaveId);
    if (!leave) {
      return res.status(404).json({ success: false, error: "Leave not found" });
    }

    leave.status = status;
    await leave.save();

    res.status(200).json({ success: true, message: "Leave status updated", leave });
  } catch (error) {
    console.error("Update leave status error:", error);
    res.status(500).json({ success: false, error: "Error updating leave status" });
  }
};


export { addLeave,getEmployeeLeaves,getAllLeaves,updateLeaveStatus };
