const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect("");
        console.log("MongoDB Connected");
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
};

module.exports = connectDB;