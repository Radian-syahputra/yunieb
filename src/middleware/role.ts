import { Request, Response, NextFunction } from "express";
import { errorResponse } from "../util/response";


export const authorize = (...roles : Array<"USER" | "ADMIN">) => {
    return (req : Request, res : Response, next : NextFunction) => {
        // Cek apakah user sudah login atau belum
        if(!req.user) {
            return errorResponse(res, "Silahkan Login Terlebih Dahulu", 401)
        }

        // Sudah Login Tapi Role Tidak Di Izinkan
        if(!roles.includes(req.user.role)) {
            return errorResponse(res, "Anda Tidak Punya Hak Untuk Mengakses Ini", 403);
        }

        next()
    }
}
