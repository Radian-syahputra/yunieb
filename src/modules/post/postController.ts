import { successResponse } from "../../util/response";
import {Request, Response} from "express"
import {createPostService, getPostsService, getPostBySlugService} from "./postService"


export const createPostController = async (req : Request, res : Response) => {
  const post = await createPostService(req.body, req.user!.id)
  return successResponse(res, "Blog Berhasil Di Buat", post, 201) 
}

export const getPostContorller = async (req : Request, res : Response) => {
  const posts = await getPostsService(req.user?.role === 'ADMIN')
  return successResponse(res, "Blog Berhasil Di Tampilkan", posts)
}

export const getPostBySlugController = async (req : Request, res : Response) => {
  const {slug} = req.params as {slug : string}
  const post = await getPostBySlugService(slug, req.user?.role === "ADMIN")
  return successResponse(res, "Blog Berhasil Di Tampilkan", post)
}
