import dotenv from 'dotenv';

dotenv.config();

const env = {
  PORT: process.env.PORT || 5000,
  MONGODB_URI: process.env.MONGODB_URI || '',
  CLOUDINARY_URL: process.env.CLOUDINARY_URL || '',
  JWT_SECRET: process.env.JWT_SECRET || '',
};

export default env;