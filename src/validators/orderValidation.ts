import { object, string, number } from 'joi';

const orderValidationSchema = object({
  products: object()
    .pattern(/.*/, object({
      productId: string().required(),
      quantity: number().integer().min(1).required(),
    })).required(),
  customerName: string().required(),
  phone: string().pattern(/^[0-9]{10}$/).required(),
  status: string().valid('pending', 'viewed', 'completed').default('pending'),
  seller: string().required(),
});

export const validateOrder = (data) => {
  return orderValidationSchema.validate(data);
};