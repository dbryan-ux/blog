import multer from "multer";
import { CloudinaryStorage } from  "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

//SUPPORTED IMAGE FORMAT
const allowedMineTypes = new Set ([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/jpg"
])


//REUSEABLE FILE VALIDATION

const imageFileFilter = (req, file, callback)=>{
    if(!allowedMineTypes.has(file.mimetype)){
        return callback(
            new Error("Only JPEG, PNG , WEBP AND JPG are allowed.")
        );
    }
    callback(null, true);
};


//CREATE A SEPERATE CLOUNDINARY STORAGE INSTANCES

const createImageStorage = (folder, transformation)=> {
    return new CloudinaryStorage({
        cloudinary,
        params: {
            folder,
            allowed_formats: ["jpg", "jpeg", "png", "webp"],
            transformation,
        },
    });
};

// profile picture Upload

const profileStorage = createImageStorage(
    "blog/profiles",
    [{width: 600, height: 600, crop: "limit"}]
);


export const uploadProfilePicture = multer({
    storage: profileStorage,
    fileFilter:imageFileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1,
    },
});

//BANNER PICTURE UPLOAD

const bannerStorage = createImageStorage(
    "blog/banners",
    [{width: 1600, height: 600, crop: "limit"}]
);


export const uploadBannerPicture = multer({
    storage: bannerStorage ,
    fileFilter:imageFileFilter,
    limits: {
        fileSize: 8 * 1024 * 1024,
        files: 1,
    },
});


//POST IMAGE UPLOAD

const postStorage = createImageStorage(
    "blog/posts",
    [{width: 1200, height: 600, crop: "limit"}]
);


export const uploadPostImage = multer({
    storage: postStorage ,
    fileFilter:imageFileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 2,
    },
});
