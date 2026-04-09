import multer from 'multer';
import sharp from 'sharp';
import { v2 as cloudinary } from 'cloudinary';
import { Request, Response, NextFunction } from 'express';

// Configure multer for memory storage
const storage = multer.memoryStorage();

// Create multer upload instance
const upload = multer({ storage });

// Middleware to handle image upload and processing
const imageUpload = upload.array('images', 10); // Limit to 10 images

const processImages = async (req: Request, res: Response, next: NextFunction) => {
  if (!req.files) {
    return next();
  }

  try {
    const uploadPromises = req.files.map(async (file: Express.Multer.File) => {
      const buffer = await sharp(file.buffer)
        .resize(800, 800)
        .toFormat('webp')
        .webp({ quality: 80 })
        .toBuffer();

      const result = await cloudinary.uploader.upload_stream({
        resource_type: 'image',
        format: 'webp',
      }, (error, result) => {
        if (error) {
          throw new Error('Cloudinary upload failed');
        }
        return result;
      });

      return {
        url: result.secure_url,
        public_id: result.public_id,
      };
    });

    const images = await Promise.all(uploadPromises);
    req.body.images = images; // Attach processed images to request body
    next();
  } catch (error) {
    next(error);
  }
};

export { imageUpload, processImages };