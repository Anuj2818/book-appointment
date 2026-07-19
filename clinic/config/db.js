const mongoose = require("mongoose");

const connectDatabase = async () => {
    try {
      await mongoose.connect(process.env.DB_URI);
      console.log(`Mongodb connected succesfully`);
    } catch (error) {
      console.log(`Mongodb Server Issue ${error}`);
    }
}

module.exports = connectDatabase;