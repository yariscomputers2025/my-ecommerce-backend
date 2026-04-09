import { Router } from 'express';
import { register, login } from '../controllers/authController';
import { validateRequest } from '../middlewares/validateRequest';
import { registerValidation, loginValidation } from '../validators/authValidation';

const router = Router();

// User registration route
router.post('/register', validateRequest(registerValidation), register);

// User login route
router.post('/login', validateRequest(loginValidation), login);

export default router;