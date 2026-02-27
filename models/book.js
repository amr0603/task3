const mongoose =require("mongoose");

const  bookSchema =mongoose.Schema({
   title:{
   type: String,
     required:true

   },
       author:{
         type: String,
          required:true

       },
       task:{
           type : mongoose.Schema.Types.ObjectId,
        ref:"Task3"

       }
     

});
 const Book=mongoose.model("Book",bookSchema );

module.exports = Book;