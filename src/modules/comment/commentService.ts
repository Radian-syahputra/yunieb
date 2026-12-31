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
