import { successResponse } from "../../util/response";
import {Request, Response} from "express"
import { likePostService, unlikePostService, getLikesService } from "./likeService";``


export const likePostController = async (req : Request, res : Response) => {
  const postId = req.params.postId as string
  const userId = req.user!.id as string
  const role = req.user!.role

  await likePostService(postId, userId, role === "ADMIN")
  return successResponse(res, "Blog Berhasil Di Like", null, 201)
}

export const unlikePostController = async (req : Request, res : Response) => {
  const postId = req.params.postId as string
  const userId = req.user!.id as string
  const role = req.user!.role

  await unlikePostService(postId, userId, role === "ADMIN")
  return successResponse(res, "Batal Menyukai Blog")
}


export const getLikesController = async (req : Request, res : Response) => {
  const postId = req.params.postId as string
  const userId = req.user?.id as string
  const role = req.user?.role

  const data = await getLikesService(postId, userId, role === "ADMIN")
  return successResponse(res, "Data Like Berhasil Di Dapatkan", data)
}

