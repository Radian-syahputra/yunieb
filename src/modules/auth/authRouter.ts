import express from 'express'
import { validateRequest } from '../../middleware/validate'
import { loginSchema, registerSchema } from './authValidation'
import { getProfileController, loginController, logoutController, registerController } from './authController'
import { authenticate } from '../../middleware/auth'


const router = express.Router()

router.post("/register", validateRequest(registerSchema), registerController)
router.post('/login', validateRequest(loginSchema), loginController)
router.post('/logout', logoutController)
router.get('/profile', authenticate, getProfileController)

export default router
