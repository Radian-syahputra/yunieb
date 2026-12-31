import {Request, Response} from "express"
import { successResponse } from "../../util/response"
import { createCommentService, getCommentsService, deleteCommentService } from "./commentService"


export const crateCommentController = async (req : Request, res : Response) => {
  const postId = req.params.postId as string
  const userId = req.user!.id
  const role = req.user!.role

  const newComment = await createCommentService(postId, userId, role === "ADMIN", req.body)
  return successResponse(res, "Komentar Berhasil Di buat", newComment, 201)
}

export const getCommentsController = async (req : Request, res : Response) => {
  const postId = req.params.postId as string
  const role = req.user?.role
  const comments = await getCommentsService(postId, role === "ADMIN")

  return successResponse(res, "Kometar Berhasil Di Dapatkan", comments)
}

export const deleteCommentController = async (req : Request, res : Response) => {
  const postId = req.params.postId as string
  const commentId = req.params.commentId as string
  const userId = req.user!.id
  const role = req.user!.role

  await deleteCommentService(postId, commentId, userId, role === "ADMIN")
  
  return successResponse(res, "Komentar Berhasil Di Hapus")
}
