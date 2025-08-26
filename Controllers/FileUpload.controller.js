

// exports.imageUpload = (req, res) => {

// }

// exports.videoUpload = (req, res) => {

// }

// exports.imageReducer = (req, res) => {

// }


const File = require('../Models/File.model');

exports.localFileUpload = async (req, res) => {
    try{
        const file = req.files.file; // Access the uploaded file
        console.log(file);
        let path = __dirname + "/uploads/" + Date.now() + `.${file.name.split('.')[1]}`;
        console.log(path);

        file.mv(path, (err) => {
            if(err){
                return res.status(500).json({
                    success: false,
                    message: "File upload failed",
                    errMessage: err.message
                })
            }
            return res.status(200).json({
                success: true,  
                message: "File uploaded successfully",
                filePath: path
            })
        })

    }catch(err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "File upload failed",
            errMessage: err.message
        })
    }

};


