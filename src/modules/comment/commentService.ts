import Comment from "../../models/Comment";
import { AppError } from "../../util/appError";
import { isValidObjectId } from "mongoose";
import Post from "../../models/Post"
import { CommentInput } from "./commentValidation";

export const checkPostService = async (postId : string, isAdmin : boolean) => {
  if (!isValidObjectId(postId)) {
    throw new AppError("ID Blog Tidak Valid", 400)
  }

  const post = await Post.exists(isAdmin ? {_id : postId} : {_id : postId, status : "published" as const})
  if (!post) {
    throw new AppError("Blog Tidak Ditemukan", 404)
  }
}

export const createCommentService = async (postId : string, userId : string, isAdmin : boolean, data : CommentInput) => {``
  await checkPostService(postId, isAdmin)

  let parent = null
  if (data.parent) {
    const target = await Comment.findOne({_id : data.parent, post : postId})
    if(!target) {
      throw new AppError("Komen Yang Di Balas Tidak Di Temukan", 404);
    }
    parent = target.parent ?? target._id
  }

  return Comment.create({post : postId, user : userId, text : data.text, parent})
} 


export const getCommentsService = async (postId : string, isAdmin : boolean) => {
  await checkPostService(postId, isAdmin)

  const comments = await Comment.find({post : postId}).populate("user", "name").sort({createdAt : 1}).lean()

  return comments.filter((comment) => !comment.parent).map((comment) => ({
    ...comment,
    replies : comments.filter((reply) => String(reply.parent) === String(comment._id))
  }))
}

export const deleteCommentService = async (postId : string, commentId : string, userId : string, isAdmin : boolean) => {
  if(!isValidObjectId(postId) || !isValidObjectId(commentId)) {
    throw new AppError("ID Tidak Valid", 400)
  }

  // Cari Kometar 
  const comment = await Comment.findOne({_id : commentId, post : postId})
  if(!comment) {
    throw new AppError("Komentar Tidak Di Temukan", 404)
  }

  // Hanya Pemilik dan Admin yang bisa hapus
  if(!isAdmin && String(comment.user) !== userId) {
    throw new AppError("Anda Tidak Bisa Menghapus Komentar Ini", 400)
  }

  // Balesan ikut Di hapus
  await Comment.deleteMany({parent : comment._id})
  await Comment.deleteOne()
}


