import {z} from "zod"


export const categroySchema = z.object({
  name : z.string("Nama Mata Kuliah Wajib Diisi").trim().min(3, "Nama Mata kuliah Min 3 Karakter"),
  semester : z.number("Semester Harus Berupa Angka").int("Angka Semester Harus Bilangan Bulat").min(1, "Minimal 1 Semster").max(14, "Maxsimal 14 Semester")
})
