const File = require('../Models/File.model');
const cloudinary = require('cloudinary').v2;


//local file upload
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

// Function to check if the file type is supported
function isFileTypeSupported(fileType, SupportedFileType){
    return SupportedFileType.includes(fileType);
}

// Upload image to cloudinary
async function uploadImageToCloudinary(file, folderName, quality){
    if(quality){
        return await cloudinary.uploader.upload(file.tempFilePath, {
            folder: folderName, 
            quality: quality
        });
    }
    return await cloudinary.uploader.upload(file.tempFilePath, {
        folder: folderName
    });
}

// Upload image 
exports.imageUpload = async (req, res) => {
    try{
        const{name, tags, email} = req.body;
        console.log(name, tags, email); // Destructuring the request body to get name, tags, and email
        
        const file = req.files.file; // Access the uploaded file
        console.log(file); 

        //validation
        const SupportedFileType = ["jpg", "jpeg", "png"];
        const fileType = file.name.split('.')[1].toLowerCase();
        if(!isFileTypeSupported(fileType, SupportedFileType)){
            return res.status(400).json({
                success: false,
                message: "File type not supported. Only jpg, jpeg, png are allowed"
            })
        }

        //store image to cloudinary
        const response = await uploadImageToCloudinary(file, "FileUpload-vikas");
        console.log(response);
        if(!response){
            return res.status(500).json({
                success: false,
                message: "Image upload failed"
            })  
        }
        //store details to database
        const newFile = await File.create({
            name,
            imageUrl: response.secure_url, 
            tags: tags.split(','),
            email
        });
        console.log(newFile);
        res.status(200).json({
            success: true,
            message: "Image uploaded successfully",
            data: newFile
        })   
           
    }catch(err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Image upload failed",
            errMessage: err.message
        })  
    }
};


// Upload video to cloudinary
exports.videoUpload = async (req, res) => {
    try{
        const{name, tags, email} = req.body;
        console.log(name, tags, email); // Destructuring the request body to get name, tags, and email
        const file = req.files.video; // Access the uploaded file
        console.log(file);

        //validation
        const videoSupportedFileType = ["mp4", "mov", "wmv"];
        const fileType = file.name.split('.')[1].toLowerCase();
        if(!isFileTypeSupported(fileType, videoSupportedFileType)){
            return res.status(400).json({
                success: false,
                message: "File type not supported. Only mp4, mov, wmv are allowed"
            })
        }

        //store video to cloudinary
        const videoResponse = await cloudinary.uploader.upload(file.tempFilePath, {
            resource_type: "video",
            folder: "FileUpload-vikas"
        });
        console.log(videoResponse);
        if(!videoResponse){
            return res.status(500).json({
                success: false,
                message: "Video upload failed"
            })  
        }
        //store details to database
        const videFile = await File.create({
            name,
            videoUrl: videoResponse.secure_url,
            tags: tags.split(','),
            email       
        });
        console.log(videFile);
        res.status(200).json({
            success: true,
            message: "Video uploaded successfully",     
            data: videFile
        });

    }catch(err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Video upload failed",
            errMessage: err.message
        })  
    }
};


exports.imageSizeReducer = async(req, res) => {
    try{
        const{name, tags, email} = req.body;
        console.log(name, tags, email); // Destructuring the request body to get name, tags, and email
        
        const file = req.files.file; // Access the uploaded file
        console.log(file); 

        //validation
        const SupportedFileType = ["jpg", "jpeg", "png"];
        const fileType = file.name.split('.')[1].toLowerCase();
        if(!isFileTypeSupported(fileType, SupportedFileType)){
            return res.status(400).json({
                success: false,
                message: "File type not supported. Only jpg, jpeg, png are allowed"
            })
        }

        //store image to cloudinary
        const response = await uploadImageToCloudinary(file, "FileUpload-vikas", 30);
        console.log(response);
        if(!response){
            return res.status(500).json({
                success: false,
                message: "Image size reduced and upload failed"
            })  
        }
        //store details to database
        const imageReducedFile = await File.create({
            name,
            imageUrl: response.secure_url,
            tags: tags.split(','),
            email
        });
        console.log(imageReducedFile);
        res.status(200).json({
            success: true,
            message: "Image size reduces and uploaded successfully",
            data: imageReducedFile
        })   
           
    }catch(err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Image upload failed",
            errMessage: err.message
        })  
    }
};
