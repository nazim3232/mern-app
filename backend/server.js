require("dotenv").config();
const express =require("express");
const app = express();

const DBconnection = require("./DB/bd.connection")
 const userRoutes = require("./routes/user");
const port = 5000;
app.use(express.json()); 
DBconnection();
if(!port)
{
    console.log("Port is not available in here .")
}
app.use("/api/user", userRoutes);


app.listen(port, ()=>{
    console.log("your app is running in the port number ", port );
})