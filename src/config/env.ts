// ambil varibel wajib ada, dan hentikan kalau kosong


const getEnv = (key : string) : string => {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Environment variable ${key} is required but not defined.`);
    }
    return value;
}

export const env = {
    PORT : Number(getEnv('PORT')),
    MONGO_URI : getEnv('MONGO_URI'),
    JWT_SECRET : getEnv('JWT_SECRET'),
    CLOUDINARY_CLOUD_NAME: getEnv("CLOUDINARY_CLOUD_NAME"),
    CLOUDINARY_API_KEY : getEnv("CLOUDINARY_API_KEY"),
    CLOUDINARY_API_SECRET : getEnv("CLOUDINARY_API_SECRET")
}
