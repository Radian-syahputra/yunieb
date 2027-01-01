import { Schema, model, Types } from "mongoose";

export interface BookmarkData {
  post : Types.ObjectId,
  user : Types.ObjectId
}

const bookmarkSchema = new Schema({
  post : {
    type : Schema.Types.ObjectId,
    ref : "Post",
    required : true
  },
  user : {
    type : Schema.Types.ObjectId,
    ref : "User",
    required : true
  }
}, {
  timestamps : true
})

// Satu User hanya bisa sekali per blog 
bookmarkSchema.index({post : 1, user : 1}, {unique : true})


const Bookmark = model<BookmarkData>("Bookmark", bookmarkSchema);

export default Bookmark
