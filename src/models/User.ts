import { Schema, model } from "mongoose";

export interface User {
    name : string,
    email : string,
    password : string,
    role : "USER" | "ADMIN"
}

const userSchema = new Schema<User>(
    {
        name : {
            type : String,
            required : true,
            trim : true
        },
        email : {
            type : String,
            required : true,
            unique : true,
            lowercase : true,
            trim : true
        },
        password : {
            type : String,
            required : true,
            select : false
        },
        role : {
            type : String,
            enum : ["USER", "ADMIN"],
            default : "USER"
        }
    },
    {
        timestamps : true
    }
)

const User = model<User>("User", userSchema)

export default User
