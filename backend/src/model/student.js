const mongoose =require('mongoose')
const studentSchema = new mongoose.Schema({
    name: String,
    usn :String,
    phno:Number,
    address:String
});
module.exports =mongoose.model('student',studentSchema);