const express = require('express');
const app = express();

require('dotenv').config();  // Load environment variables from .env file
// Middleware to parse JSON requests
app.use(express.json());
const fileupload  = require('express-fileupload');
app.use(fileupload(
    {
        useTempFiles: true,  // Use temporary files instead of memory for file uploads
        tempFileDir: '/tmp/'
    }
));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
});

const routes = require('./Routes/FileUpload.route'); //
app.use('/api/v1/upload', routes);  // Main route for the file upload service

// Database and Cloudinary configuration
const DB = require('./Config/database');
DB.db();

const cloudinary = require('./Config/cloudinary');
cloudinary.cloudinaryConfig();
