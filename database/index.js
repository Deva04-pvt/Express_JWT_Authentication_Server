const mongoose = require("mongoose")

const connectToDatabase = async() => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connection to Database was Successful!")

    }catch(err){
        console.error(`Error Occured: ${err}`)
    }
}

module.exports = connectToDatabase