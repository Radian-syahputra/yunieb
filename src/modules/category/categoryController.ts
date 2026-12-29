import {Request, Response} from "express"
import { successResponse} from "../../util/response"
import {createCategoryService, getAllCategoryService, updateCategoryService, deleteCategoryService} from "./categoryService"


export const createCategoryController = async (req : Request, res : Response) => {
  const category = await createCategoryService(req.body);
  return successResponse(res, "Berhasil Membuat Kategori", category, 201)
}

export const getAllCategoryController = async (_ : Request, res : Response ) => {
  const categories = await getAllCategoryService()
  return successResponse(res, "Berhasil Menampilkan Semua Kategori", categories)
}

export const updateCategoryController = async (req : Request, res : Response) => {
  const id = req.params.id as string
  const newCategory = await updateCategoryService(id ,req.body);
  return successResponse(res, "Kategori Berhasil Di Ubah", newCategory)
}

export const deleteCategoryController = async (req : Request, res : Response) => {
  const id = req.params.id as string
  await deleteCategoryService(id);
  return successResponse(res, "Kategori Berhasil Di Hapus")
}
