import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { addEmployee,  upload,getEmployees,getEmployeeById,updateEmployee,changePassword} from '../controllers/employeeController.js';
import Employee from '../models/Employee.js';
import User from '../models/User.js';

const router = express.Router();

router.post('/add', authMiddleware,upload.single('image'), addEmployee);
router.get('/', authMiddleware, getEmployees);
router.put('/update/:id', authMiddleware, upload.single('profileImage'), updateEmployee);
router.put('/change-password/:id', authMiddleware, changePassword);

router.delete('/:id', authMiddleware, async (req, res) => {
    try {
      const employee = await Employee.findById(req.params.id);
      if (!employee) return res.status(404).json({ success: false, message: 'Employee not found' });
  
      await User.findByIdAndDelete(employee.userId);
      await Employee.findByIdAndDelete(req.params.id);
  
      return res.status(200).json({ success: true, message: 'Employee deleted successfully' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error' });
    }
  });

  router.get("/:id", authMiddleware, getEmployeeById);

router.get('/salaries', authMiddleware, async (req, res) => {
  try {
    const salaries = await Employee.find()
      .populate('userId', 'name') // Get employee's name from User
      .populate('department', 'name') // Get department name
      .select('salary userId department'); // Only return required fields

    res.status(200).json(salaries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch employee salaries' });
  }
});


export default router;
