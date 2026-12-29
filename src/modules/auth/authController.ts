import { Request, Response } from "express";
import { successResponse } from "../../util/response";
import { registerService, loginService, getProfileService, updateRoleService } from "./authService";
import { AUTH_DURATION_SECONDS } from "../../config/auth";


export const registerController = async (req : Request, res : Response) => {
    const {name, email, password} = req.body;
    const user = await registerService(name, email, password);

    return successResponse(res, "Register Berhasil", user, 201)
}

export const loginController = async (req : Request, res : Response) => {
    const {email, password} = req.body
    const {user, token} = await loginService(email, password);

    // Simpan token di cookie
    res.cookie('token', token, {
        httpOnly : true,
        secure : process.env.NODE_ENV === 'production',
        sameSite : 'lax',
        maxAge : AUTH_DURATION_SECONDS * 1000
    })

    return successResponse(res, "Login Berhasil", user)
}

export const logoutController = async (_req : Request, res : Response) => {
    res.clearCookie('token', {
        httpOnly : true,
        secure : process.env.NODE_ENV === "production",
        sameSite : 'lax'
    })

    return successResponse(res, "Berhasil Logout")
}

export const getProfileController = async (req : Request, res : Response) => {
    const user = await getProfileService(req.user!.id)

    return successResponse(res, "User Berhasil Didapatkan", user)
}


export const updateRoleController = async (req : Request, res : Response) => {
  const {role} = req.body
  const userId = req.params?.id as string

  const user = await updateRoleService(userId, role, req.user!.id)

  return successResponse(res, "Role Berhasil Di Ubah", user)
}
