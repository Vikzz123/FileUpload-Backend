const mongoose = require('mongoose');
const Schema = require('mongoose').Schema;

const FileSchema = new Schema({
    name: {
        type: String,       
        required: true,
    },
    imageUrl: {
        type: String,   
    },      
    tags:{
        type: [String], // Array of strings for tags
        default: [],    
    },
    email: {
        type: String, // Email of the user who uploaded the file
        required: true,
    }
}, {
    timestamps: true, // Automatically manage createdAt and updatedAt fields
});

const File = mongoose.model('File', FileSchema);
module.exports = File; // Export the File model for use in other parts of the application

