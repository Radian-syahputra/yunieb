import { AppError } from "../../util/appError";
import Post from "../../models/Post";
import Category from "../../models/Category";
import { toSlug } from "../../util/slug";
import { extractTeks } from "../../util/tiptap";
import { PostInput } from "./postValidation";
import { isValidObjectId } from "mongoose";
import Comment from "../../models/Comment";
import Like from "../../models/Like";
import Bookmark from "../../models/Bookmark";


const escapeRegex = (text : string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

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


export const getPostsService = async (isAdmin : boolean, search : string) => {
  const visibility = isAdmin ? {} : {status : "published" as const}

  const keyword = new RegExp(escapeRegex(search), "i")
  const matching = search ? {$or : [{title : keyword}, {tags : keyword}, {contentText : keyword}]} : {}

  const posts = await Post.find({...visibility, ...matching}).select("-content -contentText").populate("category", "name semester").populate("author", "name").sort({
    createdAt : -1, 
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


export const checkPostId = (id : string) => {
  if (!isValidObjectId(id)) {
    throw new AppError("ID Blog Tidak Valid", 400)
  }
}

export const updatePostService = async (id : string, data : PostInput) => {
  checkPostId(id);

  // Cek Kategori
  const category = await Category.exists({_id : data.category})
  if(!category) {
    throw new AppError("Kategori Tidak Ditemukan", 404)
  }

  const newPost = await Post.findByIdAndUpdate(id, {...data, contentText : extractTeks(data.content)}, {returnDocument : 'after', runValidators : true})

  if(!newPost) {
    throw new AppError("Blog Tidak Di Temukan", 404)
  }

  return newPost
}

export const deletePostService = async (id : string) => {
  checkPostId(id)

  const post = await Post.findByIdAndDelete(id);
  if(!post) {
    throw new AppError("Blog Tidak Di Temukan", 404)
  }

  await Promise.all([
    Comment.deleteMany({post : id}),
    Like.deleteMany({post : id}),
    Bookmark.deleteMany({post : id})
  ])
}


