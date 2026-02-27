const mongoose =require("mongoose");


const Task3Schema = new mongoose.Schema({
    name:{
   type: String,
    required:true
    }
},{timestamps:true});

module.exports=mongoose.model("Task3",Task3Schema);