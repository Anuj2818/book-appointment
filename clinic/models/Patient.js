
const mongoose = require("mongoose");


const patientSchema = new mongoose.Schema({

    UserId : {
        type: String
    },
    ClinicId : {
        type: String

    },
    DoctorId: {        
        type: String

    },
    Title:{
        type:String,
    },
    AppointmentDate:{
        type:Date
    },
    AppointmentType:{
        type: {
            String
        }
    },
    FirstName: {
        type:String
    },
    LastName: {
        type:String

    },
    BookedDate: {
        type:Date,
        default: Date.now
    },
    Address: {
        type:String

    },
    Patient_BP: {
        type:Number
    },
    Patient_PulseRate: {
        type:Number

    },
    Patient_SPO2:{
        type:Number

    },
    Patient_Temp: {
        type:Number

    },
    Patient_Height: {
        type:Number

    },
    Patient_Weight: {
        type:Number

    },
    ShortNote:{
        type:String
    },
    PrescriptionNote:{
        type:String

    }

})


module.exports = mongoose.model("Patient" , patientSchema)