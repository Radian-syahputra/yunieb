import { successResponse } from "../../util/response";
import {Request, Response} from "express"
import {createPostService} from "./postService"


export const createPostController = async (req : Request, res : Response) => {
  const post = await createPostService(req.body, req.user!.id)
  return successResponse(res, "Blog Berhasil Di Buat", post, 201) 
}
