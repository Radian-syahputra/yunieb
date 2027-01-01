import { AppError } from "../../util/appError";
import Like from "../../models/Like";
import { checkPost } from "../../util/checkPost";

export const likePostService = async (postId : string, userId : string, isAdmin : boolean) => {
  await checkPost(postId, isAdmin)

  await Like.create({post : postId, user : userId})
}

export const unlikePostService = async (postId : string, userId : string, isAdmin : boolean) => {
  await checkPost(postId, isAdmin)

  const like = await Like.findOneAndDelete({post : postId, user : userId})
  if(!like) {
    throw new AppError("Kamu Belum Menyukai Blog", 404)
  }
}

export const getLikesService = async (postId : string, userId : string | undefined, isAdmin : boolean) => {
  await checkPost(postId, isAdmin)

  const total = await Like.countDocuments({post : postId})
  const liked = userId ? Boolean(await Like.exists({post : postId, user : userId})) : false 

  return {total, liked}
}
