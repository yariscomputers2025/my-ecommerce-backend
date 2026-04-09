import { object, string, number, array, optional } from 'yup';

const imageSchema = object().shape({
  url: string().required('Image URL is required'),
  public_id: string().required('Public ID is required'),
});

const productValidationSchema = object().shape({
  name: string().required('Product name is required'),
  brand: string().optional(),
  price: number().required('Price is required').positive().integer(),
  discountPrice: number().optional().positive().integer(),
  description: string().optional(),
  category: string().default('smartphone'),
  stock: number().required('Stock is required').integer().min(0),
  images: array().of(imageSchema).max(10, 'A product can have up to 10 images'),
  specifications: object().optional(),
});

export const validateProductCreation = async (req, res, next) => {
  try {
    await productValidationSchema.validate(req.body);
    next();
  } catch (error) {
    res.status(400).json({ message: error.errors });
  }
};

export const validateProductUpdate = async (req, res, next) => {
  try {
    await productValidationSchema.validate(req.body);
    next();
  } catch (error) {
    res.status(400).json({ message: error.errors });
  }
};