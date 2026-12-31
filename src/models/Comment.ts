import {Schema, model, Types} from "mongoose"

export interface CommentData {
  post : Types.ObjectId,
  user : Types.ObjectId,
  text : string,
  parent : Types.ObjectId | null
}

const commentSchema = new Schema<CommentData>({
  post :{
    type : Schema.Types.ObjectId,
    ref : "Post",
    required : true
  },
  user : {
    types : Schema.Types.ObjectId,
    ref : "User",
    required : true
  },
  text : {
    type : String,
    requried : true,
    trim : true,
    maxLength : 1000
  },
  parent : {
    type : Schema.Types.ObjectId,
    ref : "Comment",
    default : null
  }
}, {
  timestamps : true
})

// Mempercepat ambil komen per blog urut waktu
commentSchema.index({post : 1, createdAt : 1})

const Comment = model<CommentData>("Comment", commentSchema);

export default Comment
