import express from "express";
import { authenticate, optionalAuth } from "../../middleware/auth";
import { likePostController, unlikePostController, getLikesController } from "./likeController";


const router = express.Router({mergeParams : true})

router.post("/", authenticate, likePostController)
router.delete("/", authenticate, unlikePostController)
router.get("/", optionalAuth, getLikesController)

export default router
