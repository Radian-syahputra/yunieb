import { AppError } from "../../util/appError";
import Post from "../../models/Post";
import Category from "../../models/Category";
import { toSlug } from "../../util/slug";
import { extractTeks } from "../../util/tiptap";
import { PostInput } from "./postValidation";


export const createSlug = async (title : string) => {
  const base = toSlug(title)
  let slug = base
  let number = 2;

  while (await Post.exists({slug})) {
    slug = `${base}-${number}`
    number++
  }
    return slug
}


export const createPostService = async (data : PostInput, authorId : string) => {
  const category = await Category.exists({_id : data.category})
  if (!category) {
    throw new AppError("Kategori Tidak Di Temukan", 404)
  }
  
  const post = await Post.create({
    ...data,
    slug : await createSlug(data.title),
    contentText : extractTeks(data.content),
    author : authorId
  })

  return post
}
