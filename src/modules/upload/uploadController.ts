import {Request, Response} from "express"
import { successResponse } from "../../util/response"
import { AppError } from "../../util/appError"
import { uploadImageService } from "./uploadService"


export const uploadImageController = async (req : Request, res : Response) => {
  if(!req.file) {
    throw new AppError("Gambar Wajib Dipilih", 400)
  }

  const image = await uploadImageService(req.file.buffer)
  return successResponse(res, "Gambar berhasil di upload", image, 201)
}
