import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken"
import User from "../models/User";
import { env  } from "../config/env";
import { errorResponse } from "../util/response";


export const authenticate = async (req : Request, res : Response, next: NextFunction) => {
    try {
        // Ambil Token
        const token = req.cookies.token
        if (!token) {
            return errorResponse(res, "Silahkan Login Terlebih Dahulu", 401);
        }

        // Cek keaslian token dan masa berlaku token
        const decoded = jwt.verify(token, env.JWT_SECRET) as {id : string};

        // Ambil data terbaru dari database
        const user = await User.findById(decoded.id);
        if(!user) {
            return errorResponse(res, "User Tidak Di Temukan", 401);
        }

        // titipkan data user di request, jadi kalau ingin ambil data user yang sudah login tinggal menggunakan req.user
        req.user = {
            id : user.id,
            role : user.role
        }

        next()

    } catch (error : any) {
        return errorResponse(res, "Sesi Tidak Valid Silahkan Login Ulang", 401)
    }
}