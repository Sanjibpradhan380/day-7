/* 
 ->to start server
 -> connect database 
*/
const app = require("./src/app")
const connectToDb = require("./src/config/database")

// to able access .env data , use it 
require("dotenv").config()

app.listen(3000,()=>{
    console.log("server is running on port 3000");
    
})
connectToDb()