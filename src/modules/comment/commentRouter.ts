import { Router } from "express";
import { validateRequest } from "../../middleware/validate";
import { authenticate } from "../../middleware/auth";
import { commentSchema } from "./commentValidation";
import { crateCommentController } from "./commentController";


const router = Router({mergeParams : true})

router.post("/", authenticate, validateRequest(commentSchema), crateCommentController)

export default router
