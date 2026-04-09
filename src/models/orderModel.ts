import mongoose, { Schema, Document } from 'mongoose';

interface IProduct {
  product: mongoose.Types.ObjectId;
  quantity: number;
}

interface IOrder extends Document {
  products: IProduct[];
  customerName: string;
  phone: string;
  status: 'pending' | 'viewed' | 'completed';
  seller: mongoose.Types.ObjectId;
}

const productSchema: Schema = new Schema({
  product: { type: mongoose.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true }
});

const orderSchema: Schema = new Schema({
  products: { type: [productSchema], required: true },
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  status: { type: String, enum: ['pending', 'viewed', 'completed'], default: 'pending' },
  seller: { type: mongoose.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

const Order = mongoose.model<IOrder>('Order', orderSchema);

export default Order;