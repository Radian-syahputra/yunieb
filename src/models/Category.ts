import mongoose from "mongoose";


export interface Category {
  name : string,
  semester : number
}

const categorySchema = new mongoose.Schema<Category>({
  name :{
    type : String,
    required : true,
    trim : true
  },
  semester : {
    type : Number,
    required : true,
    min : 1,
    max : 14
  }
}, {
  timestamps : true
})


// Mata Kuliah Tidak Boleh Double Di Semester yang Sama 
categorySchema.index(
  {semester : 1, name : 1},
  {unique : true, collation : {locale : "en", strength : 2} }
)

const Category = mongoose.model<Category>("Category", categorySchema)

export default Category
