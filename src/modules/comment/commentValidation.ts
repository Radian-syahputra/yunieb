import {z} from 'zod'

export const commentSchema = z.object({
  text : z.string("Komentar Wajib Di isi").trim().min(1, "Minimal 1 Karakter").max(1000, "Maksimal 1000 Karakter"),
  parent : z.string().regex(/^[a-f\d]{24}$/i, "ID Komentar Tidak Valid").optional()
})


export type CommentInput = z.infer<typeof commentSchema>
