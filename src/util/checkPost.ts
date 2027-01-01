import { isValidObjectId } from "mongoose"
import { AppError } from "./appError"
import Post from "../models/Post"

export const checkPost = async (postId : string, isAdmin : boolean) => {
  if (!isValidObjectId(postId)) {
    throw new AppError("ID Blog Tidak Valid", 400)
  }

  const post = await Post.exists(isAdmin ? {_id : postId} : {_id : postId, status : "published" as const})
  if (!post) {
    throw new AppError("Blog Tidak Ditemukan", 404)
  }
}
