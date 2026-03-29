import { Router } from 'express';
import { register, login, refresh, logout } from './auth.controller';
import { registerValidation, loginValidation } from './auth.validation';
import { validate } from '../../middleware/validate.middleware';
import { authenticate } from '../../middleware/auth.middleware';

const router = Router();

router.post('/register', validate(registerValidation), register);
router.post('/login', validate(loginValidation), login);
router.post('/refresh', refresh);
router.post('/logout', authenticate, logout);

export default router;
