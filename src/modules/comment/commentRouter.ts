import { Router } from "express";
import { validateRequest } from "../../middleware/validate";
import { authenticate, optionalAuth } from "../../middleware/auth";
import { commentSchema } from "./commentValidation";
import { crateCommentController, deleteCommentController, getCommentsController } from "./commentController";


const router = Router({mergeParams : true})

router.post("/", authenticate, validateRequest(commentSchema), crateCommentController)
router.get("/", optionalAuth, getCommentsController )
router.delete("/:commentId", authenticate, deleteCommentController)

export default router
