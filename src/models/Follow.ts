import {Schema, model, Types} from "mongoose"


export interface IFollow {
  follower : Types.ObjectId,
  following : Types.ObjectId
}

const followSchema = new Schema<IFollow>({
  follower : {
    type : Schema.Types.ObjectId,
    ref : "User",
    required : true
  },
  following : {
    type : Schema.Types.ObjectId,
    ref : "User",
    required : true
  }
}, {timestamps : true})

// satu user hanya bisa follow satu user yang sama, tidak bisa follow user yang sama berkali-kali
followSchema.index({followe : 1, following : 1}, {unique : true})

// Menhitung jumlah follower dari user tertentu
 followSchema.index({following : 1})

const Follow = model<IFollow>("Follow", followSchema)

export default Follow
