import {Router} from "express";
import { authenticate } from "../../middleware/auth";
import { authorize } from "../../middleware/role";
import { uploadImageController } from "./uploadController";
import { uploadImage } from "../../middleware/upload";


const router = Router()

router.post("/", authenticate, authorize("ADMIN"), uploadImage, uploadImageController)

export default router
