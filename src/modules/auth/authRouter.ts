import express from 'express'
import { validateRequest } from '../../middleware/validate'
import { loginSchema, registerSchema } from './authValidation'
import { loginController, logoutController, registerController } from './authContoller'


const router = express.Router()

router.post("/register", validateRequest(registerSchema), registerController)
router.post('/login', validateRequest(loginSchema), loginController)
router.post('/logout', logoutController)

export default router