import { Request, Response } from "express";
import { successResponse, errorResponse } from "../../util/response";
import { registerService } from "./authService";


export const registerController = async (req : Request, res : Response) => {
    try {
        const {name, email, password} = req.body;

        const user = await registerService(name, email, password);

        return successResponse(res, "Register Berhasil", user, 201)
    } catch (error : any) {
        return errorResponse(res, error.message)
    }
}