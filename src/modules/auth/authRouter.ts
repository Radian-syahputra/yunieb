import express from 'express'
import { validateRequest } from '../../middleware/validate'
import { loginSchema, registerSchema, updateRoleSchema } from './authValidation'
import { getProfileController, loginController, logoutController, registerController, updateRoleController } from './authController'
import { authenticate } from '../../middleware/auth'
import { authorize } from '../../middleware/role'


const router = express.Router()

router.post("/register", validateRequest(registerSchema), registerController)
router.post('/login', validateRequest(loginSchema), loginController)
router.post('/logout', logoutController)
router.get('/profile', authenticate, getProfileController)
router.patch("/users/:id/role", authenticate, authorize("ADMIN"), validateRequest(updateRoleSchema), updateRoleController)

export default router
