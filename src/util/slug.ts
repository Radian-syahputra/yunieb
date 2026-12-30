


// Mengubah "Normalisasi Database!" menjadi "normalisasi-database"
export const toSlug = (title : string) => {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")

  return slug || "blog"
}
