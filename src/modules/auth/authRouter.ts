import express from 'express'
import { validateRequest } from '../../middleware/validate'
import { registerSchema } from './authValidation'
import { registerController } from './authContoller'


const router = express.Router()

router.post("/register", validateRequest(registerSchema), registerController)

export default router