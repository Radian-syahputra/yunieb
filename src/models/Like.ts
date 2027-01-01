import {Schema, Types, model} from "mongoose"


export interface likeData {
  post : Types.ObjectId,
  user : Types.ObjectId
}

const likeSchema = new Schema({
  post : {
    required : true,
    type : Schema.Types.ObjectId,
    ref : "Post"
  },
  user : {
  required : true,
  type : Schema.Types.ObjectId,
  ref : "User"
  }
}, {
  timestamps : true
})

// Satu User hanya bisa sekali perblog
likeSchema.index({post : 1, user : 1}, {unique : true})

const Like = model<likeData>("Like", likeSchema)

export default Like
