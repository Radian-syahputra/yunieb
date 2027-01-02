import { authenticate } from "../../middleware/auth";
import { Router } from "express";
import { addBookmarkController, removeBookmarkController, getBookmarkController } from "./bookmarkController";


const router = Router()

router.post("/posts/:postId/bookmark", authenticate, addBookmarkController)
router.delete("/posts/:postId/bookmark", authenticate, removeBookmarkController)
router.get("/bookmarks", authenticate, getBookmarkController)

export default router
