import dotenv from 'dotenv';
dotenv.config(); 

import express from 'express';
import cors from 'cors';
import path from 'path';
import authRouter from './routes/auth.js';
import departmentRouter from './routes/department.js';
import employeeRouter from './routes/empoyee.js'; 
import leaveRouter from './routes/leave.js'
import connectToDatabase from './db/db.js';

connectToDatabase();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/uploads', express.static(path.join('public', 'uploads')));

app.use('/api/auth', authRouter);
app.use('/api/department', departmentRouter);
app.use('/api/employees', employeeRouter);
app.use('/api/leaves', leaveRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server is Running on port ${process.env.PORT}`);
});
