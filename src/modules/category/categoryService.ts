import Category, { Category as categoryData } from "../../models/Category"
import { isValidObjectId } from "mongoose"
import { AppError } from "../../util/appError"

export const checkId = (id : string) => {
  if (!isValidObjectId(id)) {
    throw new AppError("ID Kategori Tidak Valid", 400)
  }
}

export const createCategoryService = async ({name, semester} : categoryData) => {
  return Category.create({name, semester});
}

export const getAllCategoryService = async () => {
  return Category.find().sort({semester  : 1, name : 1});
}

export const updateCategoryService = async (id : string, {name, semester} : categoryData) => {
  checkId(id)

  // update category
  const categoryUpdate = await Category.findByIdAndUpdate(id, {name, semester}, {returnDocument : "after", runValidators:true})
  if (!categoryUpdate) {
    throw new AppError("Kategori Tidak Di Temukan", 404)
  }

  return categoryUpdate
}


export const deleteCategoryService = async (id : string) => {
  checkId(id);

  //Delete Category
  const category = await Category.findByIdAndDelete(id);
  if (!category) {
    throw new AppError("Kategori Tidak Di Temukan", 404)
  };
}
