import { successResponse } from "../../util/response";
import {Request, Response} from "express"
import {createPostService, getPostsService, getPostBySlugService, updatePostService, deletePostService} from "./postService"


export const createPostController = async (req : Request, res : Response) => {
  const post = await createPostService(req.body, req.user!.id)
  return successResponse(res, "Blog Berhasil Di Buat", post, 201) 
}

export const getPostContorller = async (req : Request, res : Response) => {
  const search = typeof req.query.search === "string" ? req.query?.search.trim().slice(0, 100) : ""

  const posts = await getPostsService(req.user?.role === 'ADMIN', search)
  return successResponse(res, "Blog Berhasil Di Tampilkan", posts)
}

export const getPostBySlugController = async (req : Request, res : Response) => {
  const {slug} = req.params as {slug : string}
  const post = await getPostBySlugService(slug, req.user?.role === "ADMIN")
  return successResponse(res, "Blog Berhasil Di Tampilkan", post)
}

export const updatePostController = async (req : Request, res : Response) => {
  const {id} = req.params as {id : string}
  const post = await updatePostService(id, req.body);

  return successResponse(res, "Blog Berhasil Di Ubah", post)
}

export const deletePostController = async (req : Request, res : Response) => {
  const {id} = req.params as {id : string}
  await deletePostService(id)

  return successResponse(res, "Blog Berhasil Di Hapus")
}

