import {Request, Response} from "express"
import { successResponse } from "../../util/response"
import { addBookmarkService, removeBookmarkService, getBookmarkService } from "./bookmarkService"


export const addBookmarkController = async (req : Request, res : Response) => {
  const {postId} = req.params as {postId : string}
  const userId = req.user!.id
  const isAdmin = req.user!.role === "ADMIN"

  await addBookmarkService(postId, userId, isAdmin)

  return successResponse(res, "Blog Berhasil Di Simpan", null, 201)
}


export const removeBookmarkController = async (req : Request, res : Response) => {
  const {postId} = req.params as {postId : string}
  const userId = req.user!.id
  const isAdmin = req.user!.role === "ADMIN"

  await removeBookmarkService(postId, userId, isAdmin)

  return successResponse(res, "Bookmark Berhasil Di Hapus")
}

export const getBookmarkController = async (req : Request, res : Response) => {
  const userId = req.user!.id
  const isAdmin = req.user!.role === "ADMIN"

  const bookmarks = await getBookmarkService(userId, isAdmin)

  return successResponse(res, "Berhasil Mendapatkan Bookmark", bookmarks)
}
