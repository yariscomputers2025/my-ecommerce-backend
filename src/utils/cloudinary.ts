import cloudinary from 'cloudinary';
import { v2 as cloudinaryV2 } from 'cloudinary';
import { config } from 'dotenv';

config();

cloudinaryV2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadImage = async (file: Express.Multer.File) => {
  try {
    const result = await cloudinaryV2.uploader.upload(file.path, {
      transformation: [
        { width: 800, height: 800, crop: 'limit', quality: 'auto', fetch_format: 'auto' },
      ],
    });
    return {
      url: result.secure_url,
      public_id: result.public_id,
    };
  } catch (error) {
    throw new Error('Image upload failed');
  }
};

export const deleteImage = async (public_id: string) => {
  try {
    await cloudinaryV2.uploader.destroy(public_id);
  } catch (error) {
    throw new Error('Image deletion failed');
  }
};