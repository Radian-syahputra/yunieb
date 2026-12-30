import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken"
import User from "../models/User";
import { env  } from "../config/env";
import { errorResponse } from "../util/response";


export const authenticate = async (req : Request, res : Response, next: NextFunction) => {
    // Ambil token
    const token = req.cookies.token
    if (!token) {
        return errorResponse(res, "Silahkan Login Terlebih Dahulu", 401);
    }
  
    // Hanya pengecekan token yang dibungkus try
    let decoded : {id : string}
    try {
        decoded = jwt.verify(token, env.JWT_SECRET) as {id : string};
    } catch {
        return errorResponse(res, "Sesi Tidak Valid Silahkan Login Ulang", 401)
    }

    // Error database diteruskan ke errorHandler
    const user = await User.findById(decoded.id);
    if(!user) {
        return errorResponse(res, "User Tidak Di Temukan", 401);
    }

    req.user = {
        id : user.id,
        role : user.role
    }

    next()
}


export const optionalAuth = async (req : Request, _res : Response, next : NextFunction) => {
  const token = req.cookies.token
  if (!token) {
    return next()
  }

  let decoded : {id : string}
  try {
    decoded = jwt.verify(token, env.JWT_SECRET) as {id : string}
  } catch {
    return next()
  }

  const user = await User.findById(decoded.id);
  if (user) {
    req.user = {
      id : user.id,
      role : user.role
    }
  }

  next()
}
