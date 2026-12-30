import express from "express";
import { validateRequest } from "../../middleware/validate";
import { postSchema } from "./postValidation";
import { authenticate } from "../../middleware/auth";
import { authorize } from "../../middleware/role";
import {createPostController} from "./postController"


const router = express.Router()

router.post('/', authenticate, authorize('ADMIN'), validateRequest(postSchema), createPostController)


export default router
