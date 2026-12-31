import {Request, Response} from "express"
import { successResponse } from "../../util/response"
import { createCommentService } from "./commentService"


export const crateCommentController = async (req : Request, res : Response) => {
  const postId = req.params.postId as string
  const userId = req.user!.id
  const role = req.user!.role

  const newComment = await createCommentService(postId, userId, role === "ADMIN", req.body)
  return successResponse(res, "Komentar Berhasil Di buat", newComment, 201)
}


