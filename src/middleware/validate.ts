import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";
import { errorResponse } from "../util/response";


export const validateRequest = (schema : ZodType) => {
    return (req : Request, res : Response, next : NextFunction) => {
        // Mencocok kan Data Dalam resgisterSchema ataupun dalam schema lain
        const result = schema.safeParse(req.body);

        if(!result.success) {
            return errorResponse(res, result.error.issues[0].message)
        }

        req.body = result.data
        next()
    }
} 