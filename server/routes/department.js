import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { addDepartment, getDepartments,updateDepartment,deleteDepartment} from '../controllers/departrmentController.js';

const router = express.Router();

router.post('/add', authMiddleware, addDepartment);
router.get('/', authMiddleware, getDepartments);
router.put('/:id', authMiddleware, updateDepartment);
router.delete('/:id', authMiddleware, deleteDepartment);

export default router;
