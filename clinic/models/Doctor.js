const mongoose = require("mongoose");


const doctorSchema = new mongoose.Schema({

    userId : {
        type: String
    },
   
    firstName: {
        type: String,
        required : [true , 'first name is requiured']
    },
    lastName: {
        type: String,
        required : [true , 'last name is requiured']

    },
    bookedDate: {
        type:Date,
        default: Date.now
    },
    timings: {
        type: Object,
    }

})

module.exports = mongoose.model("Doctor" , doctorSchema)