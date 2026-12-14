import cloudinary from "../config/cloudinary.js";


//DELETE ONE IMAGE FROM CLOUDINARY

export const deleteCloudinaryImage = async (publicId)=> {
    if (!publicId) return null;

    const result = await cloudinary.uploader.destroy(publicId, {
        resource_type: "image",
        invalidate: true, 
    });
    return result;
};

//DELETE MULTIPLE IMAGES
export const deleteMultipleCloudinaryImage = async (publicIds=[])=> {
    const validPublicIds = publicIds.filter(Boolean);

    if(validPublicIds.length === 0){
        return [];
    }

    const results = await Promise.allSettled(
        validPublicIds.map((publicId)=> deleteCloudinaryImage(publicId))
    );
    return results;
};