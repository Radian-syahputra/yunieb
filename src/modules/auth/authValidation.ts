import {z} from 'zod'

export const registerSchema = z.object({
    name : z.string().trim().min(3, "Minimal Panjang Nama 3 Karakter"),
    email : z.string().trim().toLowerCase().pipe(z.email("Format Email Tidak Valid")),
    password : z.string().min(8, "Password Minimal 8 Karakter").max(27, "Panjang Password Sudah Max")
})

export const loginSchema = z.object({
    email : z.string().trim().toLowerCase().pipe(z.email("Format Email Tidak Valid")),
    password : z.string().min(1, "Password Wajib Di isi")
})

export const updateRoleSchema = z.object({
    role : z.enum(["USER", "ADMIN"], "Role Harus ADMIN Atau USER")
})