const express  = require('express');
const connectDatabase = require("./config/db");
 

require("dotenv").config({path:'config/config.env'})


connectDatabase();

const app = express()


app.use('/api/v1/patient' , require('./routes/patientRoutes'))



app.listen(process.env.PORT, () => {
    console.log(`Server is running on ${process.env.PORT}`);
})