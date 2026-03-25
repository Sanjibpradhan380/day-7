const mongoose = require("mongoose")
/* 
 -> access using it : process.env.MONGO_URI
*/
function connectToDb (){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("connected to database ..");
        
    })
}

module.exports = connectToDb