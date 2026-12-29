import express from "express";
import { authenticate } from "../../middleware/auth";
import { authorize } from "../../middleware/role";
import { validateRequest } from "../../middleware/validate";
import { categroySchema } from "./categoryValidation";
import {createCategoryController,getAllCategoryController, deleteCategoryController, updateCategoryController} from "./categoryController"

const router = express.Router()

router.get("/", getAllCategoryController)
router.post("/", authenticate, authorize("ADMIN"), validateRequest(categroySchema), createCategoryController)
router.put('/:id', authenticate, authorize('ADMIN'), validateRequest(categroySchema), updateCategoryController)
router.delete("/:id", authenticate, authorize("ADMIN"), deleteCategoryController)

export default router



