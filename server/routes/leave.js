import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { addLeave,getEmployeeLeaves,getAllLeaves,updateLeaveStatus} from '../controllers/LeaveController.js';

const router = express.Router();

router.post('/add', authMiddleware, addLeave);
router.get('/employee/:id', authMiddleware, getEmployeeLeaves);
router.get('/all', authMiddleware, getAllLeaves); 
router.put('/update-status/:leaveId', authMiddleware, updateLeaveStatus);



export default router;