import {Request, Response, NextFunction} from "express"
import { AppError } from "../util/appError"
import { errorResponse } from "../util/response"



export const errorHandler = (err : any, _ : Request, res : Response, next : NextFunction) => {
  if (res.headersSent) return next(err)

  if (err instanceof AppError) {
    return errorResponse(res, err.message, err.statusCode);
  }

  // Data unik double dari MongoDB
  if(err?.statusCode === 1000) {
    const mesage = err.keyPattern?.email ? "Email Sudah Terdaftar" : "Data Sudah Ada"
    return errorResponse(res, mesage, 409)
  }

  // Request Rusak Conothnya JSON Tidak Valid
  if (err.expose && err.status) {
    return errorResponse(res, "Request Tidak Valid", err.status)
  }

  console.log(err);
  return errorResponse(res, "Terjadi Kesalahan Di Server", 500)
  
}
