import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import {connectDB} from './config/db.js';
import { requestLogger } from './middleware/requestLogger.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import userRoutes from './modules/user/user.routes.js';
import patientRoutes from './modules/patient/patient.routes.js';
import doctorRoutes from './modules/doctor/doctor.routes.js';
import departmentRoutes from './modules/department/department.routes.js';
import appointmentRoutes from './modules/appointment/appointment.routes.js';
import reviewRoutes from './modules/review/review.routes.js';

dotenv.config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get('/api/health', (req, res) => res.json({ success: true, message: 'API is running' }));
app.use('/api/users', userRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/reviews', reviewRoutes);
app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  try {
    await connectDB();

    const port = process.env.PORT || 5000;

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
