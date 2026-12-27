import { Request, Response } from "express";
import { successResponse, errorResponse } from "../../util/response";
import { registerService, loginService, getProfileService } from "./authService";
import { AUTH_DURATION_SECONDS } from "../../config/auth";


export const registerController = async (req : Request, res : Response) => {
    try {
        const {name, email, password} = req.body;

        const user = await registerService(name, email, password);

        return successResponse(res, "Register Berhasil", user, 201)
    } catch (error : any) {
        return errorResponse(res, error.message)
    }
}

export const loginController = async (req : Request, res : Response) => {
    try {
       const {email, password}  = req.body
       const {user, token} = await loginService(email, password);

    //    Simpan Token Di cookie
    res.cookie('token', token, {
        httpOnly : true,
        secure : process.env.NODE_ENV === 'production',
        sameSite : 'lax',
        maxAge : AUTH_DURATION_SECONDS
    })

    return successResponse(res, "Login Berhasil", user)
    } catch (error : any) {
        return errorResponse(res, error.message)
    }
}


export const logoutController = async (req : Request, res : Response) => {
    try {
        res.clearCookie('token', {
            httpOnly : true,
            secure : process.env.NODE_ENV === "production",
            sameSite : 'lax'
        })

        return successResponse(res, "Berhasil Logout")
    } catch (error : any) {
        return errorResponse(res, error.message)
    }
}

export const getProfileController = async (req : Request, res : Response) => {
    try {
        const user = await getProfileService(req.user!.id)

        return successResponse(res, "User Berhasil Didapatkan", user)
    } catch (error : any) {
        return errorResponse(res, error.message, 404)
    }
}
