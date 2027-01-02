import bcrypt from "bcrypt"
import User from "../../models/User"
import jwt from 'jsonwebtoken'
import { env } from "../../config/env"
import { isValidObjectId } from "mongoose"
import {AUTH_DURATION_SECONDS} from "../../config/auth"
import { AppError } from "../../util/appError"


export const registerService = async (name : string, email : string, password : string) => {
    // Cek Email Apakah Sudah Ada Atau Belum
    const existEmail = await User.findOne({email});
    if (existEmail) {
        throw new AppError("Email Sudah Terdaftar", 409)
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create User
    const newUser = await User.create({name, email, password : hashedPassword})

    return {
        id : newUser.id,
        name : newUser.name,
        email : newUser.email,
        role : newUser.role
    }
}


export const loginService = async (email : string, password : string) => {
    const invalidMessage = "Email Atau Password Salah"
    // Cek Apakah Email Ada Atau Tidak
    const user = await User.findOne({email}).select("+password");
    if(!user) {
        throw new AppError(invalidMessage, 401);
    }
    // Cocokan Passwrd
    const isMatchPassword = await bcrypt.compare(password, user.password)
    if(!isMatchPassword) {
        throw new AppError(invalidMessage, 401)
    }

    // Create Token
    const token = jwt.sign({id : user.id}, env.JWT_SECRET, {
        expiresIn : AUTH_DURATION_SECONDS
    })


    return {
        token,
        user : {
            id : user.id,
            name : user.name,
            email : user.email,
            role : user.role
        }
    }
}

export const getProfileService = async (userId : string) => {
    // Cari User Berdasarkan Id
    const user = await User.findById(userId)
    if(!user) {
        throw new AppError("User Tidak Di Temukan", 404);
    }

    return {
        id : user.id,
        name : user.name,
        email : user.email,
        role : user.role
    }
}


export const updateRoleService = async (userId : string, role : "USER" | "ADMIN", adminId : string) => {
    // id dari URL harus berupa ObjectId
    if(!isValidObjectId(userId)) {
        throw new AppError("ID User Tidak Valid", 400)
    }

    // Mencari Akun Berdasrkan ObjectId
    const user = await User.findById(userId)
    if(!user) {
      throw new AppError("User Tidak Di Temukan", 404);
    }
      
    // Admin Tidak Boleh Menurunkan Role Sendiri
    if (user.id === adminId && role !== 'ADMIN') {
      throw new AppError("Anda Tidak Bisa Mengubah Role Anda Sendiri", 403)
    }

    // Mengupdate Role
    user.role = role
    await user.save()

    return {
      id : user.id,
      name : user.name,
      email : user.email,
      role : user.role
    }
}
