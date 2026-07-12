const mongoose = require('mongoose');

const connectDB = async()=>{
try{
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("database is connected");
}catch(err){
    console.log("database is not connected",err)
}
}

module.exports = connectDB;