import bcrypt from "bcrypt"
import User from "../../models/User"


export const registerService = async (name : string, email : string, password : string) => {
    // Cek Email Apakah Sudah Ada Atau Belum
    const existEmail = await User.findOne({email});
    if (existEmail) {
        throw new Error("Email Sudah Terdaftar")
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create User
    const newUser = await User.create({name, email, password : hashedPassword})

    return {
        id : newUser.id,
        name : newUser.name,
        email : newUser.email,
        role : newUser.role
    }
}


export const loginService = async (email : string, password : string) => {
    // Cek Apakah Email Ada Atau Tidak
    const existingEmail = await User.findOne({email});

    if(!existingEmail) {
        throw new Error("Email Tidak Di Temukan, Masukkan Email Yang Benar");
    }
}