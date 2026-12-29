import {Schema, Types, model} from "mongoose"



export interface PostData {
  title : string,
  slug : string,
  content : Record<string, unknown>,
  contentText : string,
  category : Types.ObjectId,
  tags : string[],
  status : "draft" | "published",
  author : Types.ObjectId
}

const postSchema = new Schema<PostData>({
  title : {
    type : String,
    required : true,
    trim : true
  },
  slug : {
    type : String,
    required : true,
    trim : true,
    lowercase : true
  },
  content : {
    type : Schema.Types.Mixed,
    required : true
  },
  contentText : {
    type : String,
    default : ""
  },
  category : {
    type : Schema.Types.ObjectId,
    ref : "Category",
    required : true
  },
  tags : [
    {
      type : String,
      trim : true,
      lowercase : true
    }
  ],
  status :{
    type : String,
    enum : ["draft", "published"],
    default : "draft"
  },
  author : {
    type : Schema.Types.ObjectId,
    ref : "User",
    required : true
  }
}, 
{
  timestamps : true,
  minimize : false
})

const Post = model<PostData>("Post", postSchema)

export default Post


