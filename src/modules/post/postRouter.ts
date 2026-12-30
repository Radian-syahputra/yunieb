import express from "express";
import { validateRequest } from "../../middleware/validate";
import { postSchema } from "./postValidation";
import { authenticate, optionalAuth } from "../../middleware/auth";
import { authorize } from "../../middleware/role";
import {createPostController, getPostContorller, getPostBySlugController, updatePostController, deletePostController} from "./postController"


const router = express.Router()

router.post('/', authenticate, authorize('ADMIN'), validateRequest(postSchema), createPostController)
router.get('/', optionalAuth,getPostContorller)
router.get("/:slug", optionalAuth, getPostBySlugController)
router.put("/:id", authenticate, authorize("ADMIN"), validateRequest(postSchema), updatePostController)
router.delete("/:id", authenticate, authorize("ADMIN"), deletePostController)

export default router 
