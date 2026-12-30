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


export const getPostsService = async (isAdmin : boolean) => {
  const filter = isAdmin ? {} : {status : "published" as const}

  const posts = await Post.find(filter).select("-content -contentText").populate("category", "name semester").populate("author", "name").sort({
    createdAt : -1
  })

  return posts
}


export const getPostBySlugService = async (slug : string, isAdmin : boolean) => {
  const filter = isAdmin ? {slug} : {slug, status : "published" as const}

  const post = await Post.findOne(filter).select("-contentText").populate("category", "name semester").populate("author", "name")
  if (!post) {
    throw new AppError("Blog Tidak Di Temukan", 404)
  }

  return post
}

