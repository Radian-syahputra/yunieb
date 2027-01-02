import {z} from "zod"


export const postSchema = z.object(({
  title : z.string("Judul Wajib Diisi").trim().min(5, "Minimal 5 Karakter").max(150, "Maksimal 150 Karakter"),
  content : z.looseObject({
    type : z.literal("doc"),
    content : z.array(z.unknown()).min(1)
  }, "Isi Blog Tidak Valid"),
  category : z.string("Kategori Wajib Di isi").regex(/^[a-f\d]{24}$/i, "Id Kategori Tidak Valid"),
  tags : z.array(z.string().trim().toLowerCase().min(1, "Tag Tidak Boleh Kosong").max(30, "Maxsimal 30 Karakter"), "Tag Harus Berupa Array").max(10, "Maxsimal 10 Tag"),
  status : z.enum(["draft", "published"], "Status Harus Draft Atau Published")
}))

export type PostInput = z.infer<typeof postSchema>
