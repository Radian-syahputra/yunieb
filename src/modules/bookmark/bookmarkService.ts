import { AppError } from "../../util/appError";
import Bookmark from "../../models/Bookmark";
import { checkPost } from "../../util/checkPost";


export const addBookmarkService = async (postId : string, userId : string, isAdmin : boolean) => {
  await checkPost(postId, isAdmin)

  await Bookmark.create({post : postId, user : userId})
}


export const removeBookmarkService = async (postId : string, userId : string, isAdmin : boolean) => {
  await checkPost(postId, isAdmin)

  const bookmark = await Bookmark.findOneAndDelete({post : postId, user : userId})
  if(!bookmark) {
    throw new AppError("Bookmark Tidak Di temukan", 404)
  }
}


export const getBookmarkService = async (userId : string, isAdmin : boolean) => {
  const bookmarks = await Bookmark.find({user : userId}).populate({
    path : "post",
    match : isAdmin ? {} : {status : "published"},
    select : "-content -contentText"
  }).sort({createdAt : -1})

  // buang blog yang sudah dihapus atau jadi draft
  return bookmarks.map((bookmark) => bookmark.post).filter(Boolean)
}
