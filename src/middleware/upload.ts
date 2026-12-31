import multer from "multer";
import { AppError } from "../util/appError";


const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"]

export const uploadImage = multer({
  storage : multer.memoryStorage(),
  limits : {fileSize : 10 * 1024 * 1024, files : 1},
  fileFilter : (_req, file, cb) => {
    if(!allowedTypes.includes(file.mimetype)) {
      return cb(new AppError("File Harus Berupa JPG, PNG, WEBP atau GIF"))
    }
    cb(null, true)
  }
}).single("image")
