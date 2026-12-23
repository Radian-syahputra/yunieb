import express from 'express'
import { validateRequest } from '../../middleware/validate'
import { loginSchema, registerSchema } from './authValidation'
import { loginController, registerController } from './authContoller'


const router = express.Router()

router.post("/register", validateRequest(registerSchema), registerController)
router.post('/login', validateRequest(loginSchema), loginController)

export default router