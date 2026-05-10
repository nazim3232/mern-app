const mongoose = require("mongoose");

async function DBconnection()
{ 

      try{
      await mongoose.connect("mongodb://localhost:27017/DB");
      console.log("Database connection is successfull");
      }catch(err)
      {
        console.log("Faild to connect databse..")
      }

}

module.exports = DBconnection;