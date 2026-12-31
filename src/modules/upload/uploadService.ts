import cloudinary from "../../config/cloudinary";
import { AppError } from "../../util/appError";


export const uploadImageService  = async (buffer : Buffer) => {
  return new Promise<{url : string}>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {folder : "yunieb", resource_type : "image", allowed_formats : ["jpg", "png", "webp", "gif"]},
      (error, result) => {
        if (error || !result) {
          if (error?.http_code === 400) {
            return reject(new AppError("File Gambar Tidak Valid", 400))
          }
            return reject(error ?? new AppError("Upload Gagal"))
        }
        resolve({url : result.secure_url})
      }
    )
    stream.end(buffer)
  })
}
