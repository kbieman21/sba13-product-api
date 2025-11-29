const mongoose = require('mongoose');
require('dotenv').config();

const connectDb = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('We are connected to DB');
        
    } catch (error) {
        console.error(error);
        
    }
}

module.exports = {connectDb};