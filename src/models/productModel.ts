import mongoose, { Schema, Document } from 'mongoose';

interface IImage {
  url: string;
  public_id: string;
}

interface IProduct extends Document {
  name: string;
  slug: string;
  brand?: string;
  price: number;
  discountPrice?: number;
  description?: string;
  category?: string;
  stock: number;
  images: IImage[];
  specifications: Map<string, any>;
  createdBy: mongoose.Types.ObjectId;
}

const productSchema: Schema<IProduct> = new Schema({
  name: { type: String, required: true },
  slug: { type: String, unique: true },
  brand: { type: String },
  price: { type: Number, required: true },
  discountPrice: { type: Number },
  description: { type: String },
  category: { type: String, default: 'smartphone' },
  stock: { type: Number, required: true },
  images: {
    type: [
      {
        url: { type: String, required: true },
        public_id: { type: String, required: true },
      },
    ],
    validate: [arrayLimit, '{PATH} exceeds the limit of 10'],
  },
  specifications: { type: Map, of: Schema.Types.Mixed },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

function arrayLimit(val: IImage[]) {
  return val.length <= 10;
}

const Product = mongoose.model<IProduct>('Product', productSchema);

export default Product;